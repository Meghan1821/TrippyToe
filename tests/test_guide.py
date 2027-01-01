"""Tests for the travel guide with a tiny library and a stand-in for Gemini."""
import json
from types import SimpleNamespace

import numpy as np
import pytest
from fastapi.testclient import TestClient

from backend import library
from backend.build_library import ARTICLES, split, tidy, to_passages
from backend.catalogue import BY_ID
from backend.guide import with_sources
from backend.main import app, gemini_client
from backend.schemas import GuideDraft


def passage(title, section, *destination_ids):
    return {"title": title, "section": section, "url": f"https://example.org/{title}#{section}", "text": f"About {title}.",
            "destination_ids": list(destination_ids)}


# Three passages whose vectors point along one axis each
LIBRARY = [passage("Agra", "Get in", "taj-mahal"), passage("Goa", "Eat", "goa"), passage("Goa", "Stay safe", "goa")]


class FakeGemini:
    """Turns every question into `query`, and gives back the prepared answers in turn."""

    def __init__(self, query, *answers):
        self.query, self.answers, self.prompts = query, list(answers), []
        self.models = self

    def embed_content(self, contents, **_):
        return SimpleNamespace(embeddings=[SimpleNamespace(values=self.query) for _ in contents])

    def generate_content(self, contents, **_):
        self.prompts.append(contents)
        return SimpleNamespace(text=json.dumps(self.answers.pop(0)))


@pytest.fixture
def ask(monkeypatch):
    monkeypatch.setattr(library, "load", lambda: (LIBRARY, np.eye(3, dtype=np.float32)))

    def send(*answers, query=(0.1, 0.5, 0.9), headers=None, **body):
        gemini = FakeGemini(query, *answers)
        app.dependency_overrides[gemini_client] = lambda: gemini
        response = TestClient(app).post("/api/guide", json={"question": "Is it safe?"} | body, headers=headers)
        return response, gemini

    yield send
    app.dependency_overrides.clear()


def found(answer):
    return {"found": True, "answer": answer}


def test_closest_passages_come_first_in_the_prompt(ask):
    _, gemini = ask(found("Yes [1]."))
    prompt = gemini.prompts[0]
    assert prompt.index("[1] Goa, Stay safe") < prompt.index("[2] Goa, Eat") < prompt.index("[3] Agra, Get in")
    assert prompt.endswith("Question: Is it safe?")


def test_only_looks_in_the_open_destination(ask):
    _, gemini = ask(found("Yes [1]."), destination_id="taj-mahal")
    assert "Agra" in gemini.prompts[0] and "Goa" not in gemini.prompts[0]


def test_sources_are_the_cited_passages_counted_from_1(ask):
    response, _ = ask(found("Take the train [3]. Eat fish [2, 3]."))
    body = response.json()
    assert body["answer"] == "Take the train [1]. Eat fish [2][1]."
    assert [(s["number"], s["title"], s["section"]) for s in body["sources"]] == [(1, "Agra", "Get in"), (2, "Goa", "Eat")]


def test_made_up_sources_are_removed(ask):
    assert ask(found("Yes [1][9]."))[0].json()["answer"] == "Yes [1]."
    assert ask(found("Yes [9]."))[0].json()["found"] is False


def test_two_passages_of_one_section_are_one_source():
    passages = [passage("Goa", "Eat"), passage("Goa", "Eat"), passage("Goa", "Drink")]
    answer = with_sources(GuideDraft(found=True, answer="Fish [1][2]. Feni [3]."), passages)
    assert answer.answer == "Fish [1]. Feni [2]."
    assert [s.section for s in answer.sources] == ["Eat", "Drink"]


def test_an_answer_without_sources_is_asked_for_again(ask):
    response, gemini = ask(found("Trust me."), found("Yes [1]."))
    assert response.json()["answer"] == "Yes [1]."
    assert len(gemini.prompts) == 2


def test_says_when_the_library_has_no_answer(ask):
    response, _ = ask({"found": False, "answer": "The guide has nothing about that [1]."})
    assert response.json() == {"found": False, "answer": "The guide has nothing about that.", "sources": []}


def test_a_place_without_articles_never_reaches_the_model(ask):
    response, gemini = ask(destination_id="atlantis")
    assert response.json()["found"] is False
    assert gemini.prompts == []


def test_not_offered_where_the_free_tier_is_not_allowed(ask):
    assert ask(headers={"x-vercel-ip-country": "FR"})[0].status_code == 451


def test_every_destination_has_articles():
    assert ARTICLES.keys() == BY_ID.keys()


def test_articles_are_cut_into_sections_without_the_hotels():
    page = {"title": "Agra", "revisions": [{"revid": 7}], "extract":
            f"{'Intro. ' * 20}\n\n== Get in ==\n=== By train ===\n{'Fast trains. ' * 20}\n\n== Sleep ==\n{'Hotel. ' * 20}"}
    passages = to_passages(page, ["taj-mahal"])
    assert [p["section"] for p in passages] == ["Overview", "Get in"]
    assert passages[1]["text"].startswith("By train:\nFast trains.")
    assert passages[0]["url"].endswith("oldid=7")
    assert passages[1]["url"].endswith("oldid=7#Get_in")


def test_old_news_and_single_restaurants_are_left_out():
    assert tidy("Understand", "Big city.\n=== History ===\nOld.\n=== Climate ===\nHot.") == "Big city.\nClimate:\nHot."
    assert tidy("Eat", "Try dosa.\nCafe X, ☏ 123.") == "Try dosa."


def test_split_keeps_paragraphs_whole_and_cuts_long_ones_between_sentences():
    assert split("aaaa\nbbbb\ncccc", size=10) == ["aaaa\nbbbb", "cccc"]
    assert split("One two. Three four. Five.", size=12) == ["One two.", "Three four.", "Five."]
