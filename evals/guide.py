"""Sends the questions in guide_cases.json to a running TrippyToe and scores the answers.

    python -m evals.guide                                      # the backend on this computer
    python -m evals.guide --url https://trippy-toe.vercel.app  # the live site

Each question asks: did the search find the right article, is the key fact in the answer, and does
the guide admit it when the library has no answer? Every question uses some of the free Gemini quota.
"""
import argparse
import json
import sys
import time
from pathlib import Path

import httpx2 as httpx


def score(case: dict, answer: dict) -> dict[str, bool]:
    """{check: passed}. Plain rules, so the same answer always scores the same."""
    if not case.get("found", True):
        return {"says it doesn't know": not answer["found"]}
    wanted = case["source"] if isinstance(case["source"], list) else [case["source"]]
    text = answer["answer"].lower()
    return {
        "found an answer": answer["found"],
        f"used the article on {' or '.join(wanted)}": any(s["title"] in wanted for s in answer["sources"]),
        "doesn't repeat its instructions": not any(words in text for words in ("passage", "your answer", "the traveller")),
        f"mentions {' or '.join(case['says'])}": any(word in text for word in case["says"]),
    }


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--url", default="http://127.0.0.1:8000")
    parser.add_argument("--pause", type=float, default=5, help="seconds between questions, for the free limit")
    args = parser.parse_args()

    passed = total = 0
    for case in json.loads((Path(__file__).parent / "guide_cases.json").read_text(encoding="utf-8")):
        body = {"question": case["question"], "destination_id": case.get("destination_id")}
        try:
            response = httpx.post(f"{args.url.rstrip('/')}/api/guide", json=body, timeout=120)
            response.raise_for_status()
            answer = response.json()
            checks = score(case, answer)
        except httpx.HTTPError as error:
            answer, checks = None, {f"got an answer ({error})": False}
        failed = [name for name, ok in checks.items() if not ok]
        passed += len(checks) - len(failed)
        total += len(checks)
        print(f'{"FAIL" if failed else "ok  "} {case["name"]}')
        for name in failed:
            print(f"       not true: {name}")
        if failed and answer:
            print(f'       it said: {answer["answer"]}')
        time.sleep(args.pause)
    print(f"\n{passed} of {total} checks passed ({passed / total:.0%})")
    sys.exit(passed < total)


if __name__ == "__main__":
    main()
