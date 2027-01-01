"""Tests for the trip assistant with a stand-in for Gemini that calls the tools we tell it to."""
import json
from types import SimpleNamespace

import pytest
from fastapi.testclient import TestClient
from google.genai import errors, types

from backend import trip_tools
from backend.assistant import MAX_ROUNDS
from backend.gemini import MODELS, NoAnswer
from backend.main import app, gemini_client
from evals.assistant import a_request, score


def call(name, **args):
    return types.Part(function_call=types.FunctionCall(id=f"call-{name}", name=name, args=args))


def say(text):
    return types.Part(text=text)


class FakeGemini:
    """Each turn is a list of parts, or an error to raise. The last one is repeated."""

    def __init__(self, *turns):
        self.turns, self.calls = list(turns), []
        self.models = self

    def generate_content(self, contents, **call):
        self.calls.append(call | {"contents": list(contents)})
        turn = self.turns.pop(0) if len(self.turns) > 1 else self.turns[0]
        if isinstance(turn, Exception):
            raise turn
        return SimpleNamespace(candidates=[SimpleNamespace(content=types.Content(role="model", parts=turn))])

    def results(self, turn=1):
        """What the tools answered, as the model saw it in that turn"""
        return [part.function_response.response for part in self.calls[turn]["contents"][-1].parts]


@pytest.fixture
def ask():
    def send(*turns, case=None, headers=None, **trip):
        gemini = FakeGemini(*turns)
        app.dependency_overrides[gemini_client] = lambda: gemini
        body = a_request({"messages": ["Change it"]} | (case or {}))
        body["trip"] |= trip
        return TestClient(app).post("/api/assistant", json=body, headers=headers), gemini

    yield send
    app.dependency_overrides.clear()


def ids(body, day):
    return [stop["id"] for stop in body["days"][day - 1]]


def test_runs_the_tools_and_returns_the_changed_plan(ask):
    response, gemini = ask([call("move_stop", stop_id="s8", day=3, time="15:00"), call("remove_stop", stop_id="s9")], [say("Done!")])
    body = response.json()
    assert body["reply"] == "Done!"
    assert body["steps"] == ["Moved Parasailing to day 3, 3:00 pm", "Removed Anjuna flea market from day 2"]
    assert ids(body, 2) == ["s5", "s6", "s7", "s10", "s11"]
    assert ids(body, 3) == ["s12", "s13", "s8", "s14"]
    # The second turn has the model's own calls in it, and an answer to each
    assert [part.function_response.id for part in gemini.calls[1]["contents"][-1].parts] == ["call-move_stop", "call-remove_stop"]


def test_only_talking_changes_nothing(ask):
    body = ask([say("I moved it!")])[0].json()
    assert body["days"] is None and body["steps"] == []


def test_the_model_sees_the_plan_with_days_dates_and_ids(ask):
    _, gemini = ask([say("Hi")])
    text = gemini.calls[0]["contents"][-1].parts[0].text
    assert "Day 2, Saturday 09 January:" in text and "s8 | 14:30 | Parasailing" in text


@pytest.mark.parametrize("wrong, message", [
    (call("move_stop", stop_id="s99", day=1, time="10:00"), "no stop with the id s99"),
    (call("move_stop", stop_id="s8", day=9, time="10:00"), "no day 9"),
    (call("move_stop", stop_id="s8", day=1, time="25:00"), "time"),
    (call("add_stop", day=1, time="10:00", title="Moon", place_id="moon-base"), "not a listed place"),
    (call("add_stop", day=1, time="16:00", title="Beach", place_id="calangute-beach"), "already on day 2"),
    (call("set_trip_length", days=1), "Move or remove each one first"),
    (call("delete_everything"), "no tool called"),
])
def test_a_wrong_call_goes_back_to_the_model_and_changes_nothing(ask, wrong, message):
    response, gemini = ask([wrong], [say("Sorry")])
    assert message in gemini.results()[0]["error"]
    assert response.json()["days"] is None


def test_weather_has_a_line_for_each_day(ask):
    _, gemini = ask([call("check_weather")], [say("Wet")])
    assert gemini.results()[0]["Day 2, Saturday 09 January"] == "Thunderstorm, 23 to 27°C, 95% chance of rain"


