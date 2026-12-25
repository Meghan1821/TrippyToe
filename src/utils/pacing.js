/**
 * How much fits in a day. Shares places out over a trip by how long each one takes, going by
 * the duration it is listed with ("2 Hours", "Half Day", "3 Days").
 */
const HOUR = 60;
const FULL_DAY = 8 * HOUR;
const TRAVEL = 30; // between one stop and the next

const LUNCH = 13 * HOUR;
const EARLY_LUNCH = 12 * HOUR;
const LATEST_LUNCH = 14 * HOUR;
const AFTER_LUNCH = HOUR + TRAVEL; // from sitting down to the next stop
const LONG_VISIT = 5 * HOUR; // too long for one side of lunch, so lunch falls in the middle
const DAY_STARTS = 9 * HOUR + 30;
const DAY_ENDS = 19 * HOUR;

/** When places that belong to one end of the day start, outside the hours the rest share */
const SPECIAL_TIMES = { morning: 6 * HOUR, evening: 21 * HOUR };

/**
 * { minutes, days, when }: time it takes on each of its days, how many days in a row, and
 * 'day', 'morning' or 'evening'. A range such as "2-3 Hours" allows for the longer visit,
 * but "3-8 Days" asks for no more than the shortest stay.
 */
export function visitLength({ duration = '' }) {
  const text = duration.toLowerCase();
  const numbers = (text.match(/\d+(\.\d+)?/g) || []).map(Number);
  const whole = (days) => ({ minutes: FULL_DAY, days, when: 'day' });

  if (text === 'evening' || text === 'morning') return { minutes: 2 * HOUR, days: 1, when: text };
  if (/days|nights/.test(text)) return whole(numbers.length ? Math.ceil(Math.min(...numbers)) : 2);
  if (text === 'full day' || text === 'overnight') return whole(1);
  if (text === 'half day') return { minutes: 4 * HOUR, days: 1, when: 'day' };
  if (!numbers.length) return { minutes: 2 * HOUR, days: 1, when: 'day' };
  const longest = Math.max(...numbers);
  return { minutes: Math.min(text.includes('min') ? longest : longest * HOUR, FULL_DAY), days: 1, when: 'day' };
}

/** When a place has to start, or null if it can go anywhere there is room */
export function startTime(place) {
  const { minutes, when } = visitLength(place);
  if (when !== 'day') return SPECIAL_TIMES[when];
  return minutes >= LONG_VISIT ? DAY_STARTS : null;
}

/* ── One day ── */

const roundTime = (minutes) => Math.round(minutes / 15) * 15;

/** Start times for daytime stops in this order, or null when they run past the end of the day */
function timesInOrder(places, earliestLunch, scale) {
  const lengths = places.map(p => visitLength(p).minutes * scale);
  const travel = TRAVEL * scale;
  const relaxed = places.length <= 2 && !(lengths[0] > 3 * HOUR);
  let clock = relaxed ? 10 * HOUR : DAY_STARTS;
  let end = clock;
  let lunch = null;
  let lastBeforeLunch = true;

  const stops = places.map((place, i) => {
    const length = lengths[i];
    const isLong = length >= LONG_VISIT;
    const lunchFirst = isLong
      ? clock >= EARLY_LUNCH
      // Two stops go either side of lunch
      : clock + length > LATEST_LUNCH || (places.length === 2 && i === 1);
    if (lunch === null && lunchFirst && i > 0) {
      lunch = Math.max(end, earliestLunch);
      clock = lunch + AFTER_LUNCH;
    }
    const time = roundTime(clock);
    end = clock + length;
    if (lunch === null && isLong) {
      lunch = LUNCH;
      end += HOUR;
      lastBeforeLunch = false;
    } else if (lunch !== null) {
      lastBeforeLunch = false;
    }
    clock = end + travel;
    return { place, time };
  });

  if (end > DAY_ENDS) return null;
  if (lunch === null) lunch = Math.max(end, LUNCH);
  return {
    stops,
    lunch: roundTime(lunch),
    // Nothing planned after lunch: when something could be
    free: lastBeforeLunch ? roundTime(Math.max(lunch + AFTER_LUNCH, 15 * HOUR)) : null,
  };
}

const ordersOf = (list) => (list.length < 2
  ? [list]
  : list.flatMap((item, i) => ordersOf(list.filter((_, j) => j !== i)).map(rest => [item, ...rest])));

