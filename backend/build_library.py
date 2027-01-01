"""Builds the travel guide's library from Wikivoyage. Run it again to refresh the articles.

    python -m backend.build_library          # needs GEMINI_API_KEY

1. Download the articles in ARTICLES.
2. Cut them into passages of a few paragraphs, each within one section.
3. Ask Gemini for a vector for every passage, and save both.

The free tier gives 1,000 vectors a day, counted until midnight in California, and the questions
people ask the guide use the same allowance. Finished ones are saved as it goes,
so if it stops, run it again later and it carries on. Unchanged passages are never sent twice.
"""
import json
import re
import time
from datetime import date

import httpx2 as httpx
import numpy as np

from .catalogue import BY_ID
from .gemini import Busy, make_client
from .library import DIMENSIONS, FOLDER, PASSAGES, VECTORS, as_document, embed

API = "https://en.wikivoyage.org/w/api.php"
LICENCE = "CC BY-SA 4.0"

# The Wikivoyage articles for each destination in the catalogue
ARTICLES = {
    "taj-mahal": ["Agra"], "goa": ["Goa"], "paris": ["Paris"], "tokyo": ["Tokyo"], "bali": ["Bali"],
    "new-york": ["New York City"], "egypt": ["Egypt"], "egypt-cairo": ["Cairo", "Giza"], "egypt-luxor": ["Luxor"],
    "morocco-marrakesh": ["Marrakech"], "south-africa-cape-town": ["Cape Town"],
    "kenya-safari": ["Nairobi", "Maasai Mara National Reserve"],
    "tanzania-safari": ["Serengeti National Park", "Zanzibar"],
    "mauritius": ["Mauritius"], "seychelles": ["Seychelles"], "namibia": ["Namibia"],
    "india-delhi": ["Delhi"], "india-jaipur": ["Jaipur"], "india-varanasi": ["Varanasi"], "india-kerala": ["Kerala"],
    "india-kashmir": ["Kashmir", "Srinagar"], "india-ladakh": ["Ladakh", "Leh"], "india-udaipur": ["Udaipur"],
    "thailand-bangkok": ["Bangkok"], "thailand-phuket": ["Phuket", "Krabi Province"], "china-beijing": ["Beijing"],
    "uae-dubai": ["Dubai"], "turkey-istanbul": ["Istanbul"], "jordan-petra": ["Petra", "Wadi Rum"],
    "japan-kyoto": ["Kyoto"], "nepal-everest": ["Kathmandu", "Everest Base Camp Trek"], "singapore": ["Singapore"],
    "maldives": ["Maldives"], "italy-rome": ["Rome"], "italy-venice": ["Venice"], "spain-barcelona": ["Barcelona"],
    "uk-london": ["London"], "greece-santorini": ["Santorini"], "portugal-lisbon": ["Lisbon"], "iceland": ["Iceland"],
    "norway-fjords": ["Norway", "Geiranger"], "czechia-prague": ["Prague"], "hungary-budapest": ["Budapest"],
    "croatia-dubrovnik": ["Dubrovnik", "Croatia"], "usa-los-angeles": ["Los Angeles"],
    "usa-national-parks": ["Grand Canyon National Park", "Yellowstone National Park"],
    "canada-banff": ["Banff National Park", "Banff"], "mexico-cancun": ["Cancún", "Tulum"],
    "caribbean-cuba": ["Havana", "Cuba"], "brazil-rio": ["Rio de Janeiro"],
    "peru-machu-picchu": ["Machu Picchu", "Cuzco"], "argentina-buenos-aires": ["Buenos Aires"],
    "chile-patagonia": ["Torres del Paine National Park", "Puerto Natales"],
    "colombia-cartagena": ["Cartagena (Colombia)", "Colombia"], "bolivia-uyuni": ["Salar de Uyuni", "Bolivia"],
    "australia-sydney": ["Sydney"], "australia-uluru": ["Uluru-Kata Tjuta National Park", "Alice Springs"],
    "new-zealand-queenstown": ["Queenstown (New Zealand)", "New Zealand"], "fiji": ["Fiji"],
}

# The sections travellers ask about, and how many passages to keep of each. The start of a section
# is its overview.
SECTIONS = {
    "Understand": 3, "Get in": 2, "Get around": 2, "See": 4, "Do": 1, "Buy": 1, "Eat": 2, "Drink": 1,
    "Stay safe": 2, "Stay healthy": 1, "Respect": 1, "Fees and permits": 1,
}
# Left out, because travellers rarely ask and they would push out the climate and the culture
SKIPPED_PARTS = {"History", "Politics", "Economy", "Tourist information", "Visitor information", "Read", "Listen", "Watch"}
# Entries for single hotels, restaurants and shops go out of date fastest. They have a phone number.
# There is no "Sleep" above for the same reason.
WITHOUT_ENTRIES = {"Buy", "Eat", "Drink"}
SIZE = 1500  # characters in a passage, about 350 tokens

BATCH = 20  # passages in one request
PAUSE = 20  # seconds between requests, to stay under the free tokens-per-minute limit


