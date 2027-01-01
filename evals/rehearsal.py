"""Checks the two things about the trip rehearsal that depend on the real model.

    python -m evals.rehearsal                                      # the code on this computer
    python -m evals.rehearsal --url https://trippy-toe.vercel.app  # the live site

1. Does it rate places that aren't in ratings.json sensibly? A beach is outdoors, and a hike is harder than a museum.
2. Do the ratings lead to the right problems, and to a fix that helps? The fix itself is our own code
   (backend/repair.py), but it can only be as good as the ratings.
"""
import argparse
import sys
import time

import httpx2 as httpx
from fastapi import HTTPException

from evals.assistant import START, a_request, stop

COMPANY = ["adult", "grandparent", "child"]
# (title, what has to be true of its rating)
PLACES = {
    "Baga Beach": {"outdoors": True, "is_break": False, "suits_children": True},
    "Uffizi Gallery": {"outdoors": False, "is_break": False},
    "Hike to the top of Mount Fuji": {"outdoors": True, "effort": [4]},
    "Lunch: fish thali": {"is_break": True},
    "Coffee at a café": {"is_break": True, "effort": [1]},
    "Flamenco show": {"outdoors": False, "is_break": False},
    "Mehrangarh Fort": {"is_break": False, "effort": [2, 3, 4]},
    "Houseboat cruise on the backwaters": {"is_break": False, "effort": [1, 2]},
}


def post(url: str | None, path: str, body: dict) -> dict:
    if url:
        response = httpx.post(f"{url.rstrip('/')}/api/{path}", json=body, timeout=120)
        response.raise_for_status()
        return response.json()
    from backend import main, schemas
    run, shape = {"rehearsal": (main.rehearsal, schemas.RehearsalRequest), "rehearsal/fix": (main.fix, schemas.RehearsalRequest)}[path]
    return run(shape.model_validate(body), main.gemini_client()).model_dump(mode="json")


def check_ratings(url: str | None) -> dict[str, bool]:
    day = [stop(f"s{i}", f"{8 + i:02}:00", title) for i, title in enumerate(PLACES)]
    answer = post(url, "rehearsal", {"trip": {"destination_name": "World tour", "days": [day]}, "company": ["adult"]})
    checks = {}
    for title, wanted in PLACES.items():
        for field, value in wanted.items():
            got = answer["ratings"][title][field]
            checks[f"{title}: {field} is {value}, got {got}"] = got in value if isinstance(value, list) else got == value
    return checks


def a_hot_delhi() -> dict:
    """Five big sights on one day at 39°C, and two nearly empty days."""
    hot = {"label": "Clear sky", "max": 39, "min": 28, "rain_chance": 0}
    meals = [("08:30", "Breakfast"), ("13:00", "Lunch"), ("19:30", "Dinner")]
    sights = [("09:30", "Red Fort"), ("11:00", "Jama Masjid, climb the minaret"), ("14:00", "Qutub Minar"),
              ("15:30", "Humayun's Tomb"), ("17:00", "Walk through Chandni Chowk")]
    days = [sorted(meals + (sights if number == 1 else []), key=lambda s: s[0]) for number in (1, 2, 3)]
    return a_request({"messages": ["?"]})["trip"] | {
        "destination_id": "india-delhi", "destination_name": "Delhi", "places": [], "forecast": dict.fromkeys(START, hot),
        "days": [[stop(f"d{d}-{i}", time, title, suggestion=(time, title) in meals) for i, (time, title) in enumerate(day)]
                 for d, day in enumerate(days, start=1)]}


def check_fix(url: str | None, trip: dict, expected: set[str]) -> dict[str, bool]:
    before = post(url, "rehearsal", {"trip": trip, "company": COMPANY})
    for p in before["problems"]:
        print(f"       day {p['day']}: {p['text']}")
    for v in before["voices"]:
        print(f"       {v['who']}: {v['says']}")
    fix = post(url, "rehearsal/fix", {"trip": trip, "company": COMPANY, "ratings": before["ratings"]})
    for step in fix["steps"]:
        print(f"       + {step}")
    days, after = fix["days"], fix["rehearsal"]
    print(f"       score {before['score']} -> {after['score']}")
    kinds = {p["kind"] for p in before["problems"]}
    chosen = {s["id"] for d in trip["days"] for s in d if not s["is_suggestion"]}
    talked = {v["stop_id"] for v in before["voices"]}
    return {
        f"finds {' and '.join(sorted(expected))}": expected <= kinds,
        "someone says something": bool(talked),
        "every line is short": all(len(v["says"].split()) <= 30 for v in before["voices"]),
        "the fix gains 10 points or more": after["score"] >= before["score"] + 10,
        "the fix keeps every chosen stop": chosen <= {s["id"] for d in days for s in d},
    }


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--url", help="a running TrippyToe. Without it, the code here talks to Gemini directly")
    parser.add_argument("--pause", type=float, default=8, help="seconds between checks, for the free limit")
    args = parser.parse_args()

    runs = {
        "ratings": lambda: check_ratings(args.url),
        "a storm in Goa": lambda: check_fix(args.url, a_request({"messages": ["?"]})["trip"], {"rain"}),
        "a hot day in Delhi": lambda: check_fix(args.url, a_hot_delhi(), {"heat", "exhausted"}),
    }
    passed = total = 0
    for name, run in runs.items():
        if total:
            time.sleep(args.pause)
        started = time.monotonic()
        try:
            checks = run()
        except (httpx.HTTPError, HTTPException) as error:
            checks = {f"got an answer ({error})": False}
        failed = [check for check, ok in checks.items() if not ok]
        passed += len(checks) - len(failed)
        total += len(checks)
        print(f'{"FAIL" if failed else "ok  "} {name} ({time.monotonic() - started:.0f} s)')
        for check in failed:
            print(f"       not true: {check}")
    print(f"\n{passed} of {total} checks passed ({passed / total:.0%})")
    sys.exit(passed < total)


if __name__ == "__main__":
    main()
