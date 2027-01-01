"""Sends the cases in cases.json to a running TrippyToe and scores the answers.

    python -m evals.run                                      # the backend on this computer
    python -m evals.run --url https://trippy-toe.vercel.app  # the live site
    python -m evals.run --answers answers.json               # answers collected earlier

The last one is for preview links, which need a Vercel sign-in. The file lists the last answer
of each case, in order, as the API returned it.

Every message uses some of the free Gemini quota.
"""
import argparse
import json
import sys
import time
from datetime import date
from pathlib import Path

import httpx2 as httpx

from .scoring import score


def converse(url: str, messages: list[str], pause: float) -> dict:
    """Has the conversation the way the website does, and returns the last answer."""
    chat, trip, answer = [], None, None
    for text in messages:
        chat.append({"role": "user", "text": text})
        body = {"messages": chat, "trip": trip, "today": date.today().isoformat()}
        response = httpx.post(f"{url}/api/chat", json=body, timeout=120)
        response.raise_for_status()
        answer = response.json()
        chat.append({"role": "assistant", "text": answer["reply"]})
        trip = answer["trip"] or trip
        time.sleep(pause)
    return answer


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--url", default="http://127.0.0.1:8000")
    parser.add_argument("--pause", type=float, default=5, help="seconds between messages, for the free limit")
    parser.add_argument("--answers", type=Path, help="score the answers in this file instead of asking for new ones")
    args = parser.parse_args()
    cases = json.loads((Path(__file__).parent / "cases.json").read_text(encoding="utf-8"))
    saved = json.loads(args.answers.read_text(encoding="utf-8")) if args.answers else None

    passed = total = 0
    for i, case in enumerate(cases):
        started = time.monotonic()
        try:
            answer = saved[i] if saved else converse(args.url.rstrip("/"), case["messages"], args.pause)
            checks = score(case, answer)
        except httpx.HTTPError as error:
            checks = {f"got an answer ({error})": False}
        failed = [name for name, ok in checks.items() if not ok]
        passed += len(checks) - len(failed)
        total += len(checks)
        print(f'{"FAIL" if failed else "ok  "} {case["name"]} ({time.monotonic() - started:.0f}s)')
        for name in failed:
            print(f"       not true: {name}")
    print(f"\n{passed} of {total} checks passed ({passed / total:.0%})")
    sys.exit(passed < total)


if __name__ == "__main__":
    main()
