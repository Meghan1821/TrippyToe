"""The tools the trip assistant can use. The model asks for one by name; the code here does the work.

Each tool is a Pydantic model (what it takes, sent to Gemini as its instructions) and a method of
TripTools with the same name. The methods work on a copy of the trip, so if anything goes wrong
halfway, the traveller's plan is untouched.
"""
from datetime import timedelta

from google import genai
from google.genai import types
from pydantic import BaseModel, Field, ValidationError

from .catalogue import BY_ID
from .gemini import Busy, NoAnswer
from .library import search
from .schemas import CLOCK, MAX_DAYS, Note, OpenTrip, PlannedStop, Title, schema_for_model

MAX_STOPS = 8  # a day


class ToolError(Exception):
    """The tool can't do that. The model reads the message and can try something else."""


class CheckWeather(BaseModel):
    """Get the forecast for every day of the trip. Always use this before changing a plan because of weather."""


class SearchGuide(BaseModel):
    """Search travel articles about this destination, for ideas such as museums, food or things to do in the rain."""
    question: str = Field(min_length=3, max_length=200, description='What to look for, such as "indoor things to do"')


class MoveStop(BaseModel):
    """Move a stop to another day, another time, or both."""
    stop_id: str
    day: int = Field(description="The day to put it on, counted from 1")
    time: str = Field(pattern=CLOCK, description="24-hour start time, such as 09:30")


class AddStop(BaseModel):
    """Add a new stop."""
    day: int = Field(description="Counted from 1")
    time: str = Field(pattern=CLOCK, description="24-hour start time, such as 09:30")
    title: Title = Field(min_length=1, description='What to do, in a few words, such as "Lunch: fish thali"')
    note: Note = Field(default="", description="A useful tip from the guide or the traveller. Leave it empty if there is none.")
    place_id: str | None = Field(default=None, description="The id, if it is one of the listed places")


class RemoveStop(BaseModel):
    """Take a stop out of the plan for good. Only when the traveller wants it gone: otherwise use move_stop."""
    stop_id: str


class SetNote(BaseModel):
    """Write a note on a stop. It replaces the note that is there."""
    stop_id: str
    note: Note


class SetTripLength(BaseModel):
    """Change how many days the trip has. New days come at the end and are empty, so add stops to them."""
    days: int = Field(ge=1, le=MAX_DAYS)


TOOLS: dict[str, type[BaseModel]] = {
    "check_weather": CheckWeather, "search_guide": SearchGuide, "move_stop": MoveStop, "add_stop": AddStop,
    "remove_stop": RemoveStop, "set_note": SetNote, "set_trip_length": SetTripLength,
}

DECLARATIONS = [
    types.FunctionDeclaration(name=name, description=shape.__doc__, parameters_json_schema=schema_for_model(shape))
    for name, shape in TOOLS.items()
]


