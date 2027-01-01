/** What to do with a landmark from a photo (LandmarkAnswer in backend/schemas.py). */
import { findDestinationById } from '../data';
import { generateAIItinerary } from './aiPlanner';
import { findOrGenerateDestination } from './destinationGenerator';
import { MAX_TITLE, addStop, freeTime, planFromItinerary } from './planEdits';

const DAYS = 4;
const TIER = 'midRange';

const sameName = (a, b) => a.trim().toLowerCase() === b.trim().toLowerCase();

const destinationOf = ({ destination_id: id, city, name, country }) => findDestinationById(id)
  || findOrGenerateDestination(`${(city || name).replace(/,/g, ' ')}, ${country}`);

/** Where a trip to the landmark goes, for the button */
export const tripNameFor = (landmark) => findDestinationById(landmark.destination_id)?.name || landmark.city || landmark.name;

/** Destinations people typed themselves aren't in the catalogue, so those go by name */
export const isOnTrip = (landmark, destination) => (landmark.destination_id
  ? landmark.destination_id === destination.id
  : sameName(landmark.city, destination.name));

/** A stop for a landmark the destination doesn't list */
export const stopFor = (landmark, stops) =>
  ({ kind: 'custom', time: freeTime(stops), body: landmark.name.slice(0, MAX_TITLE), note: '', isBonus: false, where: null });

/** A new trip that includes the landmark, in the shape handleSearch takes */
export function tripWithLandmark(landmark) {
  const destination = destinationOf(landmark);
  const trip = { destination, days: DAYS, budgetTier: TIER };
  if (destination.places.some(p => p.id === landmark.place_id)) return trip; // suggested plans visit every listed place
  const plan = planFromItinerary(generateAIItinerary({
    destination, days: DAYS, budgetTier: TIER, selectedPlaceIds: destination.places.map(p => p.id),
  }));
  return { ...trip, plan: addStop(plan, 0, stopFor(landmark, plan[0])) };
}
