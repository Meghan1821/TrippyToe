"""Everything that talks to Gemini: the client, the models we try, and what can go wrong."""
import logging
import os
from typing import TypeVar

import httpx2 as httpx
from google import genai
from google.genai import errors, types
from pydantic import BaseModel, ValidationError

from .schemas import schema_for_model

log = logging.getLogger(__name__)
Answer = TypeVar("Answer", bound=BaseModel)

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


def is_out_of_quota(model: str, error: errors.APIError) -> bool:
    """Logs what Google said. Trying again can't help a key that doesn't work, so that one is raised."""
    log.warning("%s failed: %s %s %s", model, error.code, error.status, error.message)
    if error.code in (401, 403) or "API key" in str(error):
        raise KeyRejected from error
    return error.code == 429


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
        except (ValidationError, httpx.HTTPError) as error:
            # Only the kind of error: the details can hold what the traveller wrote
            log.warning("%s gave no usable answer: %s", model, type(error).__name__)
    raise Busy if out_of_quota else NoAnswer
