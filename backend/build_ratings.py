"""Has Gemini rate every place in the catalogue once, and keeps the answers in ratings.json.

    python -m backend.build_ratings

The model's judgement differs a little each time, and with it the score of a rehearsal. Kept in a file,
the same plan gets the same score for everyone, and a wrong rating can be corrected by hand.
Run it again after adding places: it only asks about new ones.
"""
import json
import time

from .catalogue import DESTINATIONS
from .gemini import Busy, NoAnswer, generate, make_client
from .rehearsal import RATING_RULES, RATINGS_FILE
from .schemas import StopRatings

# The stops the website fills in by itself: see src/utils/aiPlanner.js
FILLED_IN = ["Breakfast at a local café", "Lunch", "Sunset dinner and evening lights", "Scenic wanderings", "Artisan market shopping"]
AT_ONCE = 25


def main():
    wanted = {title: title for title in FILLED_IN} | {
        p["name"]: f'{p["name"]} ({d["name"]}, {d["country"]})' for d in DESTINATIONS for p in d["places"]}
    done = json.loads(RATINGS_FILE.read_text(encoding="utf-8")) if RATINGS_FILE.exists() else {}
    todo = [title for title in wanted if title not in done]
    client = make_client()
    for i in range(0, len(todo), AT_ONCE):
        titles = todo[i:i + AT_ONCE]
        numbered = "\n".join(f"{n}. {wanted[title]}" for n, title in enumerate(titles, start=1))
        try:
            ratings = generate(client, RATING_RULES, f"Stops:\n{numbered}", StopRatings).ratings
        except (Busy, NoAnswer):
            print("Gemini is busy. Run this again for the rest.")
            continue
        done |= {titles[r.number - 1]: r.rating().model_dump() for r in ratings if 1 <= r.number <= len(titles)}
        lines = ",\n".join(f"{json.dumps(t, ensure_ascii=False)}: {json.dumps(r)}" for t, r in done.items() if t in wanted)
        RATINGS_FILE.write_text(f"{{\n{lines}\n}}\n", encoding="utf-8")
        time.sleep(3)
    print(f"{len([t for t in wanted if t in done])} of {len(wanted)} places have a rating")


if __name__ == "__main__":
    main()