def download(title: str) -> dict:
    """An article as plain text with == headings ==, and the address of this exact version."""
    params = {
        "action": "query", "titles": title, "redirects": 1, "format": "json", "formatversion": 2,
        "prop": "extracts|revisions", "explaintext": 1, "exsectionformat": "wiki", "rvprop": "ids",
    }
    for _ in range(20):
        response = httpx.get(API, params=params, headers={"User-Agent": "travel-guide-builder/1.0"}, timeout=30)
        if response.status_code != 429:
            break
        time.sleep(int(response.headers.get("retry-after", 60)) + 1)  # Wikivoyage says how long to wait
    response.raise_for_status()
    time.sleep(1)
    page = response.json()["query"]["pages"][0]
    if page.get("missing"):
        raise SystemExit(f"Wikivoyage has no article called {title!r}")
    return page


def split(text: str, size: int = SIZE) -> list[str]:
    """Whole paragraphs, joined until they reach `size`. A very long one is cut between sentences."""
    pieces, current = [], ""
    for paragraph in filter(None, map(str.strip, text.split("\n"))):
        parts = re.split(r"(?<=[.!?]) ", paragraph) if len(paragraph) > size else [paragraph]
        for i, part in enumerate(parts):
            if current and len(current) + len(part) > size:
                pieces.append(current)
                current = ""
            current += (" " if i and current else "\n" if current else "") + part
    return pieces + [current] if current else pieces


def tidy(section: str, text: str) -> str:
    """Drops the parts we don't want, and turns smaller headings into "By train:"."""
    first, *rest = re.split(r"^=== *([^=].*?) *===$", text, flags=re.M)
    text = first + "".join(f"=== {name} ==={body}" for name, body in zip(rest[::2], rest[1::2]) if name not in SKIPPED_PARTS)
    if section in WITHOUT_ENTRIES:
        text = "\n".join(line for line in text.split("\n") if "☏" not in line)
    return re.sub(r"^=+ *(.*?) *=+$", r"\1:", text, flags=re.M)


def to_passages(page: dict, destination_ids: list[str]) -> list[dict]:
    # re.split gives [introduction, heading, text, heading, text, ...]
    intro, *rest = re.split(r"^== *([^=].*?) *==$", page["extract"], flags=re.M)
    sections = [("Overview", intro, 1)] + [
        (heading, text, SECTIONS[heading]) for heading, text in zip(rest[::2], rest[1::2]) if heading in SECTIONS]
    url = f'https://en.wikivoyage.org/w/index.php?oldid={page["revisions"][0]["revid"]}'
    passages = []
    for heading, text, keep in sections:
        link = url if heading == "Overview" else f'{url}#{heading.replace(" ", "_")}'
        text = tidy(heading, text)
        passages += [
            {"title": page["title"], "section": heading, "url": link, "destination_ids": destination_ids, "text": piece}
            for piece in split(text)[:keep] if len(piece) > 80
        ]
    return passages


def save(passages: list[dict], vectors: dict[str, np.ndarray]):
    """Only passages with a vector, so the two files always match."""
    done = [p for p in passages if as_document(p) in vectors]
    FOLDER.mkdir(exist_ok=True)
    about = {"source": "Wikivoyage contributors", "licence": LICENCE, "downloaded": date.today().isoformat()}
    PASSAGES.write_text(json.dumps(about | {"passages": done}, ensure_ascii=False, indent=1), encoding="utf-8")
    rows = [vectors[as_document(p)] for p in done]
    np.save(VECTORS, np.array(rows, dtype=np.float16).reshape(-1, DIMENSIONS))  # half the size, same results


def finished() -> dict[str, np.ndarray]:
    """The vectors from last time, by the text they stand for."""
    if not PASSAGES.exists():
        return {}
    passages = json.loads(PASSAGES.read_text(encoding="utf-8"))["passages"]
    return dict(zip(map(as_document, passages), np.load(VECTORS)))


def main():
    assert ARTICLES.keys() == BY_ID.keys(), "ARTICLES and the catalogue list different destinations"
    titles: dict[str, list[str]] = {}
    for destination_id, wanted in ARTICLES.items():
        for title in wanted:
            titles.setdefault(title, []).append(destination_id)
    passages = [p for title, ids in titles.items() for p in to_passages(download(title), ids)]

    vectors = finished()
    todo = [p for p in passages if as_document(p) not in vectors]
    print(f"{len(passages)} passages from {len(titles)} articles, {len(todo)} need a vector")
    client = make_client()
    for start in range(0, len(todo), BATCH):
        texts = [as_document(p) for p in todo[start:start + BATCH]]
        try:
            rows = embed(client, texts)
        except Busy:
            print("Waiting a minute for the free limit")
            time.sleep(60)
            try:
                rows = embed(client, texts)
            except Busy:
                save(passages, vectors)
                raise SystemExit(f"Today's free limit is used up after {start} passages. Run this again tomorrow.")
        vectors |= zip(texts, rows)
        save(passages, vectors)
        print(f"{min(start + BATCH, len(todo))} of {len(todo)}")
        time.sleep(PAUSE)
    save(passages, vectors)


if __name__ == "__main__":
    main()
