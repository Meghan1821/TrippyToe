/**
 * An edited day-by-day plan. Until someone edits, the itinerary comes straight from
 * aiPlanner. The first edit takes a copy of it, which lives in the trip's link as `plan`, so
 * refreshing, sharing and saved trips all keep the changes.
 *
 * In memory a plan is a list of days, each a list of stops in time order:
 *   { kind, time, body, note, isBonus }
 * kind is a key of KINDS, time is minutes after midnight, and body is the place's id, or the
 * title of a stop someone added themselves.
 *
 * In the link, days are joined with ".", stops with "_", and a stop reads
 *   <kind letter><time in base 36, 3 digits><body>*<note>
 */
import { suggestion } from './aiPlanner';
import { toClock, toMinutes } from './clock';
import { addDays } from './dates';
import { startTime, visitLength } from './pacing';

const KINDS = { breakfast: 'b', lunch: 'l', dinner: 'd', wander: 'w', market: 'm', place: 'p', bonus: 'q', custom: 'c' };
const KIND_OF = Object.fromEntries(Object.entries(KINDS).map(([kind, letter]) => [letter, kind]));

export const MAX_TITLE = 80;
export const MAX_NOTE = 300;
const LAST_MINUTE = 24 * 60 - 1;

/* ── Reading and writing the link ── */

const ESCAPES = { '-': '--', '.': '-d', '_': '-u', '*': '-s' };
const UNESCAPES = Object.fromEntries(Object.entries(ESCAPES).map(([char, code]) => [code, char]));
const escapeText = (text) => text.replace(/[-._*]/g, char => ESCAPES[char]);
const unescapeText = (text) => text.replace(/-[-dus]/g, code => UNESCAPES[code]);

function writeStop({ kind, time, body, note, isBonus }) {
  const letter = isBonus ? KINDS.bonus : KINDS[kind];
  const text = kind === 'custom' ? escapeText(body) : body;
  return letter + time.toString(36).padStart(3, '0') + text + (note ? `*${escapeText(note)}` : '');
}

export const writePlan = (plan) => plan.map(day => day.map(writeStop).join('_')).join('.');

/** Links can be cut short or edited by hand, so anything that makes no sense is left out */
function readStop(text, destination) {
  const [head, note = ''] = text.split('*');
  const kind = KIND_OF[head[0]];
  if (!kind || !/^[0-9a-z]{3}$/.test(head.slice(1, 4))) return null;

  const isBonus = kind === 'bonus';
  const isPlace = isBonus || kind === 'place';
  let body = head.slice(4);
  if (isPlace && !destination.places.some(p => p.id === body)) return null;
  if (kind === 'custom') body = unescapeText(body).trim().slice(0, MAX_TITLE);
  if (kind === 'custom' && !body) return null;

  return {
    kind: isPlace ? 'place' : kind,
    time: Math.min(parseInt(head.slice(1, 4), 36), LAST_MINUTE),
    body: isPlace || kind === 'custom' ? body : '',
    note: unescapeText(note).slice(0, MAX_NOTE),
    isBonus,
  };
}

const inTimeOrder = (stops) => [...stops].sort((a, b) => a.time - b.time);

export function readPlan(text, destination, days) {
  const plan = text.split('.').map(day =>
    inTimeOrder(day.split('_').filter(Boolean).map(stop => readStop(stop, destination)).filter(Boolean)));
  return fitDays(plan, days);
}

/* ── Between plans and what the page shows ── */

export const planFromItinerary = (itinerary) => itinerary.days.map(day => day.activities.map(a => ({
  kind: a.kind,
  time: toMinutes(a.time),
  body: a.placeId || (a.kind === 'custom' ? a.title : ''),
  note: a.note || '',
  isBonus: Boolean(a.isBonus),
})));

/** The same shape as generateAIItinerary's days */
export function daysFromPlan(plan, { destination, startDate, budgetTier }) {
  return plan.map((stops, i) => ({
    dayNumber: i + 1,
    date: startDate ? addDays(startDate, i) : null,
    activities: stops.map(({ kind, time, body, note, isBonus }) => {
      const shared = { kind, time: toClock(time), note };
      if (kind === 'custom') return { ...shared, title: body, description: '' };
      if (kind !== 'place') return { ...suggestion(kind, budgetTier), ...shared };
      const place = destination.places.find(p => p.id === body);
      return { ...shared, title: place.name, description: place.description, placeId: place.id, isBonus };
    }),
  }));
}

/* ── Changes. Each returns a new plan ── */

