"""The destinations TrippyToe knows, exported from the website's own data."""
import json
from pathlib import Path

DESTINATIONS = json.loads((Path(__file__).parent / "catalogue.json").read_text(encoding="utf-8"))
BY_ID = {d["id"]: d for d in DESTINATIONS}
BY_NAME = {d["name"].lower(): d for d in DESTINATIONS}


def _line(d: dict) -> str:
    cost = d["usd_per_person_per_day"]
    places = "; ".join(f'{p["id"]} = {p["name"]} ({p["duration"]})' for p in d["places"])
    return (
        f'{d["id"]} | {d["name"]}, {d["country"]} | best: {d["best_time"]} | '
        f'USD per person per day: budget {cost["budget"]}, midRange {cost["midRange"]}, luxury {cost["luxury"]} | {places}'
    )


AS_TEXT = "\n".join(_line(d) for d in DESTINATIONS)
