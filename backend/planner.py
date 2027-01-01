"""Asks Gemini for a trip, then checks the answer before anyone sees it."""
from datetime import date

from google import genai
from google.genai import types

from .catalogue import BY_ID, BY_NAME
from .gemini import generate
from .prompt import system_prompt
from .schemas import ChatRequest, PlannerReply, Trip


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
    answer = generate(client, system_prompt(request.today, request.currency), to_contents(request), PlannerReply)
    if answer.trip:
        answer.trip = check_trip(answer.trip, request.today)
    return answer
