"""The guide's library: passages of travel articles, and the search that finds the right ones.

Each passage has a vector, a list of 768 numbers that stands for its meaning. Texts about the same
thing get vectors that point the same way, so "is it safe at night?" finds a passage about
pickpockets without sharing a word with it. build_library.py makes the two files read here.
"""
import json
import logging
from functools import cache
from pathlib import Path

import httpx2 as httpx
import numpy as np
from google import genai
from google.genai import errors, types

from .gemini import Busy, NoAnswer, is_out_of_quota

log = logging.getLogger(__name__)

FOLDER = Path(__file__).parent / "library"
PASSAGES, VECTORS = FOLDER / "passages.json", FOLDER / "vectors.npy"

EMBEDDING_MODEL = "gemini-embedding-2"
DIMENSIONS = 768


@cache
def load() -> tuple[list[dict], np.ndarray]:
    """Passage number i belongs to row i of the vectors. Read once, then kept in memory."""
    return json.loads(PASSAGES.read_text(encoding="utf-8"))["passages"], np.load(VECTORS).astype(np.float32)


def embed(client: genai.Client, texts: list[str]) -> np.ndarray:
    """One row per text. Each text is its own Content, or Gemini would blend them into one vector."""
    contents = [types.Content(parts=[types.Part(text=text)]) for text in texts]
    config = types.EmbedContentConfig(output_dimensionality=DIMENSIONS)
    out_of_quota = False
    for _ in range(2):
        try:
            response = client.models.embed_content(model=EMBEDDING_MODEL, contents=contents, config=config)
            vectors = np.array([e.values for e in response.embeddings], dtype=np.float32)
            return vectors / np.linalg.norm(vectors, axis=1, keepdims=True)
        except errors.APIError as error:
            out_of_quota = is_out_of_quota(EMBEDDING_MODEL, error) or out_of_quota
        except httpx.HTTPError as error:
            log.warning("%s didn't answer: %s", EMBEDDING_MODEL, type(error).__name__)
    raise Busy if out_of_quota else NoAnswer


# Gemini wants to be told which side of a search a text is on:
# https://ai.google.dev/gemini-api/docs/embeddings
def as_document(passage: dict) -> str:
    return f'title: {passage["title"]}, {passage["section"]} | text: {passage["text"]}'


def as_query(question: str) -> str:
    return f"task: question answering | query: {question}"


def search(client: genai.Client, question: str, destination_id: str | None = None, limit: int = 6) -> list[dict]:
    """The passages closest in meaning to the question, best first."""
    passages, vectors = load()
    query = embed(client, [as_query(question)])[0]
    # Every vector has length 1, so this multiplication gives the cosine similarity with each passage
    scores = vectors @ query
    best_first = np.argsort(-scores)
    found = [passages[i] for i in best_first if destination_id in (None, *passages[i]["destination_ids"])]
    return found[:limit]
