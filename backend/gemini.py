"""Everything that talks to Gemini: the client, the models we try, and what can go wrong."""
import logging
import os
import re
import time
from typing import TypeVar

import httpx2 as httpx
from google import genai
from google.genai import errors, types
from pydantic import BaseModel, ValidationError

from .schemas import schema_for_model

log = logging.getLogger(__name__)
Answer = TypeVar("Answer", bound=BaseModel)

LONGEST_WAIT = 20  # seconds, for room under the limit of answers a minute

# Tried in order. The small models go first: on the free tier they answer in a few seconds, where the
# bigger one is often overloaded. Each model has its own free quota (500 answers a day for the first,
# 20 for the last), so the second takes over when the first has run out or gives a bad answer.
MODELS = ["gemini-3.5-flash-lite", "gemini-3.1-flash-lite", "gemini-3.5-flash-lite", "gemini-3.8-flash"]
TIMEOUT_MS = 24_000
BREATHER = 1.5  # seconds before the next try when Google is overloaded (503), which often passes quickly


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


def is_out_of_quota(model: str, error: errors.APIError) -> bool:
    """Logs what Google said. Trying again can't help a key that doesn't work, so that one is raised."""
    log.warning("%s failed: %s %s %s", model, error.code, error.status, error.message)
    if error.code in (401, 403) or "API key" in str(error):
        raise KeyRejected from error
    return error.code == 429


def seconds_to_wait(error: errors.APIError) -> float:
    """From "Please retry in 5.49s." Without that there is no telling, so: too long."""
    said = re.search(r"retry in ([\d.]+)s", error.message or "")
    return float(said[1]) + 1 if said else float("inf")


def generate(client: genai.Client, system: str, contents, shape: type[Answer]) -> Answer:
    """Asks the models in turn until one gives an answer that passes every check in `shape`."""
    config = types.GenerateContentConfig(
        system_instruction=system,
        response_mime_type="application/json",
        response_json_schema=schema_for_model(shape),
        thinking_config=types.ThinkingConfig(thinking_level=types.ThinkingLevel.LOW),
    )
    out_of_quota = False
    for model in MODELS:
        try:
            response = client.models.generate_content(model=model, contents=contents, config=config)
            return shape.model_validate_json(response.text or "")
        except errors.APIError as error:
            out_of_quota = is_out_of_quota(model, error) or out_of_quota
            if error.code == 503:
                time.sleep(BREATHER)
        except (ValidationError, httpx.HTTPError) as error:
            # Only the kind of error: the details can hold what the traveller wrote
            log.warning("%s gave no usable answer: %s", model, type(error).__name__)
    raise Busy if out_of_quota else NoAnswer


def next_step(client: genai.Client, system: str, contents: list[types.Content], tools: list[types.FunctionDeclaration],
              deadline: float, may_call: bool = True) -> types.Content:
    """One turn of an agent: the model either calls some of `tools` or writes its reply."""
    mode = types.FunctionCallingConfigMode.AUTO if may_call else types.FunctionCallingConfigMode.NONE
    waits = {}  # {model at its limit: seconds until it has room again}
    for model in MODELS:
        # An agent makes several calls in a row, so it can hit the limit halfway. Google says how
        # long that lasts, and waiting a few seconds beats giving up on the work so far.
        if waits.get(model, float("inf")) <= min(LONGEST_WAIT, deadline - time.monotonic() - 10):
            time.sleep(waits[model])
        seconds_left = deadline - time.monotonic()
        if seconds_left < 1:
            break
        config = types.GenerateContentConfig(
            system_instruction=system,
            tools=[types.Tool(function_declarations=tools)],
            tool_config=types.ToolConfig(function_calling_config=types.FunctionCallingConfig(mode=mode)),
            thinking_config=types.ThinkingConfig(thinking_level=types.ThinkingLevel.LOW),
            http_options=types.HttpOptions(timeout=int(min(TIMEOUT_MS, seconds_left * 1000))),
        )
        try:
            response = client.models.generate_content(model=model, contents=contents, config=config)
            content = response.candidates[0].content if response.candidates else None
            if content and any(part.function_call or (part.text and not part.thought) for part in content.parts or []):
                return content
            log.warning("%s gave an empty answer", model)
        except errors.APIError as error:
            if is_out_of_quota(model, error):
                waits[model] = seconds_to_wait(error)
        except httpx.HTTPError as error:
            log.warning("%s didn't answer: %s", model, type(error).__name__)
    raise Busy if waits else NoAnswer
