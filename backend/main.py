"""The web API. POST /api/chat plans trips, /api/assistant edits them, /api/guide answers questions,
/api/landmark says what a photo shows, /api/rehearsal plays a trip to see where it breaks, and
/api/practice plays someone with a trick, to practise saying no."""
from contextlib import contextmanager
from typing import Annotated

from fastapi import Depends, FastAPI, Header, HTTPException
from google import genai

from .assistant import edit_trip
from .gemini import Busy, KeyRejected, NoAnswer, NotSetUp, make_client
from .guide import answer_question
from .landmark import identify
from .planner import plan_trip
from .practice import NoSuchScene, next_line, review, scenes_for
from .rehearsal import rehearse
from .repair import repair
from .schemas import (
    AssistantReply, AssistantRequest, ChatRequest, GuideAnswer, GuideQuestion, LandmarkAnswer, LandmarkPhoto, PlannerReply,
    FixReply, PracticeRequest, PracticeReview, PracticeTurn, RehearsalReply, RehearsalRequest, SceneCard,
)

app = FastAPI(title="TrippyToe API", docs_url="/api/docs", openapi_url="/api/openapi.json")

# Google's terms don't allow apps to offer Gemini's free tier to people in the EEA, Switzerland
# or the UK: https://ai.google.dev/gemini-api/terms. Empty this set if the key is on a paid plan.
NO_FREE_TIER = set(
    "AT BE BG HR CY CZ DK EE FI FR DE GR HU IS IE IT LV LI LT LU MT NL NO PL PT RO SK SI ES SE CH GB".split()
)


def check_country(x_vercel_ip_country: Annotated[str | None, Header()] = None):
    if x_vercel_ip_country in NO_FREE_TIER:
        raise HTTPException(451, "The AI features aren’t available in your country yet. The rest of TrippyToe still works.")


def gemini_client() -> genai.Client:
    try:
        return make_client()
    except NotSetUp:
        raise HTTPException(503, "The AI features aren’t set up yet.")


Gemini = Annotated[genai.Client, Depends(gemini_client)]


@contextmanager
def clear_errors(name: str):
    """Turns what can go wrong with Gemini into a status code and a sentence for the page."""
    try:
        yield
    except KeyRejected:
        raise HTTPException(503, f"The {name}’s key isn’t working.")
    except Busy:
        raise HTTPException(429, f"The {name} has reached its free limit. Try again in a minute, or tomorrow.")
    except NoSuchScene:
        raise HTTPException(404, "That scene isn’t here any more. Pick another one.")
    except NoAnswer:
        raise HTTPException(502, f"The {name} didn’t answer properly. Please try again.")


@app.get("/api/health")
def health():
    return {"ok": True}


# Plain `def`s: FastAPI runs them in a thread, so one slow answer doesn't hold up other people
@app.post("/api/chat", dependencies=[Depends(check_country)])
def chat(request: ChatRequest, client: Gemini) -> PlannerReply:
    with clear_errors("AI planner"):
        return plan_trip(request, client)


@app.post("/api/guide", dependencies=[Depends(check_country)])
def guide(request: GuideQuestion, client: Gemini) -> GuideAnswer:
    with clear_errors("travel guide"):
        return answer_question(request, client)


@app.post("/api/assistant", dependencies=[Depends(check_country)])
def assistant(request: AssistantRequest, client: Gemini) -> AssistantReply:
    with clear_errors("trip assistant"):
        return edit_trip(request, client)


@app.post("/api/landmark", dependencies=[Depends(check_country)])
def landmark(photo: LandmarkPhoto, client: Gemini) -> LandmarkAnswer:
    with clear_errors("photo search"):
        return identify(photo, client)


@app.post("/api/rehearsal", dependencies=[Depends(check_country)])
def rehearsal(request: RehearsalRequest, client: Gemini) -> RehearsalReply:
    with clear_errors("trip rehearsal"):
        return rehearse(request, client)


@app.post("/api/rehearsal/fix", dependencies=[Depends(check_country)])
def fix(request: RehearsalRequest, client: Gemini) -> FixReply:
    with clear_errors("trip rehearsal"):
        return repair(request, client)


@app.get("/api/practice/{destination_id}")
def practice_scenes(destination_id: str) -> list[SceneCard]:
    return scenes_for(destination_id)


def _has_spoken(request: PracticeRequest) -> PracticeRequest:
    if not request.lines:
        raise HTTPException(422, "Say something first.")
    return request


Spoken = Annotated[PracticeRequest, Depends(_has_spoken)]


@app.post("/api/practice", dependencies=[Depends(check_country)])
def practice(request: Spoken, client: Gemini) -> PracticeTurn:
    if request.lines[-1].role != "you":
        raise HTTPException(422, "It’s your turn to speak.")
    with clear_errors("scam practice"):
        return next_line(request, client)


@app.post("/api/practice/review", dependencies=[Depends(check_country)])
def practice_review(request: Spoken, client: Gemini) -> PracticeReview:
    with clear_errors("scam practice"):
        return review(request, client)
