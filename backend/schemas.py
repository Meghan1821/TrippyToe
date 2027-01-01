"""The shapes of data that go in and out. Pydantic checks every one of them.

`PlannerReply` and `GuideDraft` are also sent to Gemini as a JSON schema, so the model has to
answer in that shape. The descriptions are instructions the model reads.
"""
import re
from datetime import date
from typing import Annotated, Literal

from pydantic import BaseModel, BeforeValidator, Field, model_validator

MAX_DAYS = 14
CITATION = r"\[(\d+(?:\s*,\s*\d+)*)\]"  # [2] or [1, 3]
CLOCK = r"^([01]\d|2[0-3]):[0-5]\d$"  # 09:30


def _tidy(limit: int):
    """Collapse line breaks and cut long text, instead of rejecting a good answer for it."""
    return BeforeValidator(lambda v: " ".join(v.split())[:limit] if isinstance(v, str) else v)


Title = Annotated[str, _tidy(80)]
Note = Annotated[str, _tidy(200)]
ReplyText = Annotated[str, _tidy(800)]


class Stop(BaseModel):
    time: str = Field(pattern=CLOCK, description="24-hour start time, such as 09:30")
    title: Title = Field(min_length=1, description="What to do, in a few words")
    note: Note = Field(default="", description="One short, practical sentence. May be empty.")
    place_id: str | None = Field(
        default=None,
        description="The id of this place under the chosen destination in the catalogue, or null if it is not listed",
    )


class Day(BaseModel):
    stops: list[Stop] = Field(min_length=1, max_length=8)


class Budget(BaseModel):
    amount: float = Field(gt=0)
    currency: Literal["INR", "USD", "EUR", "GBP", "JPY"]
    covers: Literal["whole_group", "one_person"]


class Trip(BaseModel):
    destination_id: str | None = Field(default=None, description="The id from the catalogue, or null if it is not listed")
    destination_name: Title = Field(min_length=1)
    country: Title
    origin_city: Title | None = Field(default=None, description="Where they set off from, only if they said")
    start_date: date | None = Field(default=None, description="Only if they gave a date")
    travellers: int = Field(ge=1, le=12)
    style: Literal["budget", "midRange", "luxury"]
    budget: Budget | None = Field(default=None, description="Only if they gave an amount")
    day_count: int = Field(ge=1, le=MAX_DAYS, description="How many days the trip has")
    days: list[Day] = Field(
        min_length=1, max_length=MAX_DAYS, description="One entry for each day, in order: exactly day_count entries")

    @model_validator(mode="after")
    def has_every_day(self):
        """On long trips the model sometimes promises 14 days and writes out only 4."""
        if len(self.days) != self.day_count:
            raise ValueError("The plan doesn't have as many days as it says")
        return self


class PlannerReply(BaseModel):
    reply: ReplyText = Field(min_length=1, description="What to say to the traveller, in one to three sentences")
    trip: Trip | None = Field(default=None, description="The full, updated trip, or null if there is no plan yet")


class Message(BaseModel):
    role: Literal["user", "assistant"]
    text: str = Field(min_length=1, max_length=1000)


class ChatRequest(BaseModel):
    messages: list[Message] = Field(min_length=1, max_length=20)
    trip: Trip | None = None  # the plan so far, so the traveller can ask for changes
    today: date
    currency: Literal["INR", "USD", "EUR", "GBP", "JPY"] = "INR"


class GuideQuestion(BaseModel):
    question: str = Field(min_length=3, max_length=300)
    destination_id: str | None = None  # only look in this destination's articles


class GuideDraft(BaseModel):
    """What the model sends back: the sources are still just numbers in the text."""
    found: bool = Field(description="Whether the passages answer the question")
    answer: str = Field(min_length=1, max_length=2000, description="The answer, with the numbers of its passages, like [2]")

    @model_validator(mode="after")
    def cites_something(self):
        if self.found and not cited_numbers(self.answer):
            raise ValueError("The answer has no sources")
        return self


class Source(BaseModel):
    number: int
    title: str
    section: str
    url: str


class GuideAnswer(BaseModel):
    found: bool
    answer: str
    sources: list[Source]


def cited_numbers(text: str) -> list[int]:
    """[2, 1] for "Take the train [2], not the bus [1, 2]." """
    groups = re.findall(CITATION, text)
    return list(dict.fromkeys(int(n) for group in groups for n in re.findall(r"\d+", group)))


class PlannedStop(BaseModel):
    """A stop on the trip page. The website keeps its photo, pin and so on, and finds them again by `id`."""
    id: str = Field(min_length=1, max_length=20)
    time: str = Field(pattern=CLOCK)
    title: str = Field(min_length=1, max_length=120)
    note: str = Field(default="", max_length=300)
    place_id: str | None = None
    is_suggestion: bool = False  # a meal or a stroll the app filled in, not something the traveller picked


class Place(BaseModel):
    id: str = Field(max_length=100)
    name: str = Field(max_length=120)
    category: str = Field(default="", max_length=60)
    duration: str = Field(default="", max_length=40)


class Weather(BaseModel):
    label: str = Field(max_length=40)
    max: int
    min: int
    rain_chance: int | None = None


class OpenTrip(BaseModel):
    """The trip someone has open, as the page shows it."""
    destination_id: str | None = None
    destination_name: str = Field(min_length=1, max_length=120)
    country: str = Field(default="", max_length=80)
    start_date: date | None = None
    travellers: int = Field(default=2, ge=1, le=12)
    style: Literal["budget", "midRange", "luxury"] = "midRange"
    days: list[Annotated[list[PlannedStop], Field(max_length=40)]] = Field(min_length=1, max_length=MAX_DAYS)
    places: list[Place] = Field(default=[], max_length=20)
    forecast: dict[date, Weather] | None = Field(default=None, max_length=20)  # None: it didn't load


class AssistantRequest(BaseModel):
    messages: list[Message] = Field(min_length=1, max_length=20)
    trip: OpenTrip
    today: date


class AssistantReply(BaseModel):
    reply: str
    steps: list[str]  # what the assistant did, written by our code and not by the model
    days: list[list[PlannedStop]] | None = None  # the changed plan, or None if nothing changed


# Limits on sizes and patterns make a schema too complex for Gemini, which then refuses it
_LIMITS = {"pattern", "minLength", "maxLength", "minItems", "maxItems", "minimum", "maximum", "exclusiveMinimum"}


def schema_for_model(shape: type[BaseModel]) -> dict:
    """`shape` as JSON schema, without the limits. Pydantic still checks those afterwards."""
    def strip(node):
        if isinstance(node, dict):
            return {key: strip(value) for key, value in node.items() if key not in _LIMITS}
        return [strip(item) for item in node] if isinstance(node, list) else node

    return strip(shape.model_json_schema())
