"""Tests for landmark recognition with a stand-in for Gemini. evals/landmark.py tries the real one."""
import base64
import json
from types import SimpleNamespace

import pytest
from fastapi.testclient import TestClient

from backend.catalogue import DESTINATIONS
from backend.main import app, gemini_client
from backend.schemas import MAX_PHOTO

JPEG = b"\xff\xd8\xff" + b"photo"
FORT = {"clues": "Red walls", "certainty": "certain", "name": "Agra Fort", "city": "Agra", "country": "India", "about": "A fort."}


class FakeGemini:
    """Gives back the prepared answers in turn."""

    def __init__(self, *answers):
        self.answers, self.contents = list(answers), []
        self.models = self

    def generate_content(self, contents, **_):
        self.contents.append(contents)
        return SimpleNamespace(text=json.dumps(self.answers.pop(0)))


@pytest.fixture
def send():
    def post(*answers, image=JPEG, headers=None):
        gemini = FakeGemini(*answers)
        app.dependency_overrides[gemini_client] = lambda: gemini
        body = {"image": base64.b64encode(image).decode()}
        return TestClient(app).post("/api/landmark", json=body, headers=headers), gemini

    yield post
    app.dependency_overrides.clear()


def test_the_photo_reaches_the_model(send):
    response, gemini = send(FORT)
    assert response.json()["name"] == "Agra Fort"
    photo = gemini.contents[0][0].inline_data
    assert (photo.data, photo.mime_type) == (JPEG, "image/jpeg")


def test_the_catalogue_decides_where_a_place_is(send):
    body = send(FORT | {"place_id": "agra-fort", "destination_id": "paris"})[0].json()
    assert (body["place_id"], body["destination_id"]) == ("agra-fort", "taj-mahal")


def test_made_up_ids_are_dropped(send):
    body = send(FORT | {"place_id": "atlantis-gate", "destination_id": "atlantis"})[0].json()
    assert (body["found"], body["place_id"], body["destination_id"]) == (True, None, None)


def test_a_landmark_outside_the_catalogue_keeps_its_destination(send):
    body = send(FORT | {"name": "Itmad-ud-Daulah", "destination_id": "taj-mahal"})[0].json()
    assert (body["place_id"], body["destination_id"]) == (None, "taj-mahal")


def test_an_unknown_place_says_nothing_more(send):
    body = send({"clues": "A beach", "certainty": "unknown", "name": "Goa maybe", "place_id": "agra-fort"})[0].json()
    assert body["found"] is False
    assert body["name"] == "" and body["place_id"] is None


def test_says_when_it_is_not_certain(send):
    assert send(FORT | {"certainty": "likely"})[0].json()["certain"] is False


def test_an_answer_without_a_name_is_asked_for_again(send):
    response, gemini = send(FORT | {"name": ""}, FORT)
    assert response.json()["name"] == "Agra Fort"
    assert len(gemini.contents) == 2


@pytest.mark.parametrize("image", [b"", b"<svg></svg>", JPEG + b"0" * MAX_PHOTO])
def test_only_jpegs_of_a_normal_size_reach_the_model(send, image):
    response, gemini = send(image=image)
    assert response.status_code == 422
    assert gemini.contents == []


def test_not_offered_where_the_free_tier_is_not_allowed(send):
    assert send(headers={"x-vercel-ip-country": "FR"})[0].status_code == 451


def test_no_two_destinations_share_a_place_id():
    ids = [p["id"] for d in DESTINATIONS for p in d["places"]]
    assert len(ids) == len(set(ids))