def test_weather_needs_dates_and_a_forecast(ask):
    assert "no dates" in ask([call("check_weather")], [say("?")], case={"dates": False})[1].results()[0]["error"]
    assert "couldn't be loaded" in ask([call("check_weather")], [say("?")], forecast=None)[1].results()[0]["error"]


def test_guide_passages_reach_the_model(ask, monkeypatch):
    monkeypatch.setattr(trip_tools, "search", lambda *_, **__: [{"title": "Goa", "section": "See", "text": "A museum."}])
    response, gemini = ask([call("search_guide", question="museums")], [say("There is one")])
    assert gemini.results()[0] == {"passages": ["Goa, See: A museum."]}
    assert response.json()["steps"] == ["Searched Wikivoyage for “museums”"]


def test_a_guide_that_is_down_does_not_stop_the_assistant(ask, monkeypatch):
    def down(*_, **__):
        raise NoAnswer
    monkeypatch.setattr(trip_tools, "search", down)
    response, gemini = ask([call("search_guide", question="museums")], [say("Sorry")])
    assert response.status_code == 200 and "isn't available" in gemini.results()[0]["error"]


def test_warns_about_stops_that_are_too_close(ask):
    _, gemini = ask([call("move_stop", stop_id="s8", day=3, time="13:15")], [say("Done")])
    assert "WARNING: s13 and s8 start less than an hour apart" in gemini.results()[0]["Day 3, Sunday 10 January"]


def test_longer_trips_get_empty_days_to_fill(ask):
    response, _ = ask([call("set_trip_length", days=4)], [call("add_stop", day=4, time="10:00", title="Spice farm")], [say("Done")])
    assert [s["title"] for s in response.json()["days"][3]] == ["Spice farm"]


def test_shortening_may_drop_suggested_meals(ask):
    response, _ = ask([call("set_trip_length", days=2)], [say("Done")])
    assert len(response.json()["days"]) == 2


def test_an_endless_loop_is_stopped(ask):
    response, gemini = ask([call("check_weather")])
    assert response.status_code == 200
    assert len(gemini.calls) == MAX_ROUNDS + 1
    assert gemini.calls[-1]["config"].tool_config.function_calling_config.mode == types.FunctionCallingConfigMode.NONE


def test_another_model_takes_over_and_quota_errors_are_clear(ask):
    busy = errors.APIError(429, {"error": {"code": 429, "message": "no", "status": "X"}})
    assert ask(busy, busy, [say("Hi")])[0].json()["reply"] == "Hi"
    response, gemini = ask(busy)
    assert response.status_code == 429 and len(gemini.calls) == len(MODELS)


def test_waits_for_the_limit_when_google_says_it_is_short(ask, monkeypatch):
    waits = []
    monkeypatch.setattr("backend.gemini.time.sleep", waits.append)
    full = lambda s: errors.APIError(429, {"error": {"code": 429, "message": f"Please retry in {s}s.", "status": "X"}})
    assert ask(full(5.5), [say("Hi")])[0].json()["reply"] == "Hi"
    assert waits == []  # the second model has its own limit, so there is no need to wait
    assert ask(full(5.5), full(3000), [say("Hi")])[0].json()["reply"] == "Hi"
    assert waits == [6.5]  # as long as the first model said, since it is next again
    assert ask(full(3000), full(5.5), [say("Hi")])[0].status_code == 200
    assert waits == [6.5]


def test_not_offered_where_the_free_tier_is_not_allowed(ask):
    assert ask([say("Hi")], headers={"x-vercel-ip-country": "FR"})[0].status_code == 451


def test_score_notices_a_lost_stop():
    case = {"expect": {"changes": True, "keeps": ["s8"]}}
    days = [[{"id": "s1", "time": "09:00", "title": "Breakfast"}]] * 3
    checks = score(case, {"reply": "Done", "steps": [], "days": json.loads(json.dumps(days))})
    assert checks["Parasailing (s8) is still there"] is False and checks["changes the plan"] is True
