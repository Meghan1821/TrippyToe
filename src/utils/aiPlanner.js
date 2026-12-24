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

const DAILY_SPEND_USD = { budget: 60, midRange: 180, luxury: 450 };

const visit = (time, place, extra = {}) => ({
  time,
  title: place.name,
  description: place.description,
  placeId: place.id,
  hasAR: true,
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
  const meals = MEALS[budgetTier] || MEALS.midRange;
  const itineraryDays = [];

  for (let d = 1; d <= days; d++) {
    const [morning, afternoon] = targetPlaces.slice((d - 1) * placesPerDay, d * placesPerDay);
    // Quiet afternoons suggest another chosen place, never the one from that morning
    const others = targetPlaces.filter(p => p !== morning);
    const bonus = others[d % others.length];

    itineraryDays.push({
      dayNumber: d,
      date: startDate ? addDays(startDate, d - 1) : null,
      activities: [
        { time: '8:30 am', title: 'Breakfast at a local café', description: meals.breakfast },
        morning
          ? visit('10:00 am', morning)
          : {
              time: '10:00 am', title: 'Scenic wanderings',
              description: 'Stroll through the historic quarters and discover hidden alleys and beautiful architecture off the beaten path.',
            },
        { time: '1:00 pm', title: 'Lunch', description: meals.lunch },
        afternoon
          ? visit('3:00 pm', afternoon)
          : bonus
            ? visit('3:00 pm', bonus, { isBonus: true })
            : {
                time: '3:30 pm', title: 'Artisan market shopping',
                description: 'Browse local designer boutiques, craft stands and souvenir shops in the artisan district.',
              },
        { time: '7:30 pm', title: 'Sunset dinner and evening lights', description: meals.dinner },
      ],
    });
  }

  return {
    days: itineraryDays,
    budgetTier,
    estimatedCost: days * (DAILY_SPEND_USD[budgetTier] || DAILY_SPEND_USD.midRange),
  };
}