/** Keeps the order given if that works, otherwise finds one that does */
function daytimeTimes(places, scale) {
  for (const order of ordersOf(places)) {
    const times = timesInOrder(order, LUNCH, scale) || timesInOrder(order, EARLY_LUNCH, scale);
    if (times) return times;
  }
  return null;
}

const during = (places, when) => places.filter(p => visitLength(p).when === when);

/** Whether a day has room for all of these at their listed length */
export const fitsInDay = (places) =>
  during(places, 'morning').length <= 1
  && during(places, 'evening').length <= 1
  && daytimeTimes(during(places, 'day'), 1) !== null;

/** { stops: [{ place, time }], lunch, free }. Visits get shorter when there isn't room for them */
export function timeDay(places) {
  const daytime = during(places, 'day');
  let scale = 1;
  let times = daytimeTimes(daytime, scale);
  while (!times) {
    scale *= 0.9;
    times = timesInOrder(daytime, LUNCH, scale);
  }
  const special = (when) => during(places, when).map((place, i) => ({ place, time: SPECIAL_TIMES[when] + i * 75 }));
  return { ...times, stops: [...special('morning'), ...times.stops, ...special('evening')] };
}

export const minutesIn = (places) => places.reduce((sum, p) => sum + visitLength(p).minutes, 0);

/* ── The whole trip ── */

/** Every way to share places out into groups. Destinations list 5 places at most: 52 ways */
function groupingsOf(places) {
  return places.reduce((all, place) => all.flatMap(groups => [
    ...groups.map((group, i) => groups.map((g, j) => (i === j ? [...group, place] : g))),
    [...groups, [place]],
  ]), [[]]);
}

const daysFor = (group) => Math.max(...group.map(p => visitLength(p).days));
const total = (numbers) => numbers.reduce((sum, n) => sum + n, 0);

/** Takes days off the longest stays until the trip is short enough */
function shorten(spans, days) {
  const result = [...spans];
  while (total(result) > days) {
    const longest = Math.max(...result);
    if (longest === 1) return null;
    result[result.lastIndexOf(longest)] -= 1;
  }
  return result;
}

/**
 * Shares places out over the trip: { days: a list of places for each day, needed }.
 * `needed` is the fewest days that give every place its listed time. A shorter trip still
 * visits them all, cutting as little as it can. A longer one spreads them out evenly.
 */
export function arrangeTrip(places, days) {
  const fits = new Map(); // the same groups come up in many groupings
  const groupFits = (group) => {
    const key = group.map(p => p.id).join();
    if (!fits.has(key)) fits.set(key, fitsInDay(group));
    return fits.get(key);
  };

  let needed = Infinity;
  let best = null;
  for (const groups of groupingsOf(places)) {
    const wanted = groups.map(daysFor);
    const full = groups.filter(g => !groupFits(g));
    if (!full.length) needed = Math.min(needed, total(wanted));

    const spans = shorten(wanted, days);
    if (!spans) continue;
    const cut = (total(wanted) - total(spans)) * FULL_DAY
      + total(full.map(g => FULL_DAY + Math.max(minutesIn(g) - FULL_DAY, 0)));
    const unevenness = total(groups.map(g => minutesIn(g) ** 2));
    if (!best || cut < best.cut || (cut === best.cut && unevenness < best.unevenness)) {
      best = { groups, spans, cut, unevenness };
    }
  }

  // A stay of several days comes up on each of them. Whatever shares it goes on the first.
  const planned = best.groups.flatMap((group, i) => [
    group,
    ...Array(best.spans[i] - 1).fill(group.filter(p => visitLength(p).days > 1).slice(0, 1)),
  ]);
  return { days: [...planned, ...Array(days - planned.length).fill([])], needed };
}

/* ── Checking a plan someone has changed ── */

/**
 * What a plan has no room for: { fullDays: day numbers, shortStays: [{ place, days, planned }] }.
 * Leaves out bonus stops, which are only for spare time.
 */
export function tightSpots(days, destination) {
  const visits = days.map(day => [...new Set(day.activities.filter(a => a.placeId && !a.isBonus).map(a => a.placeId))]
    .map(id => destination.places.find(p => p.id === id)));
  const shortStays = [...new Set(visits.flat())]
    .map(place => ({ place, days: visitLength(place).days, planned: visits.filter(v => v.includes(place)).length }))
    .filter(stay => stay.planned < stay.days);
  return { fullDays: days.filter((_, i) => !fitsInDay(visits[i])).map(d => d.dayNumber), shortStays };
}