class TripTools:
    def __init__(self, trip: OpenTrip, client: genai.Client):
        self.trip = trip
        self.client = client
        self.days = [[stop.model_copy() for stop in day] for day in trip.days]
        self.steps: list[str] = []  # shown to the traveller
        self.added = 0

    def run(self, name: str, args: dict) -> dict:
        """Does what the model asked for. Mistakes go back to the model as an answer, not as a crash."""
        if name not in TOOLS:
            return {"error": f"There is no tool called {name}"}
        try:
            return getattr(self, name)(TOOLS[name].model_validate(args))
        except ValidationError as error:
            return {"error": "; ".join(f'{".".join(map(str, e["loc"]))}: {e["msg"]}' for e in error.errors())}
        except ToolError as error:
            return {"error": str(error)}

    # ── Looking things up ──

    def check_weather(self, _: CheckWeather) -> dict:
        if not self.trip.start_date:
            raise ToolError("The trip has no dates, so there is no forecast. The traveller can pick dates at the top of the page.")
        if self.trip.forecast is None:
            raise ToolError("The forecast couldn't be loaded.")
        self._did("Checked the weather forecast")
        return {self._day_name(i): self._weather(i) for i in range(len(self.days))}

    def search_guide(self, args: SearchGuide) -> dict:
        if self.trip.destination_id not in BY_ID:
            raise ToolError("The travel guide has no articles about this place.")
        try:
            passages = search(self.client, args.question, self.trip.destination_id, limit=4)
        except (Busy, NoAnswer):
            raise ToolError("The travel guide isn't available right now.")
        self._did(f"Searched Wikivoyage for “{args.question}”")
        return {"passages": [f'{p["title"]}, {p["section"]}: {p["text"]}' for p in passages]}

    # ── Changing the plan ──

    def move_stop(self, args: MoveStop) -> dict:
        stop, day = self._find(args.stop_id)
        if day != args.day:
            self._check_room(args.day)
        self.days[day - 1].remove(stop)
        stop.time = args.time
        self._put(args.day, stop)
        self._did(f"Moved {stop.title} to {'' if day == args.day else f'day {args.day}, '}{_clock(args.time)}"
                  + (f" on day {day}" if day == args.day else ""))
        return self._show(day, args.day)

    def add_stop(self, args: AddStop) -> dict:
        self._check_room(args.day)
        title = args.title
        if args.place_id:
            place = next((p for p in self.trip.places if p.id == args.place_id), None)
            if not place:
                raise ToolError(f"{args.place_id} is not a listed place. Leave place_id out for anywhere else.")
            for number, stops in enumerate(self.days, start=1):
                if any(stop.place_id == place.id for stop in stops):
                    raise ToolError(f"{place.name} is already on day {number}. Use move_stop to move it.")
            title = place.name
        self.added += 1
        self._put(args.day, PlannedStop(
            id=f"new{self.added}", time=args.time, title=title, note=args.note, place_id=args.place_id or None))
        self._did(f"Added {title} to day {args.day}, {_clock(args.time)}")
        return self._show(args.day)

    def remove_stop(self, args: RemoveStop) -> dict:
        stop, day = self._find(args.stop_id)
        self.days[day - 1].remove(stop)
        self._did(f"Removed {stop.title} from day {day}")
        return self._show(day)

    def set_note(self, args: SetNote) -> dict:
        stop, day = self._find(args.stop_id)
        stop.note = args.note
        self._did(f"Changed the note on {stop.title}, day {day}")
        return self._show(day)

    def set_trip_length(self, args: SetTripLength) -> dict:
        now = len(self.days)
        if args.days == now:
            raise ToolError(f"The trip already has {now} days.")
        # Nothing the traveller chose may disappear along with its day
        lost = [f"{stop.id} ({stop.title})" for day in self.days[args.days:] for stop in day if not stop.is_suggestion]
        if lost:
            raise ToolError(f"These stops are on the days that would go: {', '.join(lost)}. Move or remove each one first.")
        self.days = self.days[:args.days] + [[] for _ in range(args.days - now)]
        self._did(f"Made the trip {args.days} {'day' if args.days == 1 else 'days'} long")
        return self._show(*range(now + 1, args.days + 1)) or {"ok": f"The trip now has {args.days} days."}

    # ── What the model sees ──

    def plan_as_text(self) -> str:
        return "\n".join(f"{day}:\n" + "\n".join(f"  {line}" for line in lines)
                         for day, lines in self._show(*range(1, len(self.days) + 1)).items())

    def _show(self, *numbers: int) -> dict:
        """Those days as they are now, with a warning where stops are too close together."""
        shown = {}
        for number in dict.fromkeys(numbers):
            stops = self.days[number - 1]
            lines = [f"{s.id} | {s.time} | {s.title}" + (f" | note: {s.note}" if s.note else "") for s in stops]
            for before, after in zip(stops, stops[1:]):
                if _minutes(after.time) - _minutes(before.time) < 60:
                    lines.append(f"WARNING: {before.id} and {after.id} start less than an hour apart")
            shown[self._day_name(number - 1)] = lines or ["(empty)"]
        return shown

    def _day_name(self, i: int) -> str:
        start = self.trip.start_date
        return f"Day {i + 1}" + (f", {start + timedelta(days=i):%A %d %B}" if start else "")

    def _weather(self, i: int) -> str:
        weather = self.trip.forecast.get(self.trip.start_date + timedelta(days=i))
        if not weather:
            return "No forecast for this day yet"
        rain = "" if weather.rain_chance is None else f", {weather.rain_chance}% chance of rain"
        return f"{weather.label}, {weather.min} to {weather.max}°C{rain}"

    # ── Helpers ──

    def _find(self, stop_id: str) -> tuple[PlannedStop, int]:
        for number, stops in enumerate(self.days, start=1):
            for stop in stops:
                if stop.id == stop_id:
                    return stop, number
        raise ToolError(f"There is no stop with the id {stop_id}.")

    def _check_room(self, day: int):
        if not 1 <= day <= len(self.days):
            raise ToolError(f"There is no day {day}. The trip has {len(self.days)} days.")
        if len(self.days[day - 1]) >= MAX_STOPS:
            raise ToolError(f"Day {day} is full.")

    def _put(self, day: int, stop: PlannedStop):
        self.days[day - 1].append(stop)
        self.days[day - 1].sort(key=lambda s: s.time)

    def _did(self, step: str):
        if step not in self.steps:
            self.steps.append(step)


def _minutes(time: str) -> int:
    hours, minutes = time.split(":")
    return int(hours) * 60 + int(minutes)


def _clock(time: str) -> str:
    """"14:05" the way the page writes it: "2:05 pm" """
    hours, minutes = divmod(_minutes(time), 60)
    return f"{hours % 12 or 12}:{minutes:02} {'am' if hours < 12 else 'pm'}"
