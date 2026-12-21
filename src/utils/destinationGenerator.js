import { allDestinations as allKnownDestinations } from '../data';

const CATEGORIZED_IMAGES = {
  city: [
    "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1514565131-fce0801e5785?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80"
  ],
  nature: [
    "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1472214222541-d510753a4707?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80"
  ],
  beach: [
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1473442247414-5857868298c2?auto=format&fit=crop&w=600&q=80"
  ],
  culture: [
    "https://images.unsplash.com/photo-1518156677180-95a2893f3e9f?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1461360370896-922624d12aa1?auto=format&fit=crop&w=600&q=80"
  ]
};

function getRandomImage(category) {
  const list = CATEGORIZED_IMAGES[category] || CATEGORIZED_IMAGES.city;
  return list[Math.floor(Math.random() * list.length)];
}

export function findOrGenerateDestination(query) {
  if (!query) return allKnownDestinations[0];

  const search = query.trim().toLowerCase();

  // Try exact match across full database
  const existing = allKnownDestinations.find(d =>
    d.name.toLowerCase() === search ||
    d.id.toLowerCase() === search ||
    d.country.toLowerCase() === search
  );
  if (existing) return existing;

  // Partial match across full database
  const partial = allKnownDestinations.find(d =>
    d.name.toLowerCase().includes(search) ||
    d.country.toLowerCase().includes(search) ||
    (d.continent || '').toLowerCase().includes(search)
  );
  if (partial) return partial;

  // Generate dynamically
  const nameParts = query.split(',').map(s => s.trim());
  const name = nameParts[0];
  const country = nameParts[1] || "Global Region";
  const id = name.toLowerCase().replace(/[^a-z0-9]+/g, '-');

  // Classify destination type from keywords
  let destType = "city";
  if (search.includes("beach") || search.includes("island") || search.includes("coast") || search.includes("reef") || search.includes("sea") || search.includes("ocean") || search.includes("surf")) {
    destType = "beach";
  } else if (search.includes("mountain") || search.includes("forest") || search.includes("nature") || search.includes("park") || search.includes("jungle") || search.includes("lake") || search.includes("trail") || search.includes("valley")) {
    destType = "nature";
  } else if (search.includes("temple") || search.includes("museum") || search.includes("historic") || search.includes("ruin") || search.includes("cathedral") || search.includes("ancient") || search.includes("shrine")) {
    destType = "culture";
  }

  const destinationImage = getRandomImage(destType);

  const placeTemplates = {
    city: [
      { name: "Downtown Skydeck & City Plaza", category: "Viewpoint", duration: "2 Hours", icon: "compass", arModel: "Holographic Landmark Tower" },
      { name: "Historic Old Town & Markets", category: "Walkway", duration: "3 Hours", icon: "shopping-bag", arModel: "Old Town Archway" },
      { name: "Metropolitan Art Museum", category: "Museum", duration: "3 Hours", icon: "camera", arModel: "Classical Sculpture" },
      { name: "Central Botanic Gardens & Lake", category: "Park", duration: "2 Hours", icon: "coffee", arModel: "Grand Gazebo" },
      { name: "Culinary District Food Tour", category: "Dining", duration: "2.5 Hours", icon: "utensils", arModel: "Local Cuisine Showcase" }
    ],
    nature: [
      { name: "Scenic Mountain Ridge Lookout", category: "Nature Trail", duration: "3 Hours", icon: "compass", arModel: "Mountain Peak Outline" },
      { name: "Forest Canopy Walk & Waterfall", category: "Waterfall", duration: "2.5 Hours", icon: "camera", arModel: "Waterfall Cascade" },
      { name: "Eco-Reserve Visitor Center", category: "Exhibit", duration: "2 Hours", icon: "coffee", arModel: "Flora & Fauna Globe" },
      { name: "Sunset Valley Campsite Walk", category: "Nature Park", duration: "2 Hours", icon: "map-pin", arModel: "Campfire Projection" },
      { name: "Starlit Lake Lookout Pier", category: "Lake", duration: "2 Hours", icon: "glass-water", arModel: "Holographic Constellation" }
    ],
    beach: [
      { name: "Golden Sand Coastal Beach Walk", category: "Beach", duration: "2 Hours", icon: "compass", arModel: "Seashell Landmark" },
      { name: "Snorkeling Coral Reef Bay", category: "Marine Reserve", duration: "3 Hours", icon: "camera", arModel: "Coral Reef Wireframe" },
      { name: "Seaside Boardwalk Shops", category: "Walkway", duration: "2 Hours", icon: "shopping-bag", arModel: "Coastal Lantern" },
      { name: "Sunset Cliff Pagoda Lookout", category: "Landmark", duration: "2.5 Hours", icon: "map-pin", arModel: "Sunset Pagoda Spire" },
      { name: "Catch of the Day Seafood Dining", category: "Dining", duration: "2 Hours", icon: "utensils", arModel: "Marine Delicacy" }
    ],
    culture: [
      { name: "Ancient Heritage Ruins Site", category: "Archaeological", duration: "3 Hours", icon: "compass", arModel: "Ancient Pillar Column" },
      { name: "Grand Cathedral / Landmark Shrine", category: "Cathedral", duration: "2 Hours", icon: "camera", arModel: "Gothic Spire Gate" },
      { name: "Local Folk History Museum", category: "Museum", duration: "2.5 Hours", icon: "shopping-bag", arModel: "Heritage Vessel" },
      { name: "Artisans Craft Workshop Hub", category: "Cultural Craft", duration: "2 Hours", icon: "coffee", arModel: "Pottery Wheel" },
      { name: "Traditional Performing Arts Square", category: "Square", duration: "2.5 Hours", icon: "glass-water", arModel: "Holographic Fire Stage" }
    ]
  };

  const templates = placeTemplates[destType] || placeTemplates.city;
  const places = templates.map((t, idx) => ({
    id: `${id}-attraction-${idx + 1}`,
    name: `${name} ${t.name}`,
    image: getRandomImage(destType),
    description: `Experience the finest selection of sights and events at ${name}. This site represents the signature local history and beauty of the region.`,
    category: t.category,
    duration: t.duration,
    arModel: t.arModel,
    arScale: "1 1 1"
  }));

  return {
    id,
    name,
    country,
    image: destinationImage,
    description: `A customized travel experience to ${name}, ${country}, generated dynamically by the TrippyToe AI Engine to cover local attractions, lodgings, transit routes, and travel tips.`,
    bestTime: "Year-Round (Weather Peak Depends on Season)",
    currency: "USD ($) / Local Currency Equivalent",
    tagline: `Discover the Hidden Sights & Culture of ${name}`,
    places,
    hotels: {
      budget: [
        {
          name: `${name} Metro Hostel`,
          rating: "4.2",
          pricePerNight: 30,
          image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=400&q=80",
          features: ["Free High-Speed Wi-Fi", "Walk to Transit Hubs", "Shared Kitchen"]
        },
        {
          name: `Cozy Express Inn ${name}`,
          rating: "4.1",
          pricePerNight: 55,
          image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=400&q=80",
          features: ["Private Rooms", "Automated Checkout", "Complimentary Tea"]
        }
      ],
      midRange: [
        {
          name: `${name} Plaza Boutique Hotel`,
          rating: "4.5",
          pricePerNight: 120,
          image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80",
          features: ["Prime Location Access", "Breakfast Buffet Included", "Modern Gym Workspace"]
        },
        {
          name: `Royal Heritage Suites ${name}`,
          rating: "4.4",
          pricePerNight: 145,
          image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=400&q=80",
          features: ["Splendid Panoramic Views", "24/7 Concierge Support", "Cozy Coffee Lounge"]
        }
      ],
      luxury: [
        {
          name: `The Grand Resort & Spa ${name}`,
          rating: "4.9",
          pricePerNight: 450,
          image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=400&q=80",
          features: ["Premium Wellness Spa", "Michelin-Starred Fine Dining", "Private Sky Pool"]
        },
        {
          name: `Aman Luxury Mansion ${name}`,
          rating: "5.0",
          pricePerNight: 850,
          image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=400&q=80",
          features: ["Dedicated Chauffeur Services", "Private Terrace Garden", "Gourmet Tasting Room"]
        }
      ]
    },
    travelModes: [
      {
        type: "Flight Connection",
        price: 520,
        duration: "8.5 Hours Average",
        frequency: "Several Flights Daily",
        rating: "4.6/5",
        features: ["Standard Transit Luggage Included", "Food and Entertainment Available"]
      },
      {
        type: "Express Train / Bus Transfer",
        price: 75,
        duration: "3 Hours Average",
        frequency: "Runs Every 2 Hours",
        rating: "4.3/5",
        features: ["Spacious Seating", "Beautiful Scenic Route", "Onboard Power Outlets"]
      }
    ],
    tips: [
      `Rent an e-SIM online before traveling to ${name} for uninterrupted cellular coverage.`,
      `Keep local currency notes handy for purchases at smaller artisan stands or food venues.`,
      `Dress appropriately for nature trails or cultural institutions, and remember to pack travel adapters.`
    ]
  };
}
