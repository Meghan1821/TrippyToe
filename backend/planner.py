"""Asks Gemini for a trip, then checks the answer before anyone sees it."""
import logging
import os
from datetime import date

import httpx2 as httpx
from google import genai
from google.genai import errors, types
from pydantic import ValidationError

from .catalogue import BY_ID, BY_NAME
from .prompt import system_prompt
from .schemas import ChatRequest, PlannerReply, Trip, schema_for_model

log = logging.getLogger(__name__)

# Tried in order. The small model goes first: on the free tier it answers in a few seconds, where
# the bigger one was often overloaded. It gets a second try, because a bad answer is usually a
# one-off. Then the bigger one, which has its own quota, covers for it.
MODELS = ["gemini-3.5-flash-lite", "gemini-3.5-flash-lite", "gemini-3.8-flash"]
TIMEOUT_MS = 30_000


class NotSetUp(Exception):
    """There is no API key."""


class KeyRejected(Exception):
    """Google doesn't accept the API key."""


class Busy(Exception):
    """The free quota is used up."""


class NoAnswer(Exception):
    """No model gave an answer we can use."""


def make_client() -> genai.Client:
    key = os.environ.get("GEMINI_API_KEY", "").strip()
    if not key:
        raise NotSetUp
    return genai.Client(api_key=key, http_options=types.HttpOptions(timeout=TIMEOUT_MS))


def to_contents(request: ChatRequest) -> list[types.Content]:
    """The chat in Gemini's format. The model has no memory, so it gets all of it every time."""
    contents = [
        types.Content(role="user" if m.role == "user" else "model", parts=[types.Part(text=m.text)])
        for m in request.messages
    ]
    if request.trip:
        draft = f"The plan so far, as data:\n{request.trip.model_dump_json()}"
        contents[-1].parts.insert(0, types.Part(text=draft))
    return contents


def check_trip(trip: Trip, today: date) -> Trip:
    """The schema guarantees the shape of an answer, not that it is true. This checks the facts
    we can check: a made-up id would break the page, so it is dropped and the stop is kept."""
    known = BY_ID.get(trip.destination_id) or BY_NAME.get(trip.destination_name.lower())
    trip.destination_id = known["id"] if known else None
    if known:
        trip.destination_name, trip.country = known["name"], known["country"]
    place_ids = {p["id"] for p in known["places"]} if known else set()

    for day in trip.days:
        day.stops.sort(key=lambda stop: stop.time)
        for stop in day.stops:
            if stop.place_id not in place_ids:
                stop.place_id = None
    if trip.start_date and trip.start_date < today:
        trip.start_date = None
    return trip


def plan_trip(request: ChatRequest, client: genai.Client) -> PlannerReply:
    config = types.GenerateContentConfig(
        system_instruction=system_prompt(request.today, request.currency),
        response_mime_type="application/json",
        response_json_schema=schema_for_model(),
        thinking_config=types.ThinkingConfig(thinking_level=types.ThinkingLevel.LOW),
    )
    out_of_quota = False
    for model in MODELS:
        try:
            response = client.models.generate_content(model=model, contents=to_contents(request), config=config)
            answer = PlannerReply.model_validate_json(response.text or "")
        except errors.APIError as error:
            log.warning("%s failed: %s %s %s", model, error.code, error.status, error.message)
            if error.code in (401, 403) or "API key" in str(error):
                raise KeyRejected from error
            out_of_quota = out_of_quota or error.code == 429
        except (ValidationError, httpx.HTTPError) as error:
            # Only the kind of error: the details can hold what the traveller wrote
            log.warning("%s gave no usable answer: %s", model, type(error).__name__)
        else:
            if answer.trip:
                answer.trip = check_trip(answer.trip, request.today)
            return answer
    raise Busy if out_of_quota else NoAnswer
