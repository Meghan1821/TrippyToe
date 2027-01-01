"""Fixes a plan that went wrong in its rehearsal, by trying changes and rehearsing each one.

The trip assistant did this at first: an AI agent that was told the problems. It fixed some plans and made
others worse, because it couldn't foresee what its changes would do. Our code can: playing a day takes
a fraction of a millisecond. So this tries every small change, keeps the best one, and repeats. That is
known as hill climbing. The result is never worse than the plan it started with.
"""
import time

from google import genai

from .rehearsal import COSTS, as_time, clock, minutes_of, perform, play_day, rate
from .schemas import FixReply, PlannedStop, RehearsalRequest, StopRating
from .trip_tools import MAX_STOPS

MAX_CHANGES = 12
MAX_SECONDS = 8
WORTH_IT = 2  # points a change has to gain, so nothing is moved without a reason
GAP = 60  # minutes between the starts of two stops, as in the rest of the app
HOURS = {"any": (7 * 60 + 30, 17 * 60), "morning": (6 * 60, 9 * 60), "evening": (17 * 60, 20 * 60)}  # when a visit may start
MEAL_SLACK = 60  # how far a meal may move
CAFE = "Café break"
CAFE_RATING = StopRating(is_break=True, outdoors=False, effort=1, suits_children=True, minutes=45)

Days = list[list[PlannedStop]]


def improve(request: RehearsalRequest, ratings: dict[str, StopRating]) -> Days:
    """The best plan it can find with every stop the traveller chose still in it."""
    days = [list(day) for day in request.trip.days]
    original = {stop.id: minutes_of(stop.time) for day in days for stop in day}
    lost = [_points_lost(request, i, day, ratings) for i, day in enumerate(days)]
    deadline = time.monotonic() + MAX_SECONDS

    for _ in range(MAX_CHANGES):
        best_gain, best = WORTH_IT, None
        for change in _changes(days, lost, original, ratings):  # {day index: its new stops}
            gain = sum(lost[i] - _points_lost(request, i, stops, ratings) for i, stops in change.items())
            if gain > best_gain:
                best_gain, best = gain, change
            if time.monotonic() > deadline:
                break
        if not best:
            break
        for i, stops in best.items():
            days[i], lost[i] = stops, _points_lost(request, i, stops, ratings)
    return days


def _points_lost(request: RehearsalRequest, i: int, stops: list[PlannedStop], ratings: dict[str, StopRating]) -> float:
    moments, problems = play_day(request, i + 1, ratings, stops)
    # Tiredness counts a little even before it is a problem, so it prefers days that are easy on everyone
    tired = sum(100 - level for m in moments[-1:] for level in m.energy.values()) / len(request.company)
    return sum(COSTS[p.kind] for p in problems) + tired / 50


def _changes(days: Days, lost: list[float], original: dict[str, int], ratings: dict[str, StopRating]):
    """Every small change to a day that has problems."""
    for i, day in enumerate(days):
        if lost[i] < WORTH_IT:
            continue
        for stop in day:
            rest = [s for s in day if s is not stop]
            rating = ratings[stop.title]
            if rating.is_break:
                if stop.id in original:
                    around = original[stop.id]
                    for start in range(around - MEAL_SLACK, around + MEAL_SLACK + 1, 30):
                        yield from _put(stop, start, i, rest)
                continue
            if stop.is_suggestion:  # a stroll or a bonus visit the app filled in
                if len(rest) > 1:
                    yield {i: rest}
                continue
            first, last = HOURS[rating.when]
            if rating.when == "any":
                first = max(first, rating.opens * 60)
            for start in range(first, last + 1, 30):
                if start > _breakfast(rest, ratings):
                    yield from _put(stop, start, i, rest)
                for other, stops in enumerate(days):
                    if other != i and start > _breakfast(stops, ratings):
                        for change in _put(stop, start, other, stops):
                            yield change | {i: rest}
                        # Or it takes the place of something the app filled in
                        for theirs in stops:
                            if theirs.is_suggestion and not ratings[theirs.title].is_break:
                                for change in _put(stop, start, other, [s for s in stops if s is not theirs]):
                                    yield change | {i: rest}
        if not any(s.title == CAFE for s in day):
            cafe = PlannedStop(id=f"cafe{i + 1}", time="12:00", title=CAFE)
            breaks = [minutes_of(s.time) for s in day if ratings[s.title].is_break]
            for start in range(10 * 60, 18 * 60 + 1, 30):
                if all(abs(start - b) >= 2 * 60 for b in breaks):
                    yield from _put(cafe, start, i, day)


def _breakfast(stops: list[PlannedStop], ratings: dict[str, StopRating]) -> int:
    """When it starts, or 0. Visits go after it."""
    return min((minutes_of(s.time) for s in stops if ratings[s.title].is_break and s.time < "10:30"), default=0)


def _put(stop: PlannedStop, start: int, i: int, others: list[PlannedStop]):
    """That day with the stop in it, if there is room."""
    if start < 0 or start >= 24 * 60 or len(others) >= MAX_STOPS:
        return
    if any(abs(minutes_of(s.time) - start) < GAP for s in others):
        return
    yield {i: sorted([*others, stop.model_copy(update={"time": as_time(start)})], key=lambda s: s.time)}


def describe(before: Days, after: Days) -> list[str]:
    """What changed, in words."""
    old = {stop.id: (day, stop) for day, stops in enumerate(before, start=1) for stop in stops}
    new = {stop.id: (day, stop) for day, stops in enumerate(after, start=1) for stop in stops}
    steps = []
    for id, (day, stop) in new.items():
        at = clock(minutes_of(stop.time))
        if id not in old:
            steps.append(f"Added a café break on day {day}, {at}")
        elif old[id][0] != day:
            steps.append(f"Moved {stop.title} from day {old[id][0]} to day {day}, {at}")
        elif old[id][1].time != stop.time:
            steps.append(f"Moved {stop.title} on day {day} to {at}")
    kept = {stop.title for _, stop in new.values()}
    for id, (day, stop) in old.items():
        if id not in new and stop.title in kept:
            steps.append(f"Took out the extra visit to {stop.title} on day {day}")
        elif id not in new:
            steps.append(f"Took out {stop.title} on day {day}, which was only a suggestion")
    return steps


def repair(request: RehearsalRequest, client: genai.Client) -> FixReply:
    stops = [stop for day in request.trip.days for stop in day]
    ratings = rate(stops, request.trip, request.ratings, client) | {CAFE: CAFE_RATING}
    days = improve(request, ratings)
    steps = describe(request.trip.days, days)
    better = request.model_copy(update={"trip": request.trip.model_copy(update={"days": days})})
    return FixReply(days=days, steps=steps, rehearsal=perform(better, ratings, client))
