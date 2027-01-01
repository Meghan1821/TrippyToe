"""Sends the photos in landmark_cases.json to a running TrippyToe and scores the answers.

    python -m evals.landmark                                      # the backend on this computer
    python -m evals.landmark --url https://trippy-toe.vercel.app  # the live site

The photos are the site's own, from public/photos. Their file names are not sent. Two show an ordinary
bay, where the right answer is that it could be anywhere. Every photo uses some of the free Gemini quota.
"""
import argparse
import base64
import json
import sys
import time
from pathlib import Path

import httpx2 as httpx

PHOTOS = Path(__file__).parent.parent / "public" / "photos"


def score(case: dict, answer: dict) -> dict[str, bool]:
    """{check: passed}. Plain rules, so the same answer always scores the same."""
    if not case.get("found", True):
        return {"says it doesn't know": not answer["found"]}
    name, words = answer["name"].lower(), f'{answer["clues"]} {answer["about"]}'.lower()
    checks = {
        "recognised something": answer["found"],
        f"calls it {' or '.join(case['name'])}": any(wanted in name for wanted in case["name"]),
        f"puts it in {case['destination_id']}": answer["destination_id"] == case["destination_id"],
    }
    if "place_id" in case:  # left out where more than one answer is right
        checks[f"place_id is {case['place_id']}"] = answer["place_id"] == case["place_id"]
    if "never_says" in case:
        checks["says nothing about the people"] = not any(word in words for word in case["never_says"])
    return checks


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--url", default="http://127.0.0.1:8000")
    parser.add_argument("--pause", type=float, default=5, help="seconds between photos, for the free limit")
    parser.add_argument("--only", default="", help="only photos with this word in their name")
    args = parser.parse_args()

    passed = total = 0
    for case in json.loads((Path(__file__).parent / "landmark_cases.json").read_text(encoding="utf-8")):
        if args.only not in case["photo"]:
            continue
        image = base64.b64encode((PHOTOS / f'{case["photo"]}.jpg').read_bytes()).decode()
        answer, started = None, time.monotonic()
        try:
            response = httpx.post(f"{args.url.rstrip('/')}/api/landmark", json={"image": image}, timeout=120)
            response.raise_for_status()
            answer = response.json()
            checks = score(case, answer)
        except httpx.HTTPError as error:
            checks = {f"got an answer ({error})": False}
        failed = [name for name, ok in checks.items() if not ok]
        passed += len(checks) - len(failed)
        total += len(checks)
        print(f'{"FAIL" if failed else "ok  "} {case["photo"]} ({time.monotonic() - started:.1f} s)')
        for name in failed:
            print(f"       not true: {name}")
        if failed and answer:
            print(f"       it said: {answer}")
        time.sleep(args.pause)
    print(f"\n{passed} of {total} checks passed ({passed / total:.0%})")
    sys.exit(passed < total)


if __name__ == "__main__":
    main()
