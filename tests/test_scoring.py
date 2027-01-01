"""The scoring has to be right too, or a bad answer could pass."""
import json
from pathlib import Path

from backend.catalogue import BY_ID
from evals import guide
from evals.scoring import score

CASE = {"expect": {"destination_id": "goa", "days": 1, "travellers": 2}}


def answer(times=("09:00", "12:00", "15:00"), **changes):
    place_ids = [p["id"] for p in BY_ID["goa"]["places"]]
    stops = [{"time": t, "title": f"Stop {i}", "note": "", "place_id": place_ids[i % len(place_ids)]} for i, t in enumerate(times)]
    return {"reply": "Done", "trip": {"destination_id": "goa", "travellers": 2, "days": [{"stops": stops}]} | changes}


def failures(case, reply):
    return [name for name, ok in score(case, reply).items() if not ok]


def test_a_good_answer_passes_everything():
    assert failures(CASE, answer()) == []


def test_each_problem_is_caught():
    assert failures(CASE, answer(travellers=3)) == ["travellers is 2"]
    assert failures(CASE, answer(times=("09:00", "09:30", "15:00"))) == ["an hour or more between stops"]
    assert failures(CASE, answer(times=("09:00", "15:00"))) == ["3 to 5 stops a day"]
    assert failures(CASE, {"reply": "Where to?", "trip": None}) == ["has a trip"]
    assert failures({"expect": {"trip": None}}, answer()) == ["has no trip"]


def test_cases_use_destinations_that_exist():
    cases = json.loads((Path(__file__).parent.parent / "evals/cases.json").read_text(encoding="utf-8"))
    wanted = {c["expect"].get("destination_id") for c in cases} - {None}
    assert wanted <= BY_ID.keys()


def test_guide_answers_are_scored_on_source_and_fact():
    case = {"source": ["Iceland", "Norway"], "says": ["tromsø"]}
    answer = {"found": True, "answer": "Go to Tromsø [1].", "sources": [{"title": "Norway"}]}
    assert all(guide.score(case, answer).values())
    assert list(guide.score(case, answer | {"sources": [{"title": "Fiji"}]}).values()) == [True, False, True, True]
    assert guide.score({"found": False}, answer) == {"says it doesn't know": False}
