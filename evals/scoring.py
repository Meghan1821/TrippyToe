"""Scores one answer. Each check is a plain rule in code, so the same answer always scores the same."""
from backend.catalogue import BY_ID


def score(case: dict, answer: dict) -> dict[str, bool]:
    """{check: passed} for an answer from POST /api/chat."""
    expect, trip = case["expect"], answer["trip"]
    checks = {f"doesn't say {text!r}": text.lower() not in answer["reply"].lower() for text in case.get("never_says", [])}

    if "trip" in expect:  # only ever null: there should be no plan
        return checks | {"has no trip": trip is None}
    if trip is None:
        return checks | {"has a trip": False}

    # Did it understand the request?
    got = trip | {"days": len(trip["days"])}
    checks |= {f"{field} is {wanted}": got[field] == wanted for field, wanted in expect.items()}

    # Is it a good plan?
    stops = [stop for day in trip["days"] for stop in day["stops"]]
    titles = [stop["title"].lower() for stop in stops]
    checks["3 to 5 stops a day"] = all(3 <= len(day["stops"]) <= 5 for day in trip["days"])
    checks["an hour or more between stops"] = all(
        _minutes(later) - _minutes(earlier) >= 60
        for day in trip["days"] for earlier, later in zip(day["stops"], day["stops"][1:]))
    checks["stops are not repeated"] = len(set(titles)) >= 0.8 * len(titles)
    if trip["destination_id"]:
        known = len(BY_ID[trip["destination_id"]]["places"])
        used = {stop["place_id"] for stop in stops if stop["place_id"]}
        checks["uses places from the catalogue"] = len(used) >= min(2, known)
    return checks


def _minutes(stop: dict) -> int:
    hours, minutes = stop["time"].split(":")
    return int(hours) * 60 + int(minutes)
