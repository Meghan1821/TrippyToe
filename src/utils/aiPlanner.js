import { toClock, toMinutes } from './clock';
import { addDays } from './dates';
import { arrangeTrip, timeDay, visitLength } from './pacing';

/**
 * AI Itinerary Planner Simulator
 * Dynamically computes day-by-day itineraries based on user constraints
 */

const MEALS = {
  budget: {
    breakfast: 'Start your day at a cozy local bakery with an affordable breakfast specialty.',
    lunch: 'Grab a quick, delicious bite at a popular street food market or local tavern.',
    dinner: 'Enjoy an affordable dinner at a popular food court or family-run diner, with authentic home-style flavours.',
  },
  midRange: {
    breakfast: 'Visit a charming neighbourhood bistro for hot coffee and fresh local pastries.',
    lunch: 'Dine at a highly rated local bistro and taste signature regional dishes.',
    dinner: 'Sit down for a relaxing dinner at a lively terrace restaurant, with local wines or signature drinks.',
  },
  luxury: {
    breakfast: 'Indulge in a butler-served breakfast in your suite, with artisan roast coffee and gourmet delicacies.',
    lunch: 'Enjoy a multi-course private chef lunch overlooking stunning vistas.',
    dinner: 'Dine in style at a top-ranked Michelin-star restaurant, then end the night with a private cruise or show.',
  },
};

/** The parts of a day that aren't a place to visit */
export function suggestion(kind, budgetTier) {
  const meals = MEALS[budgetTier] || MEALS.midRange;
  return {
    breakfast: { kind, title: 'Breakfast at a local café', description: meals.breakfast },
    lunch: { kind, title: 'Lunch', description: meals.lunch },
    dinner: { kind, title: 'Sunset dinner and evening lights', description: meals.dinner },
    wander: {
      kind, title: 'Scenic wanderings',
      description: 'Stroll through the historic quarters and discover hidden alleys and beautiful architecture off the beaten path.',
    },
    market: {
      kind, title: 'Artisan market shopping',
      description: 'Browse local designer boutiques, craft stands and souvenir shops in the artisan district.',
    },
  }[kind];
}

const DAILY_SPEND_USD = { budget: 60, midRange: 180, luxury: 450 };

// A quiet afternoon only suggests a second look at somewhere quick
const LONGEST_BONUS = 180;

const visit = (time, place, extra = {}) => ({
  kind: 'place',
  time: toClock(time),
  title: place.name,
  description: place.description,
  placeId: place.id,
  ...extra,
});

export function generateAIItinerary({ destination, startDate = null, days, budgetTier, selectedPlaceIds }) {
  const allPlaces = destination.places;

  // Filter selected places or default to all places if none selected
  let targetPlaces = allPlaces.filter(p => selectedPlaceIds.includes(p.id));
  if (targetPlaces.length === 0) {
    targetPlaces = allPlaces; // Fallback to all if user unchecked everything
  }

  const trip = arrangeTrip(targetPlaces, days);
  const suggest = (time, kind) => ({ time: toClock(time), ...suggestion(kind, budgetTier) });
  const quick = targetPlaces.filter((p) => {
    const { minutes, when } = visitLength(p);
    return when === 'day' && minutes <= LONGEST_BONUS;
  });

  const itineraryDays = trip.days.map((places, i) => {
    const { stops, lunch, free } = timeDay(places);
    const before = stops.filter(s => s.time < lunch);
    const after = stops.filter(s => s.time > lunch);
    const visits = (list) => list.map(({ time, place }) => visit(time, place));

    // Quiet afternoons suggest another chosen place, never one from the same day
    const others = quick.filter(p => !places.includes(p));
    const bonus = others[(i + 1) % others.length];
    const afternoon = free === null ? [] : [bonus
      ? visit(free, bonus, { isBonus: true })
      : suggest(Math.max(free, 930), 'market')];
    const isMorningFree = !before.some(s => visitLength(s.place).when === 'day');

    const activities = [
      suggest(510, 'breakfast'),
      ...visits(before),
      ...(isMorningFree ? [suggest(600, 'wander')] : []),
      suggest(lunch, 'lunch'),
      ...afternoon,
      suggest(1170, 'dinner'),
      ...visits(after),
    ];
    return {
      dayNumber: i + 1,
      date: startDate ? addDays(startDate, i) : null,
      activities: activities.sort((a, b) => toMinutes(a.time) - toMinutes(b.time)),
    };
  });

  return {
    days: itineraryDays,
    daysNeeded: trip.needed,
    budgetTier,
    estimatedCost: days * (DAILY_SPEND_USD[budgetTier] || DAILY_SPEND_USD.midRange),
  };
}
