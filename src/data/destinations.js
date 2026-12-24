export const destinations = [
  {
    id: "taj-mahal",
    name: "Taj Mahal (Agra)",
    country: "India",
    continent: "Asia",
    image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1200&q=80",
    description: "The iconic ivory-white marble mausoleum on the south bank of the Yamuna river in Agra, India, commissioned by Shah Jahan.",
    bestTime: "October to March",
    currency: "INR (₹)",
    tagline: "Experience Eternal Love and Mughal Majesty",
    places: [
      {
        id: "taj-mahal-monument",
        name: "Taj Mahal Complex",
        image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=600&q=80",
        description: "The main marble dome structure and surrounding gardens, a symbol of eternal romance.",
        category: "Landmark",
        duration: "3 Hours",
        arModel: "Taj Mahal Dome Hologram",
        arScale: "1.1 1.1 1.1"
      },
      {
        id: "agra-fort",
        name: "Agra Fort",
        image: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=600&q=80",
        description: "A historical fort in the city of Agra, also known as the Red Fort of Agra, representing Mughal fortress design.",
        category: "Fortress",
        duration: "2 Hours",
        arModel: "Jahangir Palace Hologram",
        arScale: "1.0 1.0 1.0"
      },
      {
        id: "mehtab-bagh",
        name: "Mehtab Bagh",
        image: "https://images.unsplash.com/photo-1585135497273-1a86b09fe70e?auto=format&fit=crop&w=600&q=80",
        description: "A charbagh garden complex located north of the Taj Mahal complex, across the Yamuna River, providing scenic views.",
        category: "Garden",
        duration: "1.5 Hours",
        arModel: "River View Gateway",
        arScale: "0.9 0.9 0.9"
      }
    ],
    hotels: {
      budget: [
        {
          name: "Manya Backpackers hostel Agra",
          rating: "4.3",
          pricePerNight: 12,
          image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=400&q=80",
          features: ["Free Wi-Fi", "Walking distance to East Gate", "Rooftop Restaurant"]
        },
        {
          name: "Hotel Pearl Palace",
          rating: "4.1",
          pricePerNight: 22,
          image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=400&q=80",
          features: ["Authentic Decor", "Rooftop Dinings", "Free Station Pickup"]
        }
      ],
      midRange: [
        {
          name: "Howard Plaza The Fern Agra",
          rating: "4.5",
          pricePerNight: 65,
          image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80",
          features: ["Taj Mahal Views", "Swimming Pool", "Spa & Wellness center"]
        },
        {
          name: "Taj Hotel & Convention Centre",
          rating: "4.6",
          pricePerNight: 95,
          image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=400&q=80",
          features: ["Rooftop Infinity Pool", "State of the art Gym", "Multiple Cuisines"]
        }
      ],
      luxury: [
        {
          name: "The Oberoi Amarvilas Agra",
          rating: "5.0",
          pricePerNight: 480,
          image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=400&q=80",
          features: ["Every Room has Taj Mahal views", "Personal butler service", "Exquisite Mughal Terraces"]
        }
      ]
    },
    travelModes: [
      {
        type: "Express Train (Gatimaan)",
        price: 15,
        duration: "1.6 Hours from Delhi",
        frequency: "Once Daily",
        rating: "4.8/5",
        features: ["Fully Air-conditioned", "Complimentary Meals served", "Fastest connection"]
      },
      {
        type: "Private Air-Conditioned Cab",
        price: 45,
        duration: "3 Hours (via Expressway)",
        frequency: "Flexible Timing",
        rating: "4.6/5",
        features: ["Door to Door drop-off", "Expressway Tolls included"]
      }
    ],
    tips: [
      "Taj Mahal is closed on Fridays, so plan your itinerary accordingly.",
      "No drone cameras, food, or chargers are allowed inside the main complex.",
      "Sunrise is the most photogenic time with the least crowded lines."
    ]
  },
  {
    id: "goa",
    name: "Goa",
    country: "India",
    continent: "Asia",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
    description: "India's coastal beach paradise, renowned for Portuguese heritage churches, golden sand beaches, and lush spice plantations.",
    bestTime: "November to February",
    currency: "INR (₹)",
    tagline: "Unwind along Scenic Coastlines and Old Towns",
    places: [
      {
        id: "calangute-beach",
        name: "Calangute Beach",
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80",
        description: "The largest beach in North Goa, offering parasailing, water sports, and beach shacks.",
        category: "Beach",
        duration: "3 Hours",
        arModel: "Surf Wave Hologram",
        arScale: "1.0 1.0 1.0"
      },
      {
        id: "bom-jesus-basilica",
        name: "Basilica of Bom Jesus",
        image: "https://images.unsplash.com/photo-1478147427282-58a87a120781?auto=format&fit=crop&w=600&q=80",
        description: "A UNESCO World Heritage site holding the mortal remains of St. Francis Xavier, Portuguese Baroque design.",
        category: "Church / Heritage",
        duration: "1.5 Hours",
        arModel: "Basilica Archway Hologram",
        arScale: "1.1 1.1 1.1"
      },
      {
        id: "dudhsagar-waterfalls",
        name: "Dudhsagar Waterfalls",
        image: "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?auto=format&fit=crop&w=600&q=80",
        description: "A four-tiered waterfall on the Mandovi River, surrounded by tropical deciduous forests.",
        category: "Waterfall",
        duration: "4 Hours",
        arModel: "Milky Waterfall Dome",
        arScale: "1.2 1.2 1.2"
      }
    ],
    hotels: {
      budget: [
        {
          name: "Goa Backpackers Hostel Anjuna",
          rating: "4.4",
          pricePerNight: 10,
          image: "https://images.unsplash.com/photo-1529290130-4ca3753253ae?auto=format&fit=crop&w=400&q=80",
          features: ["Walk to Beach", "Weekly Beach BBQ", "Bicycle Rentals"]
        }
      ],
      midRange: [
        {
          name: "Fairfield by Marriott Goa Benaulim",
          rating: "4.6",
          pricePerNight: 80,
          image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=400&q=80",
          features: ["Outdoor Pool", "Close to South Goa beaches", "Multi-cuisine Buffet"]
        }
      ],
      luxury: [
        {
          name: "Taj Exotica Resort & Spa Goa",
          rating: "4.9",
          pricePerNight: 280,
          image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=80",
          features: ["Mediterranean Style Villas", "Private Beachfront access", "9-hole Golf course"]
        }
      ]
    },
    travelModes: [
      {
        type: "Flight to Dabolim / Mopa",
        price: 80,
        duration: "2.5 Hours from Delhi",
        frequency: "20+ Flights Daily",
        rating: "4.7/5",
        features: ["Direct Airport shuttle services", "Scenic arrival views"]
      },
      {
        type: "Rental Scooter / Motorbike",
        price: 8,
        duration: "Flexible daily rental",
        frequency: "Highly Available",
        rating: "4.8/5",
        features: ["Cheapest transportation option", "Allows custom scenic explorations"]
      }
    ],
    tips: [
      "Rent a scooter for North/South Goa explorations, but wear helmets to avoid traffic fines.",
      "Taste the local Goan fish curry and coconut-based dishes at beach shacks.",
      "November to February is peak season, so pre-book all seaside lodgings."
    ]
  },
  {
    id: "paris",
    name: "Paris",
    country: "France",
    continent: "Europe",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80",
    description: "The City of Light, famous for its romance, world-class art, fashion, gastronomy, and architectural landmarks.",
    bestTime: "April to October",
    currency: "EUR (€)",
    tagline: "Experience Romance, Art, and Gastronomy",
    places: [
      {
        id: "eiffel-tower",
        name: "Eiffel Tower",
        image: "https://images.unsplash.com/photo-1431274172761-fca41d930114?auto=format&fit=crop&w=600&q=80",
        description: "The iconic wrought-iron lattice tower on the Champ de Mars, named after engineer Gustave Eiffel.",
        category: "Landmark",
        duration: "2-3 Hours",
        arModel: "Eiffel Tower Hologram",
        arScale: "1 1 1",
        arModelUrl: "https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Assets/main/Models/EiffelTower/glTF/EiffelTower.gltf"
      },
      {
        id: "louvre-museum",
        name: "Louvre Museum",
        image: "https://images.unsplash.com/photo-1567942585146-33d62b775db0?auto=format&fit=crop&w=600&q=80",
        description: "The world's largest art museum, home to the Mona Lisa and Venus de Milo.",
        category: "Museum",
        duration: "4 Hours",
        arModel: "Winged Victory Hologram",
        arScale: "0.8 0.8 0.8"
      },
      {
        id: "notre-dame",
        name: "Notre-Dame Cathedral",
        image: "https://images.unsplash.com/photo-1478147427282-58a87a120781?auto=format&fit=crop&w=600&q=80",
        description: "A masterpiece of French Gothic architecture, renowned for its stained glass and sculptures.",
        category: "Cathedral",
        duration: "1.5 Hours",
        arModel: "Gothic Spire Hologram",
        arScale: "1.2 1.2 1.2"
      },
      {
        id: "arc-de-triomphe",
        name: "Arc de Triomphe",
        image: "https://images.unsplash.com/photo-1509439581779-6298f75bf6e5?auto=format&fit=crop&w=600&q=80",
        description: "One of the most famous monuments in Paris, standing at the western end of the Champs-Élysées.",
        category: "Monument",
        duration: "1 Hour",
        arModel: "Triumph Arch Hologram",
        arScale: "0.9 0.9 0.9"
      },
      {
        id: "champs-elysees",
        name: "Champs-Élysées",
        image: "https://images.unsplash.com/photo-1508873699372-7aeab60b44ab?auto=format&fit=crop&w=600&q=80",
        description: "A prestigious avenue filled with luxury shops, theatres, cafes, and beautiful gardens.",
        category: "Walkway",
        duration: "2 Hours",
        arModel: "Parisian Lantern Hologram",
        arScale: "1 1 1"
      }
    ],
    hotels: {
      budget: [
        {
          name: "Hotel de Paris Montmartre",
          rating: "4.2",
          pricePerNight: 75,
          image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=400&q=80",
          features: ["Free Wi-Fi", "Walk to Metro", "Continental Breakfast"]
        },
        {
          name: "Generator Paris",
          rating: "4.0",
          pricePerNight: 45,
          image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=400&q=80",
          features: ["Social Rooftop Bar", "Shared Rooms Available", "Laundry Services"]
        }
      ],
      midRange: [
        {
          name: "Hotel Regina Louvre",
          rating: "4.6",
          pricePerNight: 210,
          image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80",
          features: ["Near Louvre Museum", "Elegant French Decor", "Bar & Tea Room"]
        },
        {
          name: "Le Parisis - Paris Tour Eiffel",
          rating: "4.5",
          pricePerNight: 185,
          image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=400&q=80",
          features: ["Eiffel Tower Views", "Fitness Center", "Modern Amenities"]
        }
      ],
      luxury: [
        {
          name: "The Ritz Paris",
          rating: "4.9",
          pricePerNight: 950,
          image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=400&q=80",
          features: ["Ultra-Luxury Suites", "Michelin-Starred Dining", "Indoors Heated Pool"]
        },
        {
          name: "Four Seasons Hotel George V",
          rating: "4.9",
          pricePerNight: 1100,
          image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=400&q=80",
          features: ["Stellar Spa Treatments", "Private Balconies", "Wine Cellar Tours"]
        }
      ]
    },
    travelModes: [
      {
        type: "Flight",
        price: 480,
        duration: "5.5 Hours (1 Stop)",
        frequency: "15+ Daily flights",
        rating: "4.7/5",
        features: ["Standard Check-in Baggage Included", "Onboard Meals Available"]
      },
      {
        type: "Train",
        price: 120,
        duration: "2.2 Hours (Direct)",
        frequency: "Every 2 Hours (Eurostar)",
        rating: "4.8/5",
        features: ["City Center to City Center", "High Speed TGV WiFi"]
      },
      {
        type: "Car Rental / Bus",
        price: 60,
        duration: "4.5 Hours",
        frequency: "Flexible Timing",
        rating: "4.2/5",
        features: ["Scenic Road Trip Experience", "Unlimited Miles option"]
      }
    ],
    tips: [
      "Buy the 'Paris Museum Pass' to skip long queues.",
      "Validate your metro tickets at all times to avoid hefty fines.",
      "Learn basic greetings like 'Bonjour' and 'Merci' - locals appreciate it!"
    ]
  },
  {
    id: "tokyo",
    name: "Tokyo",
    country: "Japan",
    continent: "Asia",
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=80",
    description: "A neon-lit metropolis blending futuristic high-tech streets with historical Shinto temples and imperial gardens.",
    bestTime: "March to May & September to November",
    currency: "JPY (¥)",
    tagline: "Explore the Neon Streets & Historic Temples",
    places: [
      {
        id: "shibuya-crossing",
        name: "Shibuya Crossing",
        image: "https://images.unsplash.com/photo-1532236204992-f5e85c024202?auto=format&fit=crop&w=600&q=80",
        description: "The world's busiest pedestrian scramble intersection, surrounded by bright neon advertising.",
        category: "Crosswalk / Plaza",
        duration: "1 Hour",
        arModel: "Neon Crosswalk Hologram",
        arScale: "1.3 1.3 1.3"
      },
      {
        id: "sensoji-temple",
        name: "Senso-ji Temple",
        image: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=600&q=80",
        description: "Tokyo's oldest and most significant Buddhist temple, located in the historic Asakusa district.",
        category: "Temple",
        duration: "2 Hours",
        arModel: "Kaminarimon Gate Hologram",
        arScale: "1.1 1.1 1.1"
      },
      {
        id: "tokyo-skytree",
        name: "Tokyo Skytree",
        image: "https://images.unsplash.com/photo-1542051841857-5f90071e7989?auto=format&fit=crop&w=600&q=80",
        description: "The tallest structure in Japan, offering panoramic views of Mount Fuji and the city skyline.",
        category: "Tower",
        duration: "2-3 Hours",
        arModel: "Skytree Tower Hologram",
        arScale: "1.5 1.5 1.5"
      },
      {
        id: "harajuku-takeshita",
        name: "Takeshita Street (Harajuku)",
        image: "https://images.unsplash.com/photo-1524413840807-0c3cb6fa808d?auto=format&fit=crop&w=600&q=80",
        description: "The center of Japan's extreme teenage cultures and fashion styles, lined with quirky boutiques.",
        category: "Shopping Street",
        duration: "2 Hours",
        arModel: "Kawaii Crepe Hologram",
        arScale: "1 1 1"
      }
    ],
    hotels: {
      budget: [
        {
          name: "Nine Hours capsule Hotel Suidobashi",
          rating: "4.3",
          pricePerNight: 35,
          image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=400&q=80",
          features: ["Futuristic Pod Cabin", "Centrally Located", "Ultra Clean Amenities"]
        },
        {
          name: "Sotetsu Fresa Inn Nihombashi",
          rating: "4.2",
          pricePerNight: 65,
          image: "https://images.unsplash.com/photo-1517840901100-8179e982acb7?auto=format&fit=crop&w=400&q=80",
          features: ["Private Rooms", "Automated Self Check-in", "Free Green Tea"]
        }
      ],
      midRange: [
        {
          name: "Shibuya Stream Excel Hotel Tokyu",
          rating: "4.6",
          pricePerNight: 195,
          image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=400&q=80",
          features: ["Direct Shibuya Station access", "Sleek Industrial Design", "French Fusion Restaurant"]
        },
        {
          name: "Hotel Gracery Shinjuku",
          rating: "4.4",
          pricePerNight: 160,
          image: "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&w=400&q=80",
          features: ["Famous Godzilla Head Terrace", "In Shinjuku's Center", "Premium Air Filtration"]
        }
      ],
      luxury: [
        {
          name: "Park Hyatt Tokyo",
          rating: "4.9",
          pricePerNight: 850,
          image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=400&q=80",
          features: ["52nd Floor Peak Lounge Bar", "Stunning Mount Fuji views", "World Class Spa"]
        },
        {
          name: "Aman Tokyo",
          rating: "5.0",
          pricePerNight: 1300,
          image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=400&q=80",
          features: ["Zen-inspired Design Suites", "Indoor 30m Swimming Pool", "Matcha Tea Ceremonies"]
        }
      ]
    },
    travelModes: [
      {
        type: "Flight",
        price: 650,
        duration: "10.5 Hours (Direct)",
        frequency: "8+ Flights Daily",
        rating: "4.8/5",
        features: ["Arrives at Haneda or Narita", "Japanese Culinary Menu"]
      },
      {
        type: "Train (Shinkansen Bullet)",
        price: 135,
        duration: "2.5 Hours from Osaka",
        frequency: "Every 10 Minutes",
        rating: "4.9/5",
        features: ["Incredible On-time Record", "Spacious Reclining Seats"]
      }
    ],
    tips: [
      "Rent a Pocket Wi-Fi or eSIM before leaving the airport.",
      "Get a Suica or Pasmo IC card for instant subway taps.",
      "Trash bins are rare in public - carry a small plastic bag for your trash."
    ]
  },
  {
    id: "bali",
    name: "Bali",
    country: "Indonesia",
    continent: "Asia",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80",
    description: "An Indonesian paradise famed for its forested volcanic mountains, iconic rice paddies, beaches, and coral reefs.",
    bestTime: "April to October",
    currency: "IDR (Rp)",
    tagline: "Unwind in Tropical Jungles and Golden Beaches",
    places: [
      {
        id: "ubud-monkey-forest",
        name: "Ubud Sacred Monkey Forest",
        image: "https://images.unsplash.com/photo-1550950158-d0d960dff51b?auto=format&fit=crop&w=600&q=80",
        description: "A sanctuary for long-tailed macaques nestled inside ancient, moss-covered temple ruins.",
        category: "Nature / Sanctuary",
        duration: "2 Hours",
        arModel: "Macaque Statue Hologram",
        arScale: "1 1 1"
      },
      {
        id: "uluwatu-temple",
        name: "Uluwatu Temple",
        image: "https://images.unsplash.com/photo-1518548419070-ad8d3d7f5757?auto=format&fit=crop&w=600&q=80",
        description: "A spectacular cliffside sea temple hosting dramatic fire dances at sunset.",
        category: "Sea Temple",
        duration: "3 Hours",
        arModel: "Sunset Cliff Pagoda Hologram",
        arScale: "1.2 1.2 1.2"
      },
      {
        id: "tegallalang-rice",
        name: "Tegallalang Rice Terraces",
        image: "https://images.unsplash.com/photo-1508962914676-134849a727f0?auto=format&fit=crop&w=600&q=80",
        description: "Iconic green rice paddies structured along cliffs, offering giant swings and stunning valleys.",
        category: "Nature",
        duration: "2 Hours",
        arModel: "Rice Terrace Pagoda Hologram",
        arScale: "1.1 1.1 1.1"
      },
      {
        id: "tanah-lot",
        name: "Tanah Lot Temple",
        image: "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=600&q=80",
        description: "An offshore rock formation housing a historic Hindu pilgrimage temple surrounded by crashing waves.",
        category: "Sea Temple",
        duration: "2 Hours",
        arModel: "Tanah Lot Rock Hologram",
        arScale: "1.2 1.2 1.2"
      }
    ],
    hotels: {
      budget: [
        {
          name: "Loka Ubud Hostel & Spa",
          rating: "4.4",
          pricePerNight: 15,
          image: "https://images.unsplash.com/photo-1529290130-4ca3753253ae?auto=format&fit=crop&w=400&q=80",
          features: ["Organic Cafeteria", "Daily Free Yoga Class", "Shared Swimming Pool"]
        },
        {
          name: "Seminyak Beach Bungalows",
          rating: "4.1",
          pricePerNight: 28,
          image: "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=400&q=80",
          features: ["Walk to Beach", "Air Conditioning", "Bicycle Rentals"]
        }
      ],
      midRange: [
        {
          name: "Ubud Hanging Gardens Resort",
          rating: "4.7",
          pricePerNight: 140,
          image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=400&q=80",
          features: ["Infinity Split-Level Pool", "Jungle Views", "Free Shuttles to Ubud Town"]
        },
        {
          name: "Canggu Beachside Villas",
          rating: "4.5",
          pricePerNight: 110,
          image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=400&q=80",
          features: ["Private Plunge Pool", "Outdoor Rainfall Shower", "Kitchenette"]
        }
      ],
      luxury: [
        {
          name: "The Edge Bali (Uluwatu)",
          rating: "4.9",
          pricePerNight: 650,
          image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=80",
          features: ["Glass-Bottom Pool on Cliffs", "Personal 24h Butler", "Private Bowling Alley"]
        },
        {
          name: "Mandapa, a Ritz-Carlton Reserve",
          rating: "5.0",
          pricePerNight: 980,
          image: "https://images.unsplash.com/photo-1583037189850-1921ae7c6c22?auto=format&fit=crop&w=400&q=80",
          features: ["Overlooking Ayung River", "Organic Balinese farm on site", "Royal Butler Service"]
        }
      ]
    },
    travelModes: [
      {
        type: "Flight",
        price: 320,
        duration: "4.5 Hours",
        frequency: "10+ Flights Daily",
        rating: "4.5/5",
        features: ["Arrives at Ngurah Rai (DPS)", "Tropical Drinks served onboard"]
      },
      {
        type: "Fast Boat (from Lombok)",
        price: 45,
        duration: "2 Hours",
        frequency: "3 Times Daily",
        rating: "4.1/5",
        features: ["Travel through Gili Islands", "Sun Deck seating"]
      }
    ],
    tips: [
      "Always drink bottled water (known as avoiding 'Bali Belly').",
      "Dress respectfully with a sarong when entering any Balinese Temple.",
      "Rent a scooter for fast travel, but only if you have an international license!"
    ]
  },
  {
    id: "new-york",
    name: "New York City",
    country: "United States",
    continent: "North America",
    image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=1200&q=80",
    description: "The Big Apple, featuring spectacular skyscrapers, Broadway lights, Central Park green space, and iconic neighborhoods.",
    bestTime: "September to November & June to August",
    currency: "USD ($)",
    tagline: "Explore the Empire City & Broadway Lights",
    places: [
      {
        id: "statue-of-liberty",
        name: "Statue of Liberty",
        image: "https://images.unsplash.com/photo-1605130284535-11dd9eedc58a?auto=format&fit=crop&w=600&q=80",
        description: "France's monumental copper gift to America, representing liberty and freedom on Liberty Island.",
        category: "Monument",
        duration: "3 Hours",
        arModel: "Liberty Torch Hologram",
        arScale: "1.2 1.2 1.2"
      },
      {
        id: "times-square",
        name: "Times Square",
        image: "https://images.unsplash.com/photo-1534430480872-3498386e7856?auto=format&fit=crop&w=600&q=80",
        description: "The high-voltage commercial center displaying endless digital screens and Broadway theatres.",
        category: "Square / Street",
        duration: "1 Hour",
        arModel: "Broadway Billboard Hologram",
        arScale: "1 1 1"
      },
      {
        id: "central-park",
        name: "Central Park",
        image: "https://images.unsplash.com/photo-1507608869274-d3177c8bb4c7?auto=format&fit=crop&w=600&q=80",
        description: "An expansive 843-acre urban oasis in the heart of Manhattan featuring lakes, woodlands, and zoo.",
        category: "Park",
        duration: "3 Hours",
        arModel: "Bow Bridge Hologram",
        arScale: "1.1 1.1 1.1"
      },
      {
        id: "empire-state",
        name: "Empire State Building",
        image: "https://images.unsplash.com/photo-1502104034360-73176bb1e92e?auto=format&fit=crop&w=600&q=80",
        description: "The historic 102-story Art Deco skyscraper providing breathtaking lookouts of Manhattan.",
        category: "Tower",
        duration: "2 Hours",
        arModel: "Empire Spire Hologram",
        arScale: "1.4 1.4 1.4"
      }
    ],
    hotels: {
      budget: [
        {
          name: "Pod 39 Hotel Murray Hill",
          rating: "4.3",
          pricePerNight: 85,
          image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=400&q=80",
          features: ["Compact Efficient Rooms", "Rooftop Brick Arch Cafe", "Playroom Lounge"]
        },
        {
          name: "Freehand New York",
          rating: "4.2",
          pricePerNight: 99,
          image: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=400&q=80",
          features: ["Artistic Interior Details", "Flatiron Location", "Weekly Live Events"]
        }
      ],
      midRange: [
        {
          name: "Arlo NoMad",
          rating: "4.5",
          pricePerNight: 230,
          image: "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=400&q=80",
          features: ["Breathtaking Floor-To-Ceiling Views", "Glass Floor Sky Deck", "Bespoke Cocktail Bar"]
        },
        {
          name: "CitizenM New York Times Square",
          rating: "4.6",
          pricePerNight: 260,
          image: "https://images.unsplash.com/photo-1568495248636-6432b97bd949?auto=format&fit=crop&w=400&q=80",
          features: ["iPad Room Automation", "Superfast Wifi", "Rooftop Observation deck"]
        }
      ],
      luxury: [
        {
          name: "The Plaza Hotel",
          rating: "4.9",
          pricePerNight: 850,
          image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=400&q=80",
          features: ["Historic Luxury Landmark", "Champagne Bar", "Gilded Gold Bathtubs"]
        },
        {
          name: "The Baccarat Hotel Manhattan",
          rating: "5.0",
          pricePerNight: 1200,
          image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=400&q=80",
          features: ["Sparkling Baccarat Crystals", "Grand Salon Fine Dining", "Spa de La Mer"]
        }
      ]
    },
    travelModes: [
      {
        type: "Flight",
        price: 490,
        duration: "6.5 Hours",
        frequency: "30+ Flights Daily",
        rating: "4.6/5",
        features: ["Arrives at JFK or LaGuardia", "Complimentary Wifi on select planes"]
      },
      {
        type: "Train (Amtrak Acela)",
        price: 90,
        duration: "3.2 Hours (from Boston)",
        frequency: "Hourly",
        rating: "4.7/5",
        features: ["Direct arrival at Moynihan Train Hall", "Quiet car seating available"]
      }
    ],
    tips: [
      "Use contactless payment (OMNY) directly at subway turnstiles.",
      "Broadway tickets are cheapest at the TKTS booth in Times Square on the day of show.",
      "Tipping of 18-20% is standard practice in all sit-down restaurants."
    ]
  },
  {
    id: "egypt",
    name: "Egypt",
    country: "Egypt",
    continent: "Africa",
    image: "https://images.unsplash.com/photo-1568322445389-f64ac2515020?auto=format&fit=crop&w=1200&q=80",
    description: "The land of the Pharaohs — home to ancient wonders like the Great Pyramids, Sphinx, Nile River cruises, and timeless desert landscapes.",
    bestTime: "October to April",
    currency: "EGP (£E)",
    tagline: "Unravel the Mysteries of the Ancient World",
    places: [
      {
        id: "great-pyramids",
        name: "Great Pyramids of Giza",
        image: "https://images.unsplash.com/photo-1568322445389-f64ac2515020?auto=format&fit=crop&w=600&q=80",
        description: "The last surviving wonder of the ancient world — towering limestone pyramids built as royal tombs over 4,500 years ago.",
        category: "Ancient Wonder",
        duration: "4 Hours"
      },
      {
        id: "sphinx",
        name: "The Great Sphinx",
        image: "https://images.unsplash.com/photo-1562679299-266edbefd6d7?auto=format&fit=crop&w=600&q=80",
        description: "A massive limestone statue with the body of a lion and the head of a pharaoh, guarding the Giza Plateau.",
        category: "Ancient Monument",
        duration: "1.5 Hours"
      },
      {
        id: "karnak-temple",
        name: "Karnak Temple Complex",
        image: "https://images.unsplash.com/photo-1553913861-c0fddf2619ee?auto=format&fit=crop&w=600&q=80",
        description: "The largest ancient religious complex in the world, dedicated to Amun-Ra and spanning over 2,000 years of construction.",
        category: "Temple",
        duration: "3 Hours"
      },
      {
        id: "valley-of-kings",
        name: "Valley of the Kings",
        image: "https://images.unsplash.com/photo-1551155375-5e0a2c5c0c7e?auto=format&fit=crop&w=600&q=80",
        description: "A royal necropolis where 63 tombs of pharaohs were carved into rock, including Tutankhamun's legendary burial chamber.",
        category: "Archaeological Site",
        duration: "3 Hours"
      }
    ],
    hotels: {
      budget: [
        {
          name: "Ati Hotel Giza",
          rating: "4.1",
          pricePerNight: 18,
          image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=400&q=80",
          features: ["Pyramid Views", "Free Wi-Fi", "Walking to Sphinx"]
        }
      ],
      midRange: [
        {
          name: "Marriott Mena House Cairo",
          rating: "4.7",
          pricePerNight: 130,
          image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80",
          features: ["Direct Pyramid Views", "Outdoor Pool", "Heritage Palace"]
        },
        {
          name: "Sofitel Winter Palace Luxor",
          rating: "4.6",
          pricePerNight: 110,
          image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=400&q=80",
          features: ["Historic Palace Hotel", "Nile River Views", "Vintage Gardens"]
        }
      ],
      luxury: [
        {
          name: "Four Seasons Cairo at Nile Plaza",
          rating: "4.9",
          pricePerNight: 420,
          image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=400&q=80",
          features: ["Nile River Panoramas", "Michelin Level Dining", "World Class Spa"]
        }
      ]
    },
    travelModes: [
      {
        type: "Flight to Cairo International",
        price: 370,
        duration: "5 Hours (1 Stop)",
        frequency: "12+ Flights Daily",
        rating: "4.6/5",
        features: ["Cairo Airport well connected", "Meals Included on Select Flights"]
      },
      {
        type: "Nile Cruise Ship",
        price: 220,
        duration: "4-7 Night Cruise",
        frequency: "Weekly Departures",
        rating: "4.8/5",
        features: ["Luxor to Aswan Route", "All inclusive Meals", "Guided Temple Tours"]
      }
    ],
    tips: [
      "Hire a licensed guide at the pyramids — unofficial 'helpers' may pressure you for tips.",
      "Dress modestly when visiting temples and mosques — shoulders and knees should be covered.",
      "Bargaining is expected at markets — start at 50% of the asking price."
    ]
  }
];
