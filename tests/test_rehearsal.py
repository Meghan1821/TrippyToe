"""Tests for the trip rehearsal. The days are played by our own code, so most of it can be checked exactly."""
import json
from types import SimpleNamespace

import pytest
from fastapi.testclient import TestClient

from backend.catalogue import DESTINATIONS
from backend.main import app, gemini_client
from backend.rehearsal import kept_ratings, play, score
from backend.repair import CAFE, CAFE_RATING, describe, improve
from backend.schemas import RehearsalRequest, StopRating
from evals.assistant import DRY, WET, stop

MEAL = StopRating(is_break=True, outdoors=False, effort=1, suits_children=True, minutes=60)
WALK = StopRating(is_break=False, outdoors=True, effort=2, suits_children=True, minutes=120)
HIKE = StopRating(is_break=False, outdoors=True, effort=4, suits_children=True, minutes=240)
MUSEUM = StopRating(is_break=False, outdoors=False, effort=2, suits_children=False, minutes=120)
RATINGS = {"Lunch": MEAL, "Park": WALK, "Fort": HIKE, "Museum": MUSEUM}


def a_trip(*days, company=("adult",), weather=DRY, facts=None, ratings=RATINGS):
    """Each stop is "09:00 Park". Its id is its day and place in the plan, such as 1-1."""
    plan = [[stop(f"{d}-{i}", text[:5], text[6:]) for i, text in enumerate(day, start=1)] for d, day in enumerate(days, start=1)]
    return {"trip": {"destination_name": "Goa", "start_date": "2027-01-08", "days": plan,
                     "forecast": weather and {f"2027-01-{8 + i:02}": weather for i in range(len(days))}},
            "company": list(company), "facts": facts or {}, "ratings": {t: r.model_dump() for t, r in ratings.items()}}


def rehearse(*days, **options):
    return play(RehearsalRequest.model_validate(a_trip(*days, **options)), RATINGS)


def kinds(*days, **options):
    return {p.kind for p in rehearse(*days, **options)[1]}


def test_an_easy_day_has_no_problems():
    moments, problems = rehearse(["09:00 Park", "12:00 Lunch", "14:00 Museum"])
    assert problems == []
    assert score(problems, 1) == 100
    assert [m.time for m in moments] == ["09:00", "12:00", "14:00"]


def test_the_same_day_is_harder_for_some():
    day = ["09:00 Fort", "14:00 Lunch"]
    moments, _ = rehearse(day, company=["adult", "grandparent"])
    assert moments[-1].energy["grandparent"] < moments[-1].energy["adult"]
    assert "exhausted" not in kinds(day)
    assert "exhausted" in kinds(day, company=["grandparent"])


def test_a_break_gives_energy_back():
    (before, after), _ = rehearse(["09:00 Fort", "13:30 Lunch"])
    assert after.energy["adult"] > before.energy["adult"]


def test_every_day_starts_fresh():
    moments, _ = rehearse(["09:00 Fort"], ["09:00 Lunch"])
    assert moments[1].energy["adult"] == 100


def test_rain_only_matters_outdoors():
    assert "rain" in kinds(["09:00 Park"], weather=WET)
    assert "rain" not in kinds(["09:00 Museum"], weather=WET)
    assert "rain" not in kinds(["09:00 Park"], weather=None)


def test_midday_heat():
    hot = DRY | {"max": 33}
    assert "heat" in kinds(["12:00 Park"], company=["child"], weather=hot)
    assert "heat" not in kinds(["12:00 Park"], company=["adult"], weather=hot)
    assert "heat" not in kinds(["08:00 Park"], company=["child"], weather=hot)
    assert "heat" in kinds(["12:00 Park"], weather=DRY | {"max": 38})


def test_far_away_stops_make_them_late():
    # Goa to Mumbai, about 400 km
    facts = {"1-1": {"position": [15.5, 73.8]}, "1-2": {"position": [18.9, 72.8]}}
    moments, problems = rehearse(["09:00 Museum", "12:00 Park"], facts=facts)
    assert "late" in {p.kind for p in problems}
    assert moments[1].time > "17:00"
    assert moments[1].walked_km == 0  # they took a ride


def test_walks_between_close_stops_are_counted():
    facts = {"1-1": {"position": [15.5, 73.8]}, "1-2": {"position": [15.507, 73.8]}}  # about 780 m
    moments, _ = rehearse(["09:00 Museum", "12:00 Park"], facts=facts)
    assert moments[1].walked_km == 1.0


def test_a_listed_length_counts_more_than_the_models_guess():
    assert "rushed" not in kinds(["09:00 Museum", "11:00 Lunch"])
    assert "rushed" in kinds(["09:00 Museum", "11:00 Lunch"], facts={"1-1": {"minutes": 300}})


def test_children_get_hungry_bored_and_sleepy():
    assert {"hungry", "bored", "bedtime"} <= kinds(["13:00 Museum", "15:30 Museum", "20:30 Park"], company=["child"])
    assert not {"bored", "bedtime"} & kinds(["13:00 Museum", "15:30 Museum", "20:30 Park"])


def test_worse_plans_score_lower():
    _, problems = rehearse(["09:00 Fort", "13:30 Park"], company=["grandparent"], weather=WET)
    assert 0 <= score(problems, 1) < 70
    assert score(problems, 2) > score(problems, 1)  # the second day went well


# ── Fixing it ──

def fixed(*days, **options):
    """(points before, points after, what changed, the new days)"""
    request = RehearsalRequest.model_validate(a_trip(*days, **options))
    ratings = RATINGS | {CAFE: CAFE_RATING}
    after = improve(request, ratings)
    better = request.model_copy(update={"trip": request.trip.model_copy(update={"days": after})})
    points = [score(play(r, ratings)[1], len(days)) for r in (request, better)]
    return *points, describe(request.trip.days, after), after


