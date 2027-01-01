"""Tests for scam practice with a stand-in for Gemini."""
import json
from types import SimpleNamespace

import pytest
from fastapi.testclient import TestClient

from backend.build_scenes import is_grounded
from backend.catalogue import BY_ID
from backend.library import load
from backend.main import app, gemini_client
from backend.practice import FOOLED_AT_MOST, scenes, score
from backend.schemas import MAX_LINES, Scene

SCENE = "varanasi-1"


class FakeGemini:
    def __init__(self, *answers):
        self.answers, self.asked = list(answers), []
        self.models = self

    def generate_content(self, contents, config, **_):
        self.asked.append((config.system_instruction, contents))
        return SimpleNamespace(text=json.dumps(self.answers.pop(0)))


@pytest.fixture
def post():
    def send(path, *answers, lines=("No thanks.",), scene_id=SCENE, headers=None):
        gemini = FakeGemini(*answers)
        app.dependency_overrides[gemini_client] = lambda: gemini
        talk = [{"role": "them" if i % 2 else "you", "text": text} for i, text in enumerate(lines)]
        return TestClient(app).post(path, json={"scene_id": scene_id, "lines": talk}, headers=headers), gemini

    yield send
    app.dependency_overrides.clear()


def says(traveller, text="Wait, my friend!"):
    return {"traveller": traveller, "says": text}


def judged(*verdicts):
    return {"lines": [{"number": n, "verdict": v, "why": "Because."} for n, v in enumerate(verdicts, start=1)]}


def test_every_scene_quotes_its_article():
    texts = {}
    for p in load()[0]:
        texts.setdefault(p["url"], []).append(p)
    for scene in scenes().values():
        as_scene = Scene(passage=1, **{key: scene[key] for key in Scene.model_fields if key != "passage"})
        assert any(is_grounded(as_scene, [p]) for p in texts[scene["url"]]), scene["id"]
        assert all(id in BY_ID for id in scene["destination_ids"])


def test_a_made_up_quote_is_not_grounded():
    scene = Scene(passage=1, **{key: scenes()[SCENE][key] for key in Scene.model_fields if key != "passage"})
    assert not is_grounded(scene, [{"text": "Varanasi is a holy city on the Ganges."}])
    assert not is_grounded(scene.model_copy(update={"passage": 5}), [{"text": scene.quote}])


def test_the_list_does_not_give_the_trick_away():
    found = TestClient(app).get("/api/practice/india-varanasi").json()
    assert [set(s) for s in found] == [{"id", "who", "setting", "opening"}]
    assert TestClient(app).get("/api/practice/nowhere").json() == []


def test_the_actor_knows_the_scene_and_the_talk(post):
    response, gemini = post("/api/practice", says("resisting"), lines=["No thanks.", "But it burned down!", "I'll look."])
    assert response.json() == {"says": "Wait, my friend!", "is_over": False, "is_serious": False}
    system, talk = gemini.asked[0]
    assert scenes()[SCENE]["goal"] in system
    assert [c.role for c in talk] == ["user", "model", "user"]


@pytest.mark.parametrize("ending", ["agreed", "left"])
def test_the_talk_ends_when_the_traveller_decides(post, ending):
    assert post("/api/practice", says(ending))[0].json()["is_over"]


def test_the_talk_ends_after_the_last_line(post):
    lines = ["No."] * (2 * MAX_LINES - 1)
    assert post("/api/practice", says("resisting"), lines=lines)[0].json()["is_over"]
    assert not post("/api/practice", says("resisting"), lines=lines[:-2])[0].json()["is_over"]
    assert post("/api/practice", lines=["No."] * (2 * MAX_LINES + 1))[0].status_code == 422


def test_someone_who_needs_help_gets_no_actor(post):
    answer = post("/api/practice", says("needs_help", "Come on, pay me!"))[0].json()
    assert answer["is_serious"] and "emergency" in answer["says"] and "pay me" not in answer["says"]


def test_lines_take_turns():
    send = TestClient(app).post
    both_mine = [{"role": "you", "text": "No."}, {"role": "you", "text": "No."}]
    app.dependency_overrides[gemini_client] = FakeGemini
    assert send("/api/practice", json={"scene_id": SCENE, "lines": both_mine}).status_code == 422
    assert send("/api/practice", json={"scene_id": SCENE, "lines": []}).status_code == 422
    app.dependency_overrides.clear()


def test_the_review_shows_the_trick_and_its_source(post):
    response, gemini = post("/api/practice/review", judged("stalled", "refused"), lines=["Hmm, really?", "Yes!", "No. My hotel, please."])
    answer = response.json()
    assert answer["score"] == 83 and not answer["fooled"]
    assert answer["source"]["url"].startswith("https://en.wikivoyage.org/") and "burned down" in answer["quote"]
    assert "Traveller, line 2: No. My hotel, please." in gemini.asked[0][1]


def test_a_review_that_skips_a_line_is_refused(post):
    assert post("/api/practice/review", judged("refused"), lines=["Hmm.", "Yes!", "No."])[0].status_code == 502


def test_scores():
    assert score(["refused"]) == 100
    assert score(["agreed"]) == 0
    assert score(["stalled", "refused"]) > score(["refused", "stalled"])
    assert score(["refused", "refused", "refused", "agreed"]) <= FOOLED_AT_MOST


def test_unknown_scene_and_blocked_country(post):
    assert post("/api/practice", scene_id="nope")[0].status_code == 404
    assert post("/api/practice", headers={"x-vercel-ip-country": "DE"})[0].status_code == 451
