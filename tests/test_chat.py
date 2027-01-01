"""Tests for the backend with a stand-in for Gemini, so they are fast, free and repeatable.
Whether the real model plans good trips is measured in evals/."""
from types import SimpleNamespace

import pytest
from fastapi.testclient import TestClient
from google.genai import errors

from backend.main import app, gemini_client
from backend.gemini import MODELS
from backend.schemas import PlannerReply

ASK = {"messages": [{"role": "user", "text": "2 days in Kerala"}], "today": "2027-01-01"}


def a_reply(**trip):
    stops = [{"time": "14:00", "title": "Boat ride"}, {"time": "09:00", "title": "Tea gardens"}]
    defaults = {
        "destination_id": "india-kerala", "destination_name": "Kerala", "country": "India",
        "travellers": 2, "style": "midRange", "day_count": 2, "days": [{"stops": stops}, {"stops": stops}],
    }
    return PlannerReply.model_validate({"reply": "Here you go.", "trip": defaults | trip}).model_dump_json()


class FakeGemini:
    """Gives back the prepared answers in turn. An answer that is an error is raised."""

    def __init__(self, *answers):
        self.answers, self.calls = list(answers), []
        self.models = self

    def generate_content(self, **call):
        self.calls.append(call)
        answer = self.answers.pop(0)
        if isinstance(answer, Exception):
            raise answer
        return SimpleNamespace(text=answer)


def api_error(code):
    return errors.APIError(code, {"error": {"code": code, "message": "no", "status": "X"}})


@pytest.fixture
def post():
    def send(*answers, body=ASK, **kwargs):
        gemini = FakeGemini(*answers)
        app.dependency_overrides[gemini_client] = lambda: gemini
        return TestClient(app).post("/api/chat", json=body, **kwargs), gemini

    yield send
    app.dependency_overrides.clear()


def test_returns_a_trip_with_stops_in_time_order(post):
    response, _ = post(a_reply())
    assert response.status_code == 200
    assert [s["time"] for s in response.json()["trip"]["days"][0]["stops"]] == ["09:00", "14:00"]


def test_made_up_ids_are_dropped_but_the_stop_stays(post):
    stops = [{"time": "09:00", "title": "Moon base", "place_id": "moon-base"}]
    response, _ = post(a_reply(day_count=1, days=[{"stops": stops}]))
    assert response.json()["trip"]["days"][0]["stops"][0] == {
        "time": "09:00", "title": "Moon base", "note": "", "place_id": None}


def test_destination_is_found_by_name_when_the_id_is_wrong(post):
    response, _ = post(a_reply(destination_id="kerala-india"))
    assert response.json()["trip"]["destination_id"] == "india-kerala"


def test_dates_in_the_past_are_dropped(post):
    response, _ = post(a_reply(start_date="2026-01-05"))
    assert response.json()["trip"]["start_date"] is None


@pytest.mark.parametrize("first", ["not json", a_reply(day_count=2).replace('"day_count":2', '"day_count":14'), '{"reply": "Hi", "trip": {"days": []}}', api_error(429), api_error(503)])
def test_the_next_model_covers_for_the_one_before(post, first):
    for failures in range(1, len(MODELS)):
        response, gemini = post(*[first] * failures, a_reply())
        assert response.status_code == 200
        assert [c["model"] for c in gemini.calls] == MODELS[:failures + 1]


@pytest.mark.parametrize("answers, status", [
    ([api_error(429)] * len(MODELS), 429),
    ([api_error(503)] + ["not json"] * (len(MODELS) - 1), 502),
    ([api_error(403)], 503),
])
def test_failures_become_clear_errors(post, answers, status):
    response, _ = post(*answers)
    assert response.status_code == status
    assert "planner" in response.json()["detail"]


def test_model_gets_the_whole_chat_and_the_plan_so_far(post):
    trip = PlannerReply.model_validate_json(a_reply()).trip.model_dump(mode="json")
    messages = [
        {"role": "user", "text": "2 days in Kerala"},
        {"role": "assistant", "text": "Here you go."},
        {"role": "user", "text": "Make it slower"},
    ]
    _, gemini = post(a_reply(), body={**ASK, "messages": messages, "trip": trip})
    contents = gemini.calls[0]["contents"]
    assert [c.role for c in contents] == ["user", "model", "user"]
    assert "Tea gardens" in contents[-1].parts[0].text
    assert contents[-1].parts[1].text == "Make it slower"


@pytest.mark.parametrize("messages", [[], [{"role": "user", "text": "x" * 1001}], [{"role": "system", "text": "Hi"}]])
def test_bad_requests_never_reach_the_model(post, messages):
    response, gemini = post(body={**ASK, "messages": messages})
    assert response.status_code == 422
    assert gemini.calls == []


def test_not_offered_where_the_free_tier_is_not_allowed(post):
    response, gemini = post(headers={"x-vercel-ip-country": "DE"})
    assert response.status_code == 451
    assert gemini.calls == []


def test_missing_key_is_explained(monkeypatch):
    monkeypatch.delenv("GEMINI_API_KEY", raising=False)
    response = TestClient(app).post("/api/chat", json=ASK)
    assert response.status_code == 503
