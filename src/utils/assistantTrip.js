/**
 * Between the itinerary on the page (see planEdits.js) and the trip assistant in
 * backend/assistant.py. Each stop gets an id for the length of one request, so a stop the
 * assistant leaves alone or moves comes back with its map pin and everything else it had.
 */
import { findDestinationById } from '../data';
import { placeCoordinates } from '../data/placeCoordinates';
import { minutesOf } from './chatTrip';
import { visitLength } from './pacing';
import { MAX_NOTE, MAX_TITLE } from './planEdits';

const MEALS_AND_STROLLS = ['breakfast', 'lunch', 'dinner', 'wander', 'market'];

const clock24 = (minutes) =>
  `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;

const idOf = (day, index) => `s${day + 1}-${index + 1}`;

/** `plan` and `itineraryDays` are the same days: one has the times in minutes, the other the titles */
export function tripForAssistant({ plan, itineraryDays, destination, trip, forecast }) {
  return {
    destination_id: findDestinationById(destination.id) ? destination.id : null,
    destination_name: destination.name.slice(0, 120),
    country: (destination.country || '').slice(0, 80),
    start_date: trip.start,
    travellers: trip.travellers,
    style: trip.tier,
    places: destination.places.map(({ id, name, category = '', duration = '' }) => ({ id, name, category, duration })),
    forecast: forecast.status === 'error' || forecast.status === 'loading' ? null : Object.fromEntries(
      itineraryDays.filter(day => forecast.byDate[day.date]).map(({ date }) => {
        const { label, max, min, rainChance } = forecast.byDate[date];
        return [date, { label, max, min, rain_chance: rainChance }];
      })),
    days: plan.map((stops, day) => stops.map((stop, i) => ({
      id: idOf(day, i),
      time: clock24(stop.time),
      title: itineraryDays[day].activities[i].title,
      note: stop.note,
      place_id: stop.kind === 'place' ? stop.body : null,
      is_suggestion: stop.isBonus || MEALS_AND_STROLLS.includes(stop.kind),
    }))),
  };
}

/** The open trip for a rehearsal (backend/rehearsal.py): without notes, and with map pins and visit lengths */
export function tripForRehearsal(open) {
  const trip = tripForAssistant(open);
  const facts = {};
  open.plan.forEach((stops, day) => stops.forEach((stop, i) => {
    const place = stop.kind === 'place' && open.destination.places.find(p => p.id === stop.body);
    const position = place ? placeCoordinates[place.id]?.slice(0, 2) : stop.where?.position;
    const minutes = place ? visitLength(place).minutes : undefined;
    if (position || minutes) facts[idOf(day, i)] = { position, minutes };
  }));
  return { trip: { ...trip, days: trip.days.map(stops => stops.map(stop => ({ ...stop, note: '' }))) }, facts };
}

/** The plan the assistant sent back, as a plan the page can use */
export function planFromAssistant(days, before) {
  const known = new Map(before.flatMap((stops, day) => stops.map((stop, i) => [idOf(day, i), { ...stop, day }])));
  return days.map((stops, day) => stops.map(({ id, time, title, note, place_id: placeId }) => {
    const minutes = minutesOf(time);
    const old = known.get(id);
    if (old) {
      const { day: oldDay, ...stop } = old;
      const isMoved = oldDay !== day || stop.time !== minutes;
      return { ...stop, time: minutes, note, isBonus: stop.isBonus && !isMoved };
    }
    return {
      kind: placeId ? 'place' : 'custom',
      time: minutes,
      body: placeId || title.slice(0, MAX_TITLE),
      note: note.slice(0, MAX_NOTE),
      isBonus: false,
      where: null,
    };
  }));
}

/** The number of the first day that looks different, to show it */
export function firstChangedDay(days, before) {
  const text = (stops) => JSON.stringify(stops);
  const i = days.findIndex((stops, day) => text(stops) !== text(before[day]));
  return i < 0 ? null : i + 1;
}
