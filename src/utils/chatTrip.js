/**
 * Turns a trip from the AI planner (see backend/schemas.py) into one the app can open: the
 * same details a search gives, plus a day-by-day plan in the format of planEdits.js.
 */
import { findDestinationById } from '../data';
import { findCity } from '../data/cities';
import { conversionRates } from './currency';
import { findOrGenerateDestination } from './destinationGenerator';
import { MAX_NOTE, MAX_TITLE } from './planEdits';

/** "13:30" to minutes after midnight. clock.js reads the page's own "1:30 pm" */
export const minutesOf = (time) => {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
};

const draftDestination = (draft) => findDestinationById(draft.destination_id)
  || findOrGenerateDestination(`${draft.destination_name.replace(/,/g, ' ')}, ${draft.country}`);

/** The AI only reads the budget out of the message. The sums are done here. */
export function budgetPerPersonUSD({ budget, travellers }) {
  if (!budget) return null;
  const usd = budget.amount / conversionRates[budget.currency].rate;
  return budget.covers === 'whole_group' ? usd / travellers : usd;
}

export function tripFromDraft(draft) {
  const destination = draftDestination(draft);
  const placeIds = new Set(destination.places.map(p => p.id));
  const plan = draft.days.map(({ stops }) => stops.map(({ time, title, note, place_id: placeId }) => {
    const isPlace = placeIds.has(placeId);
    return {
      kind: isPlace ? 'place' : 'custom',
      time: minutesOf(time),
      body: isPlace ? placeId : title.slice(0, MAX_TITLE),
      note: note.slice(0, MAX_NOTE),
      isBonus: false,
      where: null,
    };
  }));
  return {
    destination,
    origin: findCity(draft.origin_city?.toLowerCase().replace(/ /g, '-'))?.id,
    travellers: draft.travellers,
    start: draft.start_date,
    days: plan.length,
    budgetTier: draft.style,
    customBudget: budgetPerPersonUSD(draft),
    plan,
  };
}