def test_a_fix_moves_the_park_out_of_the_rain():
    trip = a_trip(["09:00 Park", "13:00 Lunch"], ["13:00 Lunch"])
    trip["trip"]["forecast"]["2027-01-08"] = WET
    request = RehearsalRequest.model_validate(trip)
    days = improve(request, RATINGS | {CAFE: CAFE_RATING})
    assert [s.title for s in days[0]] == ["Lunch"]
    assert "Park" in [s.title for s in days[1]]


def test_a_fix_never_loses_a_chosen_stop_or_makes_it_worse():
    hard = ["08:00 Fort", "10:00 Museum", "13:00 Lunch", "14:00 Park", "15:00 Fort"]
    for company in (["adult"], ["child", "grandparent"]):
        for weather in (WET, DRY | {"max": 38}, None):
            before, after, _, days = fixed(hard, ["13:00 Lunch"], company=company, weather=weather)
            assert after >= before
            assert {s.id for d in days for s in d} >= {"1-1", "1-2", "1-3", "1-4", "1-5", "2-1"}
            times = [[int(s.time[:2]) * 60 + int(s.time[3:]) for s in d] for d in days]
            assert all(b - a >= 60 for d in times for a, b in zip(d, d[1:]))


def test_a_good_plan_is_left_alone():
    assert fixed(["09:00 Park", "12:00 Lunch", "14:00 Museum"])[2] == []


def test_a_fix_keeps_to_opening_hours_and_breakfast():
    museum = MUSEUM.model_copy(update={"opens": 11})
    request = RehearsalRequest.model_validate(a_trip(["09:00 Lunch", "12:00 Park", "13:00 Museum"], company=["child"], weather=DRY | {"max": 38}))
    (day,) = improve(request, {"Lunch": MEAL, "Park": WALK, "Museum": museum, CAFE: CAFE_RATING})
    times = {s.title: s.time for s in day}
    assert times["Museum"] >= "11:00"
    assert times["Park"] > times["Lunch"]


def test_what_changed_is_put_into_words():
    _, _, steps, _ = fixed(["09:00 Fort", "13:30 Park"], ["13:00 Lunch"], company=["grandparent"])
    assert any(step.startswith(("Moved Fort", "Moved Park")) for step in steps)


class FakeGemini:
    def __init__(self, *answers):
        self.answers, self.prompts = list(answers), []
        self.models = self

    def generate_content(self, contents, **_):
        self.prompts.append(contents)
        return SimpleNamespace(text=json.dumps(self.answers.pop(0)) if self.answers else "")


@pytest.fixture
def post():
    def send(body, *answers, **kwargs):
        gemini = FakeGemini(*answers)
        app.dependency_overrides[gemini_client] = lambda: gemini
        return TestClient(app).post("/api/rehearsal", json=body, **kwargs), gemini

    yield send
    app.dependency_overrides.clear()


def test_rates_new_stops_only_and_drops_voices_that_make_no_sense(post):
    body = a_trip(["09:00 Park", "12:00 Zoo"], ratings={"Park": WALK})
    ratings = {"ratings": [{"number": 1} | WALK.model_dump()]}
    voices = {"voices": [{"stop_id": "1-2", "who": "adult", "says": "Look, a tiger!"}, {"stop_id": "9-9", "who": "adult", "says": "?"},
                         {"stop_id": "1-1", "who": "child", "says": "Who am I?"}]}
    response, gemini = post(body, ratings, voices)
    answer = response.json()
    assert "1. Zoo" in gemini.prompts[0] and "Park" not in gemini.prompts[0]
    assert set(answer["ratings"]) == {"Park", "Zoo"}
    assert [v["says"] for v in answer["voices"]] == ["Look, a tiger!"]


def test_catalogue_places_are_rated_beforehand(post):
    response, gemini = post(a_trip(["09:00 Red Fort"], ratings={}), {"voices": []})
    assert response.json()["ratings"]["Red Fort"]["is_break"] is False
    assert len(gemini.prompts) == 1  # only for the voices


def test_every_catalogue_place_has_a_rating():
    assert {p["name"] for d in DESTINATIONS for p in d["places"]} <= kept_ratings().keys()


def test_works_without_voices(post):
    response, _ = post(a_trip(["09:00 Park"]))
    assert response.status_code == 200
    assert response.json()["voices"] == []


def test_missing_ratings_are_an_error(post):
    assert post(a_trip(["09:00 Zoo"]), {"ratings": []})[0].status_code == 502


def test_notes_are_not_sent_to_the_model(post):
    body = a_trip(["09:00 Zoo"])
    body["trip"]["days"][0][0]["note"] = "Priya's birthday"
    _, gemini = post(body, {"ratings": [{"number": 1} | WALK.model_dump()]}, {"voices": []})
    assert "Priya" not in str(gemini.prompts)


def test_not_offered_where_the_free_tier_is_not_allowed(post):
    assert post(a_trip(["09:00 Park"]), headers={"x-vercel-ip-country": "FR"})[0].status_code == 451


def test_the_fix_comes_with_a_new_rehearsal(post):
    body = a_trip(["09:00 Fort", "13:30 Park"], ["13:00 Lunch"], company=["grandparent"])
    app_answer, _ = post(body, {"voices": []})
    assert app_answer.status_code == 200
    gemini = FakeGemini({"voices": []})
    app.dependency_overrides[gemini_client] = lambda: gemini
    answer = TestClient(app).post("/api/rehearsal/fix", json=body).json()
    assert answer["steps"] and answer["rehearsal"]["score"] > app_answer.json()["score"]