const editDay = (plan, day, change) => plan.map((stops, i) => (i === day ? change(stops) : stops));

/** A time that keeps a stop between its new neighbours, leaving everyone else's alone */
function timeBetween(before, after, current) {
  const from = before?.time ?? -1;
  const to = after?.time ?? LAST_MINUTE + 1;
  if (current > from && current < to) return current;
  if (!before) return Math.max(to - 60, 0);
  if (!after) return Math.min(from + 60, LAST_MINUTE);
  const middle = (from + to) / 2;
  const rounded = Math.round(middle / 15) * 15;
  return rounded > from && rounded < to ? rounded : Math.floor(middle);
}

/** `to.index` counts the stops of that day once the moved one has been lifted out */
export function moveStop(plan, from, to) {
  const stop = plan[from.day][from.index];
  const lifted = editDay(plan, from.day, stops => stops.filter((_, i) => i !== from.index));
  return editDay(lifted, to.day, (stops) => {
    const time = timeBetween(stops[to.index - 1], stops[to.index], stop.time);
    return [...stops.slice(0, to.index), { ...stop, time, isBonus: false }, ...stops.slice(to.index)];
  });
}

export const addStop = (plan, day, stop) =>
  editDay(plan, day, stops => inTimeOrder([...stops, { note: '', isBonus: false, ...stop }]));

export const removeStop = (plan, { day, index }) =>
  editDay(plan, day, stops => stops.filter((_, i) => i !== index));

export const updateStop = (plan, from, day, changes) =>
  addStop(removeStop(plan, from), day, { ...plan[from.day][from.index], ...changes, isBonus: false });

/** Halfway through the day's longest gap between 9 am and 8 pm */
export function freeTime(stops) {
  const times = [540, ...stops.map(s => s.time).filter(t => t > 540 && t < 1200), 1200];
  let best = 0;
  for (let i = 1; i < times.length - 1; i++) {
    if (times[i + 1] - times[i] > times[best + 1] - times[best]) best = i;
  }
  return Math.round((times[best] + times[best + 1]) / 30) * 15;
}

export const placesIn = (plan) =>
  [...new Set(plan.flat().filter(s => s.kind === 'place').map(s => s.body))];

export const dropPlace = (plan, placeId) =>
  plan.map(stops => stops.filter(s => s.kind !== 'place' || s.body !== placeId));

const OWN_STOP = 120; // minutes to allow for a stop of their own

/**
 * Goes on the emptiest day, or the emptiest run of days for a place that takes several.
 * Returns [plan, first day number, last day number].
 */
export function addPlace(plan, placeId, destination) {
  const placeOf = (id) => destination.places.find(p => p.id === id);
  const place = placeOf(placeId);
  const busy = plan.map(stops => stops.reduce((sum, { kind, body, isBonus }) => {
    if (kind === 'custom') return sum + OWN_STOP;
    return kind === 'place' && !isBonus ? sum + visitLength(placeOf(body)).minutes : sum;
  }, 0));
  const length = Math.min(visitLength(place).days, plan.length);
  const runs = busy.slice(length - 1).map((_, i) => busy.slice(i, i + length).reduce((a, b) => a + b));
  const first = runs.indexOf(Math.min(...runs));

  const next = plan.map((stops, i) => (i < first || i >= first + length ? stops : inTimeOrder([
    ...stops,
    { kind: 'place', time: startTime(place) ?? freeTime(stops), body: placeId, note: '', isBonus: false },
  ])));
  return [next, first + 1, first + length];
}

const OPEN_DAY = [['breakfast', 510], ['wander', 600], ['lunch', 780], ['market', 930], ['dinner', 1170]]
  .map(([kind, time]) => ({ kind, time, body: '', note: '', isBonus: false }));

/** Extra days start with suggestions. When days go, what was planned on them joins the last day */
export function fitDays(plan, days) {
  if (plan.length <= days) return [...plan, ...Array(days - plan.length).fill(OPEN_DAY)];
  const kept = plan.slice(0, days);
  return editDay(kept, days - 1, stops => inTimeOrder([...stops, ...strandedStops(plan, days)]));
}

/** Stops on days past the end of the trip that would be missed: not meals or repeat visits */
export function strandedStops(plan, days) {
  const seen = new Set(placesIn(plan.slice(0, days)));
  return plan.slice(days).flat().filter((s) => {
    if (s.kind !== 'place') return s.kind === 'custom' || Boolean(s.note);
    if (seen.has(s.body)) return Boolean(s.note);
    seen.add(s.body);
    return true;
  });
}
