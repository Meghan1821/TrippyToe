import { addDays } from './dates';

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

// Visiting times either side of lunch, by number of stops in the day. No destination lists
// more than 5 places; add a row here before one does, or its last stops have no time to go in.
const VISIT_TIMES = {
  3: { morning: ['10:00 am'], afternoon: ['3:00 pm', '5:15 pm'] },
  4: { morning: ['9:30 am', '11:15 am'], afternoon: ['3:00 pm', '5:15 pm'] },
  5: { morning: ['9:30 am', '11:15 am'], afternoon: ['2:15 pm', '4:00 pm', '5:45 pm'] },
};

const visit = (time, place, extra = {}) => ({
  kind: 'place',
  time,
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

  const placesPerDay = Math.ceil(targetPlaces.length / days);
  const suggest = (time, kind) => ({ time, ...suggestion(kind, budgetTier) });
  const itineraryDays = [];

  for (let d = 1; d <= days; d++) {
    const stops = targetPlaces.slice((d - 1) * placesPerDay, d * placesPerDay);
    const date = startDate ? addDays(startDate, d - 1) : null;
    const breakfast = suggest('8:30 am', 'breakfast');
    const lunch = suggest('1:00 pm', 'lunch');
    const dinner = suggest('7:30 pm', 'dinner');

    // Short trips: more than two stops in a day, so every chosen place still gets a visit
    if (stops.length > 2) {
      const { morning, afternoon } = VISIT_TIMES[stops.length];
      itineraryDays.push({
        dayNumber: d,
        date,
        activities: [
          breakfast,
          ...morning.map((time, i) => visit(time, stops[i])),
          lunch,
          ...afternoon.map((time, i) => visit(time, stops[morning.length + i])),
          dinner,
        ],
      });
      continue;
    }

    const [morning, afternoon] = stops;
    // Quiet afternoons suggest another chosen place, never the one from that morning
    const others = targetPlaces.filter(p => p !== morning);
    const bonus = others[d % others.length];

    itineraryDays.push({
      dayNumber: d,
      date,
      activities: [
        breakfast,
        morning
          ? visit('10:00 am', morning)
          : suggest('10:00 am', 'wander'),
        lunch,
        afternoon
          ? visit('3:00 pm', afternoon)
          : bonus
            ? visit('3:00 pm', bonus, { isBonus: true })
            : suggest('3:30 pm', 'market'),
        dinner,
      ],
    });
  }

  return {
    days: itineraryDays,
    budgetTier,
    estimatedCost: days * (DAILY_SPEND_USD[budgetTier] || DAILY_SPEND_USD.midRange),
  };
}
