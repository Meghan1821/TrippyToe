"""The web API: POST /api/chat takes the conversation so far and returns a reply and a trip."""
from typing import Annotated

from fastapi import Depends, FastAPI, Header, HTTPException
from google import genai

from .planner import Busy, KeyRejected, NoAnswer, NotSetUp, make_client, plan_trip
from .schemas import ChatRequest, PlannerReply

app = FastAPI(title="TrippyToe API", docs_url="/api/docs", openapi_url="/api/openapi.json")

# Google's terms don't allow apps to offer Gemini's free tier to people in the EEA, Switzerland
# or the UK: https://ai.google.dev/gemini-api/terms. Empty this set if the key is on a paid plan.
NO_FREE_TIER = set(
    "AT BE BG HR CY CZ DK EE FI FR DE GR HU IS IE IT LV LI LT LU MT NL NO PL PT RO SK SI ES SE CH GB".split()
)


def gemini_client() -> genai.Client:
    try:
        return make_client()
    except NotSetUp:
        raise HTTPException(503, "The AI planner isn’t set up yet.")


@app.get("/api/health")
def health():
    return {"ok": True}


# A plain `def`: FastAPI runs it in a thread, so one slow answer doesn't hold up other people
@app.post("/api/chat")
def chat(
    request: ChatRequest,
    client: Annotated[genai.Client, Depends(gemini_client)],
    x_vercel_ip_country: Annotated[str | None, Header()] = None,
) -> PlannerReply:
    if x_vercel_ip_country in NO_FREE_TIER:
        raise HTTPException(451, "The AI planner isn’t available in your country yet. The search form above still works.")
    try:
        return plan_trip(request, client)
    except KeyRejected:
        raise HTTPException(503, "The AI planner’s key isn’t working.")
    except Busy:
        raise HTTPException(429, "The AI planner has reached its free limit. Try again in a minute, or tomorrow.")
    except NoAnswer:
        raise HTTPException(502, "The AI planner didn’t answer properly. Please try again.")
