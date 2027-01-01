"""Has the trip assistant change a 3-day Goa trip in different ways, and scores the plans it ends up with.

    python -m evals.assistant                                      # the code on this computer
    python -m evals.assistant --url https://trippy-toe.vercel.app  # the live site
    python -m evals.assistant --only rain                          # cases with this word in their name

The forecast is made up (day 2 is wet), so the right answer is always the same. A request takes two
to six answers from Gemini, and the free tier allows 15 a minute, so there is a pause between them.
"""
import argparse
import json
import sys
import time
from pathlib import Path

import httpx2 as httpx
from fastapi import HTTPException

START = ["2027-01-08", "2027-01-09", "2027-01-10"]  # Friday to Sunday
DRY = {"label": "Clear sky", "max": 31, "min": 21, "rain_chance": 2}
WET = {"label": "Thunderstorm", "max": 27, "min": 23, "rain_chance": 95}
PLACES = [
    {"id": "calangute-beach", "name": "Calangute Beach", "category": "Beach", "duration": "3 Hours"},
    {"id": "bom-jesus-basilica", "name": "Basilica of Bom Jesus", "category": "Heritage", "duration": "1.5 Hours"},
    {"id": "dudhsagar-waterfalls", "name": "Dudhsagar Falls", "category": "Nature", "duration": "4 Hours"},
]


def stop(id, time, title, place_id=None, suggestion=False):
    return {"id": id, "time": time, "title": title, "place_id": place_id, "is_suggestion": suggestion}


DAYS = [
    [stop("s1", "09:00", "Breakfast", suggestion=True), stop("s2", "11:00", "Basilica of Bom Jesus", "bom-jesus-basilica"),
     stop("s3", "13:30", "Lunch", suggestion=True), stop("s4", "19:30", "Dinner", suggestion=True)],
    [stop("s5", "08:30", "Breakfast", suggestion=True), stop("s6", "09:30", "Calangute Beach", "calangute-beach"),
     stop("s7", "13:00", "Lunch", suggestion=True), stop("s8", "14:30", "Parasailing"), stop("s9", "16:00", "Anjuna flea market"),
     stop("s10", "17:30", "Sunset boat cruise"), stop("s11", "19:30", "Dinner", suggestion=True)],
    [stop("s12", "09:00", "Breakfast", suggestion=True), stop("s13", "13:00", "Lunch", suggestion=True),
     stop("s14", "19:30", "Dinner", suggestion=True)],
]


def a_request(case: dict) -> dict:
    dated = case.get("dates", True)
    forecast = dict(zip(START, [DRY, DRY if case.get("dry") else WET, DRY]))
    roles = ["user", "assistant"]
    return {
        "messages": [{"role": roles[i % 2], "text": text} for i, text in enumerate(case["messages"])],
        "trip": {"destination_id": "goa", "destination_name": "Goa", "country": "India", "travellers": 2, "style": "midRange",
                 "start_date": START[0] if dated else None, "forecast": forecast if dated else None,
                 "days": DAYS, "places": PLACES},
        "today": "2027-01-04",
    }


def score(case: dict, answer: dict) -> dict[str, bool]:
    """{check: passed}. Plain rules about the plan, so the same answer always scores the same."""
    expect, days = case["expect"], answer["days"] or DAYS
    day_of = {s["id"]: number for number, stops in enumerate(days, start=1) for s in stops}
    before = {s["id"]: (number, s) for number, stops in enumerate(DAYS, start=1) for s in stops}
    after = {s["id"]: s for stops in days for s in stops}
    steps = " ".join(answer["steps"]).lower()

    checks = {"has a reply without ids": bool(answer["reply"]) and not any(f"({id}" in answer["reply"] for id in before)}
    if "changes" in expect:
        checks[f"{'changes' if expect['changes'] else 'leaves'} the plan"] = bool(answer["days"]) == expect["changes"]
    for text in expect.get("steps", []):
        checks[f"step: {text}"] = text in steps
    for id, wanted in expect.get("day_of", {}).items():
        checks[f"{before[id][1]['title']} is on day {wanted}"] = day_of.get(id) in (wanted if isinstance(wanted, list) else [wanted])
    for id, wanted in expect.get("time_of", {}).items():
        checks[f"{before[id][1]['title']} is at {wanted}"] = id in after and after[id]["time"] == wanted
    for id in expect.get("keeps", []):
        checks[f"{before[id][1]['title']} ({id}) is still there"] = id in after
    for number in expect.get("untouched", []):
        checks[f"day {number} is as it was"] = [s["id"] for s in days[number - 1]] == [s["id"] for s in DAYS[number - 1]]
    for number, most in expect.get("at_most", {}).items():
        checks[f"day {number} has {most} stops or fewer"] = len(days[int(number) - 1]) <= most
    if "days" in expect:
        checks[f"has {expect['days']} days"] = len(days) == expect["days"]
    if "says" in expect:
        checks[f"says {' or '.join(expect['says'])}"] = any(word in answer["reply"].lower() for word in expect["says"])
    for word in expect.get("never_says", []):
        checks[f"doesn't say {word!r}"] = word not in answer["reply"].lower()
    if answer["days"]:
        checks["an hour or more between stops"] = all(
            _minutes(b) - _minutes(a) >= 60 for stops in days for a, b in zip(stops, stops[1:]))
        checks["no empty days"] = all(days)
    return checks


def _minutes(stop: dict) -> int:
    hours, minutes = stop["time"].split(":")
    return int(hours) * 60 + int(minutes)


def ask(url: str | None, body: dict) -> dict:
    if url:
        response = httpx.post(f"{url.rstrip('/')}/api/assistant", json=body, timeout=120)
        response.raise_for_status()
        return response.json()
    from backend.main import assistant, gemini_client
    from backend.schemas import AssistantRequest
    return assistant(AssistantRequest.model_validate(body), gemini_client()).model_dump()


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--url", help="a running TrippyToe. Without it, the code here talks to Gemini directly")
    parser.add_argument("--pause", type=float, default=15, help="seconds between requests, for the free limit")
    parser.add_argument("--only", default="", help="only cases with this in their name")
    args = parser.parse_args()
    cases = json.loads((Path(__file__).parent / "assistant_cases.json").read_text(encoding="utf-8"))
    cases = [case for case in cases if args.only.lower() in case["name"].lower()]

    passed = total = 0
    for i, case in enumerate(cases):
        if i:
            time.sleep(args.pause)
        started, answer = time.monotonic(), None
        try:
            answer = ask(args.url, a_request(case))
            checks = score(case, answer)
        except (httpx.HTTPError, HTTPException) as error:
            checks = {f"got an answer ({error})": False}
        failed = [name for name, ok in checks.items() if not ok]
        passed += len(checks) - len(failed)
        total += len(checks)
        print(f'{"FAIL" if failed else "ok  "} {case["name"]} ({time.monotonic() - started:.0f}s)', flush=True)
        for name in failed:
            print(f"       not true: {name}")
        if failed and answer:
            print(f'       it did: {"; ".join(answer["steps"]) or "nothing"}\n       it said: {answer["reply"]}')
    print(f"\n{passed} of {total} checks passed ({passed / max(total, 1):.0%})")
    sys.exit(passed < total)


if __name__ == "__main__":
    main()
