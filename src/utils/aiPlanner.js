import { addDays } from './dates';

/**
 * AI Itinerary Planner Simulator
 * Dynamically computes day-by-day itineraries based on user constraints
 */

export function generateAIItinerary({ destination, startDate = null, days, budgetTier, selectedPlaceIds }) {
  const allPlaces = destination.places;
  
  // Filter selected places or default to all places if none selected
  let targetPlaces = allPlaces.filter(p => selectedPlaceIds.includes(p.id));
  if (targetPlaces.length === 0) {
    targetPlaces = allPlaces; // Fallback to all if user unchecked everything
  }

  // Create Day-by-Day schedule
  const itineraryDays = [];
  const placesPerDay = Math.ceil(targetPlaces.length / days);

  // Setup dynamic descriptors based on budget
  const budgetConfigs = {
    budget: {
      type: "Eco-Conscious Explorer",
      hotelAdvice: "hostels or budget capsule stays",
      dineAdvice: "local food trucks, street food stalls, and bakeries",
      transitAdvice: "subway and walking",
      pricingTier: "$",
      adjective: "thrifty"
    },
    midRange: {
      type: "Smart Voyager",
      hotelAdvice: "highly-rated boutique hotels",
      dineAdvice: "traditional bistros, mid-tier trattorias, and local cafes",
      transitAdvice: "trains, metro, and occasional taxis",
      pricingTier: "$$",
      adjective: "balanced"
    },
    luxury: {
      type: "Grand Luxury Collector",
      hotelAdvice: "world-famous luxury 5-star suites",
      dineAdvice: "Michelin-starred restaurants, fine private dining, and exclusive tastings",
      transitAdvice: "private chauffeurs, high-speed business class, and helicopter charters",
      pricingTier: "$$$",
      adjective: "premium"
    }
  };

  const config = budgetConfigs[budgetTier] || budgetConfigs.midRange;

  for (let d = 1; d <= days; d++) {
    const dayPlaces = targetPlaces.slice((d - 1) * placesPerDay, d * placesPerDay);
    const dayActivities = [];

    // Morning Setup
    dayActivities.push({
      time: "08:30 AM",
      title: `Morning Fuel at local cafe`,
      description: budgetTier === 'luxury' 
        ? `Indulge in a premium, butler-served breakfast at your luxury suite, pairing artisan roast coffee with gourmet delicacies.`
        : budgetTier === 'midRange'
        ? `Visit a charming neighborhood bistro for hot coffee and fresh local pastries.`
        : `Start your day at a cozy local bakery for an affordable local breakfast specialty.`,
      cost: config.pricingTier === '$$$' ? '$$$' : config.pricingTier === '$$' ? '$$' : '$',
      icon: "coffee"
    });

    // Morning Activity
    if (dayPlaces[0]) {
      dayActivities.push({
        time: "10:00 AM",
        title: `Explore ${dayPlaces[0].name}`,
        description: `${dayPlaces[0].description} Enjoy the scenic morning view and take memorable photographs. Category: ${dayPlaces[0].category}. Recommended stay: ${dayPlaces[0].duration}.`,
        cost: "Free / Entry Ticketing",
        icon: "map-pin",
        placeId: dayPlaces[0].id,
        hasAR: true
      });
    } else {
      // Fallback if no specific place left to display
      dayActivities.push({
        time: "10:00 AM",
        title: "Scenic City Wanderings",
        description: `Stroll through the historic quarters, discovering hidden alleys and beautiful architecture off the beaten path.`,
        cost: "Free",
        icon: "compass"
      });
    }

    // Midday Meal
    dayActivities.push({
      time: "01:00 PM",
      title: `Culinary Break: Lunch`,
      description: budgetTier === 'luxury'
        ? `Enjoy a multi-course private chef lunch booking overlooking stunning vistas.`
        : budgetTier === 'midRange'
        ? `Dine at a highly-rated local bistro, tasting signature regional dishes.`
        : `Grab a quick, delicious local lunch bite at a popular street food market or local tavern.`,
      cost: config.pricingTier,
      icon: "utensils"
    });

    // Afternoon Activity
    if (dayPlaces[1]) {
      dayActivities.push({
        time: "03:00 PM",
        title: `Visit ${dayPlaces[1].name}`,
        description: `Delve deep into ${dayPlaces[1].name}. Experience the rich historical facts. Category: ${dayPlaces[1].category}. Recommended stay: ${dayPlaces[1].duration}.`,
        cost: "Entry Ticket required",
        icon: "camera",
        placeId: dayPlaces[1].id,
        hasAR: true
      });
    } else if (allPlaces[d % allPlaces.length]) {
      const extraPlace = allPlaces[d % allPlaces.length];
      dayActivities.push({
        time: "03:00 PM",
        title: `Discover ${extraPlace.name} (Bonus Stop)`,
        description: `Since you have extra time today, visit ${extraPlace.name}. ${extraPlace.description}`,
        cost: "Optional ticket",
        icon: "compass",
        placeId: extraPlace.id,
        hasAR: true
      });
    } else {
      dayActivities.push({
        time: "03:30 PM",
        title: "Artisan Marketplace Shopping",
        description: `Browse through local designer boutiques, craft stands, and souvenir shops in the artisan district.`,
        cost: "Free entry",
        icon: "shopping-bag"
      });
    }

    // Evening Activity & Dinner
    dayActivities.push({
      time: "07:30 PM",
      title: `Sunset Dinner & Evening Lights`,
      description: budgetTier === 'luxury'
        ? `Dine in high style at a top-ranked Michelin star restaurant. Conclude the night with a luxury private cruise or show.`
        : budgetTier === 'midRange'
        ? `Sit down for a relaxing dinner at a lively terrace restaurant. Enjoy local wines or signature drinks.`
        : `Enjoy an affordable dinner at a popular local food court or family run diner, experiencing authentic home-style flavors.`,
      cost: config.pricingTier,
      icon: "glass-water"
    });

    itineraryDays.push({
      dayNumber: d,
      date: startDate ? addDays(startDate, d - 1) : null,
      title: `Day ${d}: ${d === 1 ? 'Arrival & Icons' : d === days ? 'Farewell & Views' : 'Deep Culture & Discovery'}`,
      activities: dayActivities
    });
  }

  // Create custom titles and summaries
  const title = `${config.type} Plan for ${destination.name}`;
  const summary = `This custom AI itinerary coordinates ${days} days in ${destination.name} tailored for a ${config.adjective} budget. We recommend lodging in ${config.hotelAdvice}, dining at ${config.dineAdvice}, and getting around using ${config.transitAdvice} to maximize value and experience.`;

  return {
    title,
    summary,
    days: itineraryDays,
    budgetTier,
    estimatedCost: days * (budgetTier === 'luxury' ? 450 : budgetTier === 'midRange' ? 180 : 60)
  };
}
