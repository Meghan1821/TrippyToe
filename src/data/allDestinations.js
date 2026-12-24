/**
 * GLOBAL TOURISM PLACES — Full Database
 * Sourced from: global_tourism_places_master.txt
 * Coverage: 7 continent groups | 107 countries | 500+ destination clusters
 */

// ─────────────────────────────────────────────
// AFRICA
// ─────────────────────────────────────────────
export const africa = [
  {
    id: "egypt-cairo", name: "Cairo & Pyramids", country: "Egypt", continent: "Africa",
    image: "https://images.unsplash.com/photo-1568322445389-f64ac2515020?auto=format&fit=crop&w=1200&q=80",
    description: "Home to the last surviving wonder of the ancient world — the Great Pyramids of Giza, the Sphinx, and the Egyptian Museum.",
    bestTime: "October to April", currency: "EGP (£E)", tagline: "Unravel the Mysteries of the Ancient World",
    places: [
      { id: "pyramids-giza", name: "Pyramids of Giza", image: "https://images.unsplash.com/photo-1568322445389-f64ac2515020?auto=format&fit=crop&w=600&q=80", description: "The last surviving wonder of the ancient world.", category: "Ancient Wonder", duration: "4 Hours" },
      { id: "great-sphinx", name: "Great Sphinx", image: "https://images.unsplash.com/photo-1562679299-266edbefd6d7?auto=format&fit=crop&w=600&q=80", description: "Massive limestone statue guarding the Giza plateau.", category: "Monument", duration: "1.5 Hours" },
      { id: "egyptian-museum", name: "Egyptian Museum", image: "https://images.unsplash.com/photo-1553913861-c0fddf2619ee?auto=format&fit=crop&w=600&q=80", description: "World's greatest collection of ancient Egyptian antiquities.", category: "Museum", duration: "3 Hours" },
      { id: "khan-el-khalili", name: "Khan el-Khalili Bazaar", image: "https://images.unsplash.com/photo-1577948000111-9c970dfe3743?auto=format&fit=crop&w=600&q=80", description: "Iconic medieval Islamic market bustling with spices, crafts and gold.", category: "Market", duration: "2 Hours" },
    ],
    hotels: { budget: [{ name: "Pyramids Inn", rating: "4.0", pricePerNight: 18, image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=400&q=80", features: ["Pyramid Views", "Free Wi-Fi", "Local Breakfast"] }], midRange: [{ name: "Marriott Mena House Cairo", rating: "4.7", pricePerNight: 130, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80", features: ["Direct Pyramid Views", "Outdoor Pool", "Heritage Palace"] }], luxury: [{ name: "Four Seasons Cairo at Nile Plaza", rating: "4.9", pricePerNight: 420, image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=400&q=80", features: ["Nile River Panoramas", "Michelin Level Dining", "World Class Spa"] }] },
    travelModes: [{ type: "Flight to Cairo", price: 370, duration: "5 Hours", frequency: "12+ Daily", rating: "4.6/5", features: ["Well connected hub", "Multiple airlines"] }],
    tips: ["Hire a licensed guide — unofficial helpers will pressure you.", "Dress modestly at temples and mosques.", "Bargain at markets — start at 50% of asking price."]
  },
  {
    id: "egypt-luxor", name: "Luxor", country: "Egypt", continent: "Africa",
    image: "https://images.unsplash.com/photo-1553913861-c0fddf2619ee?auto=format&fit=crop&w=1200&q=80",
    description: "The world's greatest open-air museum, home to the Valley of the Kings, Karnak Temple, and Luxor Temple.",
    bestTime: "October to April", currency: "EGP (£E)", tagline: "Walk Among Pharaohs and Ancient Temples",
    places: [
      { id: "valley-of-kings-lux", name: "Valley of the Kings", image: "https://images.unsplash.com/photo-1551155375-5e0a2c5c0c7e?auto=format&fit=crop&w=600&q=80", description: "Royal necropolis with 63 carved tombs including Tutankhamun's.", category: "Archaeological Site", duration: "3 Hours" },
      { id: "karnak-temple-lux", name: "Karnak Temple Complex", image: "https://images.unsplash.com/photo-1553913861-c0fddf2619ee?auto=format&fit=crop&w=600&q=80", description: "The world's largest ancient religious complex.", category: "Temple", duration: "3 Hours" },
      { id: "luxor-temple-lux", name: "Luxor Temple", image: "https://images.unsplash.com/photo-1568322445389-f64ac2515020?auto=format&fit=crop&w=600&q=80", description: "Magnificent Nile-side temple dedicated to Amun, Mut and Khonsu.", category: "Temple", duration: "2 Hours" },
    ],
    hotels: { budget: [{ name: "Nile Valley Hotel", rating: "3.9", pricePerNight: 22, image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=400&q=80", features: ["Nile Views", "Rooftop Cafe", "Free Breakfast"] }], midRange: [{ name: "Sofitel Winter Palace Luxor", rating: "4.6", pricePerNight: 110, image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=400&q=80", features: ["Historic Palace Hotel", "Nile Views", "Vintage Gardens"] }], luxury: [{ name: "Al Moudira Hotel", rating: "4.8", pricePerNight: 260, image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=400&q=80", features: ["Domed Architecture", "Private Pool", "Lush Gardens"] }] },
    travelModes: [{ type: "Nile Cruise", price: 220, duration: "4-7 Nights", frequency: "Weekly", rating: "4.8/5", features: ["Luxor to Aswan", "All Inclusive", "Guided Tours"] }],
    tips: ["Take the dawn hot-air balloon over the Valley of the Kings.", "Book Valley tickets in advance — entry is limited.", "The Sound and Light show at Karnak is spectacular at night."]
  },
  {
    id: "morocco-marrakesh", name: "Marrakesh", country: "Morocco", continent: "Africa",
    image: "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?auto=format&fit=crop&w=1200&q=80",
    description: "The Red City — a vibrant medieval medina filled with souks, palaces, gardens and the legendary Jemaa el-Fnaa square.",
    bestTime: "March to May & September to November", currency: "MAD (د.م.)", tagline: "Get Lost in the Labyrinth of the Red City",
    places: [
      { id: "jemaa-el-fnaa", name: "Jemaa el-Fnaa Square", image: "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?auto=format&fit=crop&w=600&q=80", description: "The beating heart of Marrakesh — storytellers, musicians and food stalls.", category: "Square", duration: "2 Hours" },
      { id: "bahia-palace-marr", name: "Bahia Palace", image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=600&q=80", description: "A 19th-century palace of stunning Islamic architecture and lush courtyards.", category: "Palace", duration: "1.5 Hours" },
      { id: "majorelle-garden", name: "Majorelle Garden", image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=600&q=80", description: "Iconic cobalt-blue villa and exotic botanical garden owned by Yves Saint Laurent.", category: "Garden", duration: "1.5 Hours" },
    ],
    hotels: { budget: [{ name: "Riad Anyssates", rating: "4.3", pricePerNight: 35, image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=400&q=80", features: ["Medina Location", "Rooftop Terrace", "Traditional Breakfast"] }], midRange: [{ name: "La Mamounia Classic Wing", rating: "4.8", pricePerNight: 280, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80", features: ["Legendary Hotel", "Pool & Spa", "Garden Views"] }], luxury: [{ name: "La Mamounia Suite", rating: "5.0", pricePerNight: 800, image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=400&q=80", features: ["UNESCO Heritage Location", "Multiple Pools", "World Class Spa"] }] },
    travelModes: [{ type: "Flight to Marrakesh Menara", price: 320, duration: "4.5 Hours", frequency: "Daily", rating: "4.5/5", features: ["Direct connections from Europe", "Budget airlines available"] }],
    tips: ["Always negotiate at souks — it's expected.", "Hire a guide for the medina to avoid getting lost.", "Visit Jemaa el-Fnaa after sunset when the food stalls light up."]
  },
  {
    id: "south-africa-cape-town", name: "Cape Town", country: "South Africa", continent: "Africa",
    image: "https://images.unsplash.com/photo-1580060839134-75a5edca2e99?auto=format&fit=crop&w=1200&q=80",
    description: "The Mother City — Table Mountain backdrop, penguins at Boulders Beach, Robben Island, and the stunning Cape Peninsula.",
    bestTime: "October to April", currency: "ZAR (R)", tagline: "Where Mountains Meet the Ocean",
    places: [
      { id: "table-mountain", name: "Table Mountain", image: "https://images.unsplash.com/photo-1580060839134-75a5edca2e99?auto=format&fit=crop&w=600&q=80", description: "Iconic flat-topped mountain with panoramic views over Cape Town.", category: "Nature", duration: "3 Hours" },
      { id: "robben-island", name: "Robben Island", image: "https://images.unsplash.com/photo-1531572753322-ad063cecc140?auto=format&fit=crop&w=600&q=80", description: "Former prison where Nelson Mandela was held for 18 years.", category: "Historical Site", duration: "4 Hours" },
      { id: "boulders-beach", name: "Boulders Beach Penguins", image: "https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=600&q=80", description: "Famous African penguin colony near Simon's Town.", category: "Wildlife & Beach", duration: "2 Hours" },
      { id: "cape-point", name: "Cape Point", image: "https://images.unsplash.com/photo-1580060839134-75a5edca2e99?auto=format&fit=crop&w=600&q=80", description: "Dramatic headland at the tip of the Cape Peninsula.", category: "Nature", duration: "2 Hours" },
    ],
    hotels: { budget: [{ name: "Long Street Backpackers", rating: "4.2", pricePerNight: 20, image: "https://images.unsplash.com/photo-1529290130-4ca3753253ae?auto=format&fit=crop&w=400&q=80", features: ["Central Location", "Social Events", "Free Breakfast"] }], midRange: [{ name: "The Taj Cape Town", rating: "4.6", pricePerNight: 185, image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=400&q=80", features: ["Heritage Building", "Rooftop Bar", "City Centre"] }], luxury: [{ name: "One&Only Cape Town", rating: "4.9", pricePerNight: 650, image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=400&q=80", features: ["Marina Waterfront", "Private Island", "World Class Spa"] }] },
    travelModes: [{ type: "Flight to Cape Town International", price: 580, duration: "10+ Hours", frequency: "Daily", rating: "4.6/5", features: ["Well connected hub", "Multiple carriers"] }],
    tips: ["Book Table Mountain cable car in advance.", "Chapman's Peak drive is one of the world's most scenic.", "Braai (BBQ) culture is essential to experience."]
  },
  {
    id: "kenya-safari", name: "Maasai Mara & Nairobi", country: "Kenya", continent: "Africa",
    image: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=1200&q=80",
    description: "Witness the Great Migration and Africa's Big Five in one of the world's most legendary safari ecosystems.",
    bestTime: "July to October", currency: "KES (KSh)", tagline: "The Greatest Wildlife Show on Earth",
    places: [
      { id: "maasai-mara-reserve", name: "Maasai Mara Reserve", image: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=600&q=80", description: "World-renowned reserve home of the Great Wildebeest Migration.", category: "Safari", duration: "Full Day" },
      { id: "giraffe-centre", name: "Giraffe Centre Nairobi", image: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=600&q=80", description: "Get up close with endangered Rothschild giraffes.", category: "Wildlife", duration: "2 Hours" },
      { id: "nairobi-np", name: "Nairobi National Park", image: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=600&q=80", description: "Unique urban park with lions and rhinos against a city skyline.", category: "Safari", duration: "Half Day" },
    ],
    hotels: { budget: [{ name: "Ole Sereni Nairobi", rating: "4.1", pricePerNight: 55, image: "https://images.unsplash.com/photo-1529290130-4ca3753253ae?auto=format&fit=crop&w=400&q=80", features: ["Park Views", "Pool", "Free Wi-Fi"] }], midRange: [{ name: "Saruni Mara Camp", rating: "4.7", pricePerNight: 450, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80", features: ["Luxury Tents", "Private Safari", "All Inclusive"] }], luxury: [{ name: "Angama Mara", rating: "5.0", pricePerNight: 1200, image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=400&q=80", features: ["Out of Africa Views", "Infinity Pool", "Private Airstrip"] }] },
    travelModes: [{ type: "Flight to Nairobi JKIA", price: 580, duration: "8 Hours", frequency: "Daily", rating: "4.5/5", features: ["Major African hub", "Multiple connections"] }],
    tips: ["Book safari camps 6+ months ahead for Great Migration season.", "Pack layers — mornings in the Mara are cold.", "Carry USD for tipping guides."]
  },
  {
    id: "tanzania-safari", name: "Serengeti & Zanzibar", country: "Tanzania", continent: "Africa",
    image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1200&q=80",
    description: "The Serengeti hosts the Great Migration while Zanzibar's Stone Town and turquoise beaches offer the perfect escape.",
    bestTime: "June to September", currency: "TZS (TSh)", tagline: "Safari Meets Spice Island Paradise",
    places: [
      { id: "serengeti-plains", name: "Serengeti National Park", image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=600&q=80", description: "Over 3 million animals roam this legendary ecosystem.", category: "Safari", duration: "Full Day" },
      { id: "ngorongoro-crater", name: "Ngorongoro Crater", image: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=600&q=80", description: "Volcanic caldera hosting the world's densest population of wildlife.", category: "Safari", duration: "Full Day" },
      { id: "zanzibar-stone-town", name: "Stone Town Zanzibar", image: "https://images.unsplash.com/photo-1504432842672-1a79f78e4084?auto=format&fit=crop&w=600&q=80", description: "UNESCO World Heritage spice trading port with carved wooden doors.", category: "Heritage Town", duration: "Half Day" },
    ],
    hotels: { budget: [{ name: "Zanzibar Coffee House", rating: "4.3", pricePerNight: 30, image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=400&q=80", features: ["Stone Town Location", "Rooftop Cafe", "Historic Building"] }], midRange: [{ name: "Serengeti Safari Lodge", rating: "4.5", pricePerNight: 380, image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=400&q=80", features: ["Game Reserve", "All Inclusive", "Game Drives"] }], luxury: [{ name: "Four Seasons Serengeti", rating: "5.0", pricePerNight: 1500, image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=400&q=80", features: ["Infinity Pool Serengeti Views", "Private Safaris", "Butler Service"] }] },
    travelModes: [{ type: "Flight to Julius Nyerere International", price: 520, duration: "9 Hours", frequency: "Daily", rating: "4.5/5", features: ["Arusha connections", "Zanzibar ferry available"] }],
    tips: ["Combine Serengeti safari with Zanzibar beach — Tanzania's classic combo.", "Spice tours in Zanzibar are fascinating.", "Mt Kilimanjaro is a 7-8 day trek — prepare physically."]
  },
  {
    id: "mauritius", name: "Mauritius", country: "Mauritius", continent: "Africa",
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1200&q=80",
    description: "A tropical island paradise with lagoon beaches, coral reefs, lush sugar cane fields, and the seven-colored earths of Chamarel.",
    bestTime: "May to December", currency: "MUR (Rs)", tagline: "A Pearl in the Indian Ocean",
    places: [
      { id: "le-morne", name: "Le Morne Brabant", image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=600&q=80", description: "UNESCO World Heritage mountain surrounded by turquoise lagoon.", category: "Mountain & Beach", duration: "Half Day" },
      { id: "chamarel-earth", name: "Seven Coloured Earth Chamarel", image: "https://images.unsplash.com/photo-1501426026826-31c667bdf23d?auto=format&fit=crop&w=600&q=80", description: "Natural geological phenomenon with soil in seven distinct colors.", category: "Nature", duration: "2 Hours" },
      { id: "grand-baie", name: "Grand Baie Beach", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80", description: "Lively beach resort town with water sports, shopping and ocean views.", category: "Beach", duration: "Half Day" },
    ],
    hotels: { budget: [{ name: "La Palmeraie Boutique Hotel", rating: "4.2", pricePerNight: 55, image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=400&q=80", features: ["Pool", "Garden", "Free Breakfast"] }], midRange: [{ name: "Veranda Paul et Virginie", rating: "4.5", pricePerNight: 180, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80", features: ["Beachfront", "Lagoon Views", "Water Sports"] }], luxury: [{ name: "Four Seasons Resort Mauritius", rating: "4.9", pricePerNight: 780, image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=400&q=80", features: ["Private Beach", "Infinity Pool", "Spa"] }] },
    travelModes: [{ type: "Flight to Sir Seewoosagur Ramgoolam", price: 480, duration: "7 Hours", frequency: "Multiple Daily", rating: "4.6/5", features: ["Direct flights available", "Air Mauritius hub"] }],
    tips: ["Go dolphin watching at Tamarin Bay in the morning.", "Rent a car — it's the best way to explore the whole island.", "Try dholl puri — the island's most popular street food."]
  },
  {
    id: "seychelles", name: "Seychelles", country: "Seychelles", continent: "Africa",
    image: "https://images.unsplash.com/photo-1583212292454-1fe6229603b7?auto=format&fit=crop&w=1200&q=80",
    description: "The world's most exclusive island paradise — pristine granite boulders, coral atolls, vanilla farms, and the legendary Anse Source d'Argent.",
    bestTime: "April to May & October to November", currency: "SCR (Rs)", tagline: "The Most Beautiful Beaches on Earth",
    places: [
      { id: "anse-source-dargent", name: "Anse Source d'Argent", image: "https://images.unsplash.com/photo-1583212292454-1fe6229603b7?auto=format&fit=crop&w=600&q=80", description: "Consistently rated the world's most beautiful beach with giant granite boulders.", category: "Beach", duration: "Half Day" },
      { id: "vallee-de-mai", name: "Vallée de Mai", image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=600&q=80", description: "UNESCO forest home of the coco-de-mer palm and rare black parrot.", category: "UNESCO Nature", duration: "3 Hours" },
      { id: "anse-lazio", name: "Anse Lazio", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80", description: "One of the world's top beaches on Praslin island with excellent snorkeling.", category: "Beach", duration: "Half Day" },
    ],
    hotels: { budget: [{ name: "Chez Batista Villas", rating: "4.1", pricePerNight: 80, image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=400&q=80", features: ["Anse Takamaka", "Ocean Views", "Self Catering"] }], midRange: [{ name: "Constance Lemuria Praslin", rating: "4.7", pricePerNight: 620, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80", features: ["Private Beach", "3 Golf Holes", "Multiple Pools"] }], luxury: [{ name: "North Island Seychelles", rating: "5.0", pricePerNight: 3500, image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=400&q=80", features: ["Private Island", "Villa for Two", "Absolute Exclusivity"] }] },
    travelModes: [{ type: "Flight to Mahe International", price: 680, duration: "9 Hours", frequency: "Multiple Daily", rating: "4.7/5", features: ["Inter-island ferries", "Domestic Air Seychelles"] }],
    tips: ["Book the ferry from Mahe to Praslin for a day trip — beautiful views.", "Snorkeling off Anse Lazio offers incredible visibility.", "Seychelles is expensive — budget for a minimum of $200 per day."]
  },
  {
    id: "namibia", name: "Namibia", country: "Namibia", continent: "Africa",
    image: "https://images.unsplash.com/photo-1516912481808-3406841bd33c?auto=format&fit=crop&w=1200&q=80",
    description: "Africa's most extraordinary desert landscape — Sossusvlei's towering red dunes, Etosha's wildlife, and the Skeleton Coast's dramatic Atlantic shore.",
    bestTime: "May to October", currency: "NAD (N$)", tagline: "Africa's Desert Kingdom",
    places: [
      { id: "sossusvlei-dunes", name: "Sossusvlei & Deadvlei", image: "https://images.unsplash.com/photo-1516912481808-3406841bd33c?auto=format&fit=crop&w=600&q=80", description: "The world's highest sand dunes rising 300m above the white clay pan.", category: "Desert", duration: "Full Day" },
      { id: "etosha-np", name: "Etosha National Park", image: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=600&q=80", description: "Self-drive safari park centered around a massive salt pan.", category: "Safari", duration: "2 Days" },
      { id: "fish-river-canyon", name: "Fish River Canyon", image: "https://images.unsplash.com/photo-1474044159687-1ee9f3a51722?auto=format&fit=crop&w=600&q=80", description: "Africa's largest canyon and the world's second largest after the Grand Canyon.", category: "Natural Wonder", duration: "Half Day" },
    ],
    hotels: { budget: [{ name: "Chameleon Backpackers Windhoek", rating: "4.2", pricePerNight: 18, image: "https://images.unsplash.com/photo-1529290130-4ca3753253ae?auto=format&fit=crop&w=400&q=80", features: ["Social Atmosphere", "Pool", "Travel Desk"] }], midRange: [{ name: "Sossusvlei Desert Lodge", rating: "4.7", pricePerNight: 380, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80", features: ["Desert Setting", "Observatory", "Stargazing"] }], luxury: [{ name: "Little Kulala Lodge", rating: "4.9", pricePerNight: 850, image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=400&q=80", features: ["Dune Access", "Private Pool", "Butler Service"] }] },
    travelModes: [{ type: "Flight to Hosea Kutako Windhoek", price: 620, duration: "10 Hours", frequency: "Multiple Daily", rating: "4.5/5", features: ["Car rental essential", "Fly-in safaris available"] }],
    tips: ["Climb Dune 45 at sunrise — most spectacular light in Africa.", "Self-drive safaris in Namibia are safe and rewarding.", "The Milky Way in Namibia's dark skies is breathtaking."]
  },
];

// ─────────────────────────────────────────────
// ASIA
// ─────────────────────────────────────────────
export const asia = [
  {
    id: "india-delhi", name: "Delhi", country: "India", continent: "Asia",
    image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=1200&q=80",
    description: "India's capital — from the Mughal Red Fort and India Gate to Qutub Minar and the vibrant Chandni Chowk bazaar.",
    bestTime: "October to March", currency: "INR (₹)", tagline: "From Ancient Mughals to Modern India",
    places: [
      { id: "red-fort-delhi", name: "Red Fort", image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=600&q=80", description: "Magnificent Mughal fort — symbol of India's independence, a UNESCO World Heritage Site.", category: "Fort", duration: "2 Hours" },
      { id: "india-gate", name: "India Gate", image: "https://images.unsplash.com/photo-1597040663342-45b6af3d91a5?auto=format&fit=crop&w=600&q=80", description: "War memorial arch on Rajpath, illuminated magnificently at night.", category: "Monument", duration: "1 Hour" },
      { id: "qutub-minar", name: "Qutub Minar", image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=600&q=80", description: "The world's tallest brick minaret built in the 12th century.", category: "UNESCO Heritage", duration: "1.5 Hours" },
      { id: "humayuns-tomb", name: "Humayun's Tomb", image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=600&q=80", description: "Architectural precursor to the Taj Mahal — Mughal tomb in Persian gardens.", category: "UNESCO Heritage", duration: "2 Hours" },
    ],
    hotels: { budget: [{ name: "Bloomrooms New Delhi", rating: "4.2", pricePerNight: 25, image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=400&q=80", features: ["Karol Bagh", "Modern Design", "Free Wi-Fi"] }], midRange: [{ name: "The Lalit New Delhi", rating: "4.5", pricePerNight: 85, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80", features: ["Connaught Place", "Pool & Spa", "Multiple Restaurants"] }], luxury: [{ name: "The Oberoi New Delhi", rating: "4.9", pricePerNight: 380, image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=400&q=80", features: ["Iconic Location", "Award Winning Spa", "Rooftop Pool"] }] },
    travelModes: [{ type: "Flight to IGI Airport", price: 0, duration: "Hub city", frequency: "500+ Daily Flights", rating: "4.7/5", features: ["India's main hub", "Metro to city"] }],
    tips: ["Use the Delhi Metro — fast, cheap and goes everywhere.", "Chandni Chowk is best explored on a bicycle rickshaw.", "Negotiate auto-rickshaw price before getting in."]
  },
  {
    id: "india-jaipur", name: "Jaipur (Pink City)", country: "India", continent: "Asia",
    image: "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1200&q=80",
    description: "The Pink City of Rajasthan — royal forts, palaces, bazaars, and the UNESCO-listed Jantar Mantar observatory.",
    bestTime: "October to March", currency: "INR (₹)", tagline: "Walk Through India's Most Regal Pink City",
    places: [
      { id: "amber-fort-jai", name: "Amber Fort", image: "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=600&q=80", description: "Majestic hilltop fort with intricate mirror work and panoramic views.", category: "Fort", duration: "3 Hours" },
      { id: "hawa-mahal", name: "Hawa Mahal", image: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=600&q=80", description: "Palace of Winds — iconic five-storey honeycomb facade with 953 small windows.", category: "Palace", duration: "1 Hour" },
      { id: "city-palace-jaipur", name: "City Palace Jaipur", image: "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=600&q=80", description: "Royal complex blending Rajput, Mughal and European styles.", category: "Palace", duration: "2 Hours" },
      { id: "jantar-mantar-jai", name: "Jantar Mantar", image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=600&q=80", description: "UNESCO listed 18th century astronomical observatory.", category: "UNESCO Heritage", duration: "1 Hour" },
    ],
    hotels: { budget: [{ name: "Zostel Jaipur", rating: "4.4", pricePerNight: 10, image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=400&q=80", features: ["Pink City Centre", "Social Hostel", "Rooftop Cafe"] }], midRange: [{ name: "ITC Rajputana Jaipur", rating: "4.6", pricePerNight: 95, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80", features: ["Heritage Design", "Pool", "Traditional Cuisine"] }], luxury: [{ name: "Rambagh Palace", rating: "5.0", pricePerNight: 550, image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=400&q=80", features: ["Former Royal Residence", "Polo Lawn", "Butler Service"] }] },
    travelModes: [{ type: "Train from Delhi (Shatabdi)", price: 12, duration: "4.5 Hours", frequency: "Multiple Daily", rating: "4.6/5", features: ["Comfortable & scenic", "City centre station"] }],
    tips: ["Combine with Agra and Delhi for the Golden Triangle.", "Shop at Johari Bazaar for gemstones and Bapu Bazaar for textiles.", "Sunset from Nahargarh Fort is spectacular."]
  },
  {
    id: "india-varanasi", name: "Varanasi", country: "India", continent: "Asia",
    image: "https://images.unsplash.com/photo-1627938823193-fd13c1c867dd?auto=format&fit=crop&w=1200&q=80",
    description: "One of the world's oldest living cities — sacred Ganges ghats, ancient temples, boat rides at dawn, and the eternal Ganga Aarti.",
    bestTime: "October to March", currency: "INR (₹)", tagline: "Experience the Spiritual Soul of India",
    places: [
      { id: "dashashwamedh-ghat", name: "Dashashwamedh Ghat", image: "https://images.unsplash.com/photo-1627938823193-fd13c1c867dd?auto=format&fit=crop&w=600&q=80", description: "Main ghat on the Ganges — site of the spectacular nightly Ganga Aarti.", category: "Ghat", duration: "2 Hours" },
      { id: "kashi-vishwanath", name: "Kashi Vishwanath Temple", image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=600&q=80", description: "One of the holiest Hindu temples dedicated to Lord Shiva.", category: "Temple", duration: "1.5 Hours" },
      { id: "ganges-boat-ride", name: "Sunrise Ganges Boat Ride", image: "https://images.unsplash.com/photo-1571536802807-30451e3955d8?auto=format&fit=crop&w=600&q=80", description: "Watch dawn break over the ghats from a rowboat on the sacred Ganges.", category: "Experience", duration: "2 Hours" },
    ],
    hotels: { budget: [{ name: "Stops Hostel Varanasi", rating: "4.3", pricePerNight: 8, image: "https://images.unsplash.com/photo-1529290130-4ca3753253ae?auto=format&fit=crop&w=400&q=80", features: ["Ghat Views", "Rooftop", "Community Kitchen"] }], midRange: [{ name: "BrijRama Palace", rating: "4.7", pricePerNight: 180, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80", features: ["Ganges Facing", "Heritage Palace", "Ganga Aarti Views"] }], luxury: [{ name: "Taj Ganges Varanasi", rating: "4.9", pricePerNight: 280, image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=400&q=80", features: ["Lush Gardens", "Pool", "Temple City Access"] }] },
    travelModes: [{ type: "Train to Varanasi Junction", price: 8, duration: "8-13 Hours from Delhi", frequency: "Multiple Daily", rating: "4.4/5", features: ["Overnight sleeper available", "Budget friendly"] }],
    tips: ["Wake up before 5am for the most magical Ganges boat experience.", "Be respectful at burning ghats — photography is sensitive.", "Varanasi silk is famous — visit a weaver's workshop."]
  },
  {
    id: "india-kerala", name: "Kerala", country: "India", continent: "Asia",
    image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=80",
    description: "God's Own Country — lush backwaters, tea-draped hills of Munnar, ancient Ayurvedic retreats, and pristine beaches at Varkala.",
    bestTime: "October to February", currency: "INR (₹)", tagline: "Drift Through the Backwaters of God's Own Country",
    places: [
      { id: "alleppey-backwaters", name: "Alleppey Backwaters", image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=600&q=80", description: "Glide through canals on a traditional Kerala houseboat.", category: "Backwaters", duration: "Overnight" },
      { id: "munnar-tea", name: "Munnar Tea Hills", image: "https://images.unsplash.com/photo-1596895111956-bf1cf0599ce5?auto=format&fit=crop&w=600&q=80", description: "Rolling hills carpeted with emerald tea estates at 1,600m altitude.", category: "Nature", duration: "Full Day" },
      { id: "fort-kochi", name: "Fort Kochi", image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=600&q=80", description: "Historic colonial port with Chinese fishing nets and Portuguese churches.", category: "Heritage", duration: "Half Day" },
    ],
    hotels: { budget: [{ name: "Zostel Kochi", rating: "4.5", pricePerNight: 9, image: "https://images.unsplash.com/photo-1529290130-4ca3753253ae?auto=format&fit=crop&w=400&q=80", features: ["Fort Kochi", "Common Kitchen", "Social Events"] }], midRange: [{ name: "CGH Earth Brunton Boatyard", rating: "4.7", pricePerNight: 165, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80", features: ["Waterfront Heritage", "Pool", "Kerala Cuisine"] }], luxury: [{ name: "Kumarakom Lake Resort", rating: "5.0", pricePerNight: 480, image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=400&q=80", features: ["Lakeside Villas", "Infinity Pool", "Ayurveda Spa"] }] },
    travelModes: [{ type: "Flight to Kochi International", price: 65, duration: "2.5 Hours from Delhi", frequency: "Multiple Daily", rating: "4.7/5", features: ["India's first private airport", "Direct flights available"] }],
    tips: ["Book a houseboat in Alleppey a week ahead in high season.", "Kathakali performances are unmissable cultural experiences.", "Try the Kerala sadhya — vegetarian feast served on a banana leaf."]
  },
  {
    id: "india-kashmir", name: "Kashmir", country: "India", continent: "Asia",
    image: "https://images.unsplash.com/photo-1542202229-7d93c33f5d07?auto=format&fit=crop&w=1200&q=80",
    description: "Paradise on Earth — serene Dal Lake houseboats, snow-capped peaks, Gulmarg's ski slopes, and the fragrant saffron gardens of Pahalgam.",
    bestTime: "April to June & October to November", currency: "INR (₹)", tagline: "Heaven on Earth in the Himalayas",
    places: [
      { id: "dal-lake", name: "Dal Lake Srinagar", image: "https://images.unsplash.com/photo-1542202229-7d93c33f5d07?auto=format&fit=crop&w=600&q=80", description: "Iconic lake with shikara rides, floating markets, and historic houseboats.", category: "Lake", duration: "Half Day" },
      { id: "gulmarg-gondola", name: "Gulmarg Gondola", image: "https://images.unsplash.com/photo-1516912481808-3406841bd33c?auto=format&fit=crop&w=600&q=80", description: "World's highest gondola ride with stunning Himalayan views.", category: "Adventure", duration: "Full Day" },
      { id: "pahalgam-valley", name: "Pahalgam Valley", image: "https://images.unsplash.com/photo-1542202229-7d93c33f5d07?auto=format&fit=crop&w=600&q=80", description: "Stunning valley with meadows, pine forests and the Lidder River.", category: "Valley", duration: "Full Day" },
    ],
    hotels: { budget: [{ name: "Houseboat Naaz Kashmir", rating: "4.2", pricePerNight: 30, image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=400&q=80", features: ["Dal Lake", "Traditional Houseboat", "Included Meals"] }], midRange: [{ name: "The Lalit Grand Palace Srinagar", rating: "4.6", pricePerNight: 145, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80", features: ["Maharaja's Palace", "Dal Lake Views", "Heritage Gardens"] }], luxury: [{ name: "Vivanta Dal View Srinagar", rating: "4.8", pricePerNight: 220, image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=400&q=80", features: ["Dal Lake Panoramas", "Himalayan Views", "Spa"] }] },
    travelModes: [{ type: "Flight to Srinagar Airport", price: 45, duration: "1.5 Hours from Delhi", frequency: "Multiple Daily", rating: "4.5/5", features: ["Scenic mountain approach", "Quick connection from Delhi"] }],
    tips: ["Travel in groups and check advisories before your visit.", "A shikara sunrise ride on Dal Lake is unmissable.", "Kashmiri Rogan Josh and Yakhni are local culinary highlights."]
  },
  {
    id: "india-ladakh", name: "Ladakh", country: "India", continent: "Asia",
    image: "https://images.unsplash.com/photo-1516912481808-3406841bd33c?auto=format&fit=crop&w=1200&q=80",
    description: "The Land of High Passes — surreal moonscapes, turquoise Pangong Lake, ancient Buddhist monasteries, and Khardung La.",
    bestTime: "June to September", currency: "INR (₹)", tagline: "The Roof of the World Awaits",
    places: [
      { id: "pangong-lake-lad", name: "Pangong Lake", image: "https://images.unsplash.com/photo-1516912481808-3406841bd33c?auto=format&fit=crop&w=600&q=80", description: "Breathtaking high-altitude lake at 4,350m spanning India and China.", category: "Lake", duration: "Full Day" },
      { id: "thiksey-monastery", name: "Thiksey Monastery", image: "https://images.unsplash.com/photo-1542202229-7d93c33f5d07?auto=format&fit=crop&w=600&q=80", description: "12-storey monastery resembling Potala Palace with Himalayan views.", category: "Monastery", duration: "2 Hours" },
      { id: "nubra-valley", name: "Nubra Valley", image: "https://images.unsplash.com/photo-1516912481808-3406841bd33c?auto=format&fit=crop&w=600&q=80", description: "Cold desert valley with double-humped Bactrian camels.", category: "Valley", duration: "2 Days" },
    ],
    hotels: { budget: [{ name: "Stok Palace Heritage Guesthouse", rating: "4.1", pricePerNight: 22, image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=400&q=80", features: ["Himalayan Views", "Home Cooked Meals", "Cozy Rooms"] }], midRange: [{ name: "The Grand Dragon Ladakh", rating: "4.5", pricePerNight: 95, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80", features: ["Mountain Views", "Heated Rooms", "Leh Centre"] }], luxury: [{ name: "Chamba Camp Thiksey", rating: "4.8", pricePerNight: 480, image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=400&q=80", features: ["Luxury Tents", "Monastery Views", "Butler Service"] }] },
    travelModes: [{ type: "Flight to Leh Airport", price: 55, duration: "1.5 Hours from Delhi", frequency: "Multiple Daily", rating: "4.4/5", features: ["High altitude airport", "Acclimatize for 2 days on arrival"] }],
    tips: ["Acclimatize for 48 hours before strenuous activity — altitude sickness is real.", "An Inner Line Permit is required for certain areas.", "Rent a Royal Enfield motorcycle — the quintessential Ladakh experience."]
  },
  {
    id: "india-udaipur", name: "Udaipur", country: "India", continent: "Asia",
    image: "https://images.unsplash.com/photo-1615836245337-f5b9b2303f10?auto=format&fit=crop&w=1200&q=80",
    description: "The City of Lakes — romantic lakeside palaces, the stunning City Palace, and Lake Pichola with the island palace of Jag Mandir.",
    bestTime: "September to March", currency: "INR (₹)", tagline: "The Most Romantic City in India",
    places: [
      { id: "city-palace-udaipur", name: "City Palace Udaipur", image: "https://images.unsplash.com/photo-1615836245337-f5b9b2303f10?auto=format&fit=crop&w=600&q=80", description: "Rajasthan's largest palace complex overlooking Lake Pichola.", category: "Palace", duration: "3 Hours" },
      { id: "lake-pichola-udaipur", name: "Lake Pichola Boat Ride", image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=600&q=80", description: "Sunset boat ride with views of the Lake Palace and Jag Mandir island.", category: "Lake", duration: "1.5 Hours" },
      { id: "sajjangarh-udaipur", name: "Sajjangarh (Monsoon Palace)", image: "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=600&q=80", description: "Hilltop palace with panoramic views of the Aravalli hills at sunset.", category: "Palace", duration: "2 Hours" },
    ],
    hotels: { budget: [{ name: "Zostel Udaipur", rating: "4.4", pricePerNight: 10, image: "https://images.unsplash.com/photo-1529290130-4ca3753253ae?auto=format&fit=crop&w=400&q=80", features: ["Lake Views", "Rooftop Cafe", "Social Events"] }], midRange: [{ name: "Fateh Prakash Palace Hotel", rating: "4.6", pricePerNight: 135, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80", features: ["Lake Pichola Views", "Heritage Palace", "Crystal Gallery"] }], luxury: [{ name: "Taj Lake Palace", rating: "5.0", pricePerNight: 750, image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=400&q=80", features: ["Floating Island Palace", "Lake Views 360", "Multiple Restaurants"] }] },
    travelModes: [{ type: "Flight to Maharana Pratap Airport", price: 55, duration: "1.5 Hours from Delhi", frequency: "Multiple Daily", rating: "4.5/5", features: ["Small airport", "Taxis to city"] }],
    tips: ["Take the boat to Jag Mandir at sunset — the most romantic experience in India.", "The old city narrow lanes are best explored on foot or auto-rickshaw.", "Try laal maas (fiery Rajasthani mutton curry) at a rooftop restaurant."]
  },
  {
    id: "india-goa", name: "Goa", country: "India", continent: "Asia",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
    description: "India's coastal paradise — Portuguese heritage churches, golden beaches, spice plantations, and vibrant beach shacks.",
    bestTime: "November to February", currency: "INR (₹)", tagline: "Unwind along Scenic Coastlines and Old Towns",
    places: [
      { id: "calangute-beach", name: "Calangute Beach", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80", description: "The largest beach in North Goa with parasailing and water sports.", category: "Beach", duration: "3 Hours" },
      { id: "bom-jesus-basilica", name: "Basilica of Bom Jesus", image: "https://images.unsplash.com/photo-1478147427282-58a87a120781?auto=format&fit=crop&w=600&q=80", description: "UNESCO World Heritage site holding the remains of St. Francis Xavier.", category: "UNESCO Church", duration: "1.5 Hours" },
      { id: "dudhsagar-falls", name: "Dudhsagar Waterfalls", image: "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?auto=format&fit=crop&w=600&q=80", description: "A four-tiered waterfall on the Mandovi River surrounded by tropical forests.", category: "Waterfall", duration: "4 Hours" },
    ],
    hotels: { budget: [{ name: "Goa Backpackers Hostel Anjuna", rating: "4.4", pricePerNight: 10, image: "https://images.unsplash.com/photo-1529290130-4ca3753253ae?auto=format&fit=crop&w=400&q=80", features: ["Walk to Beach", "Weekly Beach BBQ", "Bicycle Rentals"] }], midRange: [{ name: "Fairfield by Marriott Goa Benaulim", rating: "4.6", pricePerNight: 80, image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=400&q=80", features: ["Outdoor Pool", "South Goa beaches", "Multi-cuisine Buffet"] }], luxury: [{ name: "Taj Exotica Resort & Spa Goa", rating: "4.9", pricePerNight: 280, image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=400&q=80", features: ["Mediterranean Style Villas", "Private Beachfront", "9-hole Golf course"] }] },
    travelModes: [{ type: "Flight to Dabolim / Mopa", price: 80, duration: "2.5 Hours from Delhi", frequency: "20+ Flights Daily", rating: "4.7/5", features: ["Direct Airport shuttle", "Scenic arrival"] }],
    tips: ["Rent a scooter for North/South Goa explorations but wear helmets.", "Taste local Goan fish curry at beach shacks.", "November to February is peak season — pre-book seaside lodgings."]
  },
  {
    id: "thailand-bangkok", name: "Bangkok", country: "Thailand", continent: "Asia",
    image: "https://images.unsplash.com/photo-1563492065599-3520f775eeed?auto=format&fit=crop&w=1200&q=80",
    description: "City of Angels — ornate temples, floating markets, vibrant street food, and sky-high rooftop bars along the Chao Phraya.",
    bestTime: "November to February", currency: "THB (฿)", tagline: "Where Ancient Temples Meet Neon Nights",
    places: [
      { id: "grand-palace-bkk", name: "Grand Palace", image: "https://images.unsplash.com/photo-1563492065599-3520f775eeed?auto=format&fit=crop&w=600&q=80", description: "Dazzling complex of royal halls and the Emerald Buddha temple.", category: "Palace & Temple", duration: "3 Hours" },
      { id: "wat-pho-bkk", name: "Wat Pho Reclining Buddha", image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=600&q=80", description: "46m long gilded Reclining Buddha — Thailand's most famous temple.", category: "Temple", duration: "1.5 Hours" },
      { id: "chatuchak-market", name: "Chatuchak Weekend Market", image: "https://images.unsplash.com/photo-1509392517070-8b97e2e62d76?auto=format&fit=crop&w=600&q=80", description: "The world's largest weekend market with 8,000+ stalls.", category: "Market", duration: "4 Hours" },
    ],
    hotels: { budget: [{ name: "Lub d Bangkok Siam", rating: "4.4", pricePerNight: 18, image: "https://images.unsplash.com/photo-1529290130-4ca3753253ae?auto=format&fit=crop&w=400&q=80", features: ["Central Siam", "Pool", "Social Bar"] }], midRange: [{ name: "Capella Bangkok", rating: "4.7", pricePerNight: 280, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80", features: ["Chao Phraya Views", "Infinity Pool", "Spa"] }], luxury: [{ name: "Mandarin Oriental Bangkok", rating: "4.9", pricePerNight: 750, image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=400&q=80", features: ["150yr Legacy Hotel", "River Views", "Multiple Michelin Dining"] }] },
    travelModes: [{ type: "Flight to Suvarnabhumi Airport", price: 220, duration: "4.5 Hours", frequency: "20+ Daily", rating: "4.7/5", features: ["Major ASEAN hub", "Budget flights available"] }],
    tips: ["Download Grab — cheaper than tuk-tuks.", "Dress modestly when visiting temples.", "Street food from vendors with long queues is always the best."]
  },
  {
    id: "thailand-phuket", name: "Phuket & Krabi", country: "Thailand", continent: "Asia",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1200&q=80",
    description: "Thailand's most stunning islands — Phuket's Patong nightlife, Krabi's Railay Beach limestone cliffs, and Phi Phi's famous Maya Bay.",
    bestTime: "November to April", currency: "THB (฿)", tagline: "Thailand's Island Paradise",
    places: [
      { id: "railay-beach", name: "Railay Beach Krabi", image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=600&q=80", description: "Dramatic limestone cliffs accessible only by boat — one of Thailand's most beautiful beaches.", category: "Beach", duration: "Full Day" },
      { id: "maya-bay", name: "Maya Bay Phi Phi", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80", description: "Famous beach from The Beach film — now protected with limited daily visitors.", category: "Beach", duration: "Half Day" },
      { id: "old-phuket-town", name: "Old Phuket Town", image: "https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?auto=format&fit=crop&w=600&q=80", description: "Charming Sino-Portuguese old town with colourful shophouses and vibrant street art.", category: "Heritage Town", duration: "Half Day" },
    ],
    hotels: { budget: [{ name: "Lub d Phuket Patong", rating: "4.3", pricePerNight: 22, image: "https://images.unsplash.com/photo-1529290130-4ca3753253ae?auto=format&fit=crop&w=400&q=80", features: ["Social Pool", "Walking Distance Patong", "Bar"] }], midRange: [{ name: "Sri Panwa Phuket", rating: "4.7", pricePerNight: 380, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80", features: ["Hillside Villas", "Infinity Pool", "360 Views"] }], luxury: [{ name: "Amanpuri Phuket", rating: "5.0", pricePerNight: 2000, image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=400&q=80", features: ["Private Beach", "Legendary Aman Property", "Thai Pavilions"] }] },
    travelModes: [{ type: "Flight to Phuket International", price: 180, duration: "3.5 Hours", frequency: "Multiple Daily", rating: "4.6/5", features: ["Budget airlines available", "Easy island connections"] }],
    tips: ["Rent a scooter to explore the island — but check your travel insurance.", "Book a speedboat to Phi Phi for a day trip — well worth it.", "Koh Lanta is a quieter, more laid-back alternative to Phuket."]
  },
  {
    id: "china-beijing", name: "Beijing", country: "China", continent: "Asia",
    image: "https://images.unsplash.com/photo-1508804052814-cd3ba865a116?auto=format&fit=crop&w=1200&q=80",
    description: "China's imperial capital — the Great Wall, Forbidden City, Temple of Heaven, and Hutong alleyways form an unmatched historical tapestry.",
    bestTime: "April to June & September to October", currency: "CNY (¥)", tagline: "Five Thousand Years of History in One City",
    places: [
      { id: "great-wall-bj", name: "Great Wall of China", image: "https://images.unsplash.com/photo-1508804052814-cd3ba865a116?auto=format&fit=crop&w=600&q=80", description: "The world's most iconic structure — visit Mutianyu or Badaling for best experience.", category: "UNESCO Wonder", duration: "Full Day" },
      { id: "forbidden-city", name: "Forbidden City", image: "https://images.unsplash.com/photo-1516912481808-3406841bd33c?auto=format&fit=crop&w=600&q=80", description: "The world's largest palace — home to 24 emperors with 9,000 rooms.", category: "UNESCO Heritage", duration: "4 Hours" },
      { id: "temple-of-heaven", name: "Temple of Heaven", image: "https://images.unsplash.com/photo-1542202229-7d93c33f5d07?auto=format&fit=crop&w=600&q=80", description: "Emperor's ceremonial complex with stunning circular Hall of Prayer.", category: "Temple", duration: "2.5 Hours" },
    ],
    hotels: { budget: [{ name: "Leo Hostel Beijing", rating: "4.3", pricePerNight: 15, image: "https://images.unsplash.com/photo-1529290130-4ca3753253ae?auto=format&fit=crop&w=400&q=80", features: ["Hutong Location", "Social Common Area", "Free Breakfast"] }], midRange: [{ name: "Beijing Hotel NUO", rating: "4.6", pricePerNight: 175, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80", features: ["Central Location", "Pool", "Chinese Design"] }], luxury: [{ name: "Aman at Summer Palace", rating: "5.0", pricePerNight: 1100, image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=400&q=80", features: ["Summer Palace Entrance", "Palatial Rooms", "Award Winning Spa"] }] },
    travelModes: [{ type: "Flight to Beijing Capital", price: 480, duration: "7 Hours", frequency: "Daily", rating: "4.6/5", features: ["Major Asian hub", "Bullet train to Shanghai"] }],
    tips: ["Download VPN before arriving — many Western apps are blocked.", "Get WeChat Pay — China is almost cashless.", "Visit Great Wall on a weekday to avoid massive crowds."]
  },
  {
    id: "uae-dubai", name: "Dubai", country: "UAE", continent: "Asia",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80",
    description: "The City of Superlatives — the world's tallest building, largest mall, and artificial islands rising from the Arabian Desert.",
    bestTime: "November to March", currency: "AED (د.إ)", tagline: "Where the Future is Already Here",
    places: [
      { id: "burj-khalifa", name: "Burj Khalifa", image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=600&q=80", description: "World's tallest building at 828m — observation deck offers surreal views.", category: "Skyscraper", duration: "2 Hours" },
      { id: "palm-jumeirah", name: "Palm Jumeirah", image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=600&q=80", description: "The world's largest man-made island with luxury hotels and Atlantis.", category: "Landmark", duration: "Half Day" },
      { id: "dubai-mall-dt", name: "Dubai Mall", image: "https://images.unsplash.com/photo-1509392517070-8b97e2e62d76?auto=format&fit=crop&w=600&q=80", description: "The world's largest mall with indoor ice rink, aquarium, and Dubai Fountain.", category: "Shopping & Entertainment", duration: "3 Hours" },
      { id: "museum-of-future", name: "Museum of the Future", image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=600&q=80", description: "The most beautiful building on Earth — a vision of humanity's future.", category: "Museum", duration: "2 Hours" },
    ],
    hotels: { budget: [{ name: "XVA Art Hotel Dubai", rating: "4.2", pricePerNight: 65, image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=400&q=80", features: ["Al Fahidi Heritage", "Art Gallery", "Courtyard Cafe"] }], midRange: [{ name: "Atlantis The Palm", rating: "4.7", pricePerNight: 350, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80", features: ["Private Beach", "Aquaventure Waterpark", "Marine Adventures"] }], luxury: [{ name: "Burj Al Arab", rating: "5.0+", pricePerNight: 1500, image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=400&q=80", features: ["World's Only 7-star Hotel", "Private Beach", "Helicopter Transfers"] }] },
    travelModes: [{ type: "Flight to Dubai International", price: 350, duration: "4 Hours", frequency: "100+ Daily", rating: "4.8/5", features: ["World's busiest airport", "Emirates hub"] }],
    tips: ["Visit the Dubai Fountain show at 8pm — it's free and spectacular.", "Dress modestly in old Dubai areas and malls.", "Desert safari at sunset is the quintessential Dubai experience."]
  },
  {
    id: "turkey-istanbul", name: "Istanbul", country: "Turkey", continent: "Asia/Europe",
    image: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=1200&q=80",
    description: "The city straddling two continents — Hagia Sophia, Blue Mosque, Grand Bazaar, and a Bosphorus dividing East and West.",
    bestTime: "April to May & September to October", currency: "TRY (₺)", tagline: "Where East Meets West Across Two Continents",
    places: [
      { id: "hagia-sophia", name: "Hagia Sophia", image: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=600&q=80", description: "1,500-year-old Byzantine cathedral turned mosque — one of history's greatest buildings.", category: "UNESCO Heritage", duration: "2 Hours" },
      { id: "blue-mosque", name: "Blue Mosque", image: "https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?auto=format&fit=crop&w=600&q=80", description: "Iconic Ottoman mosque with six minarets and stunning blue Iznik tile interior.", category: "Mosque", duration: "1.5 Hours" },
      { id: "grand-bazaar-ist", name: "Grand Bazaar", image: "https://images.unsplash.com/photo-1509392517070-8b97e2e62d76?auto=format&fit=crop&w=600&q=80", description: "One of the world's oldest and largest covered markets with 4,000+ shops.", category: "Market", duration: "3 Hours" },
      { id: "bosphorus-cruise", name: "Bosphorus Cruise", image: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=600&q=80", description: "Cruise the strait between Europe and Asia past Ottoman palaces.", category: "Experience", duration: "2.5 Hours" },
    ],
    hotels: { budget: [{ name: "SURA Design Hotel Sultanahmet", rating: "4.3", pricePerNight: 55, image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=400&q=80", features: ["Old Town Location", "Rooftop Sea Views", "Free Breakfast"] }], midRange: [{ name: "Pera Palace Hotel Istanbul", rating: "4.7", pricePerNight: 210, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80", features: ["Legendary Hotel", "Orient Express History", "Afternoon Tea"] }], luxury: [{ name: "Four Seasons Sultanahmet", rating: "4.9", pricePerNight: 680, image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=400&q=80", features: ["Inside a Former Prison", "Courtyard Pool", "Steps from Hagia Sophia"] }] },
    travelModes: [{ type: "Flight to Istanbul Airport", price: 380, duration: "5 Hours", frequency: "Multiple Daily", rating: "4.7/5", features: ["One of Europe's busiest airports", "Turkish Airlines hub"] }],
    tips: ["Get the Istanbulkart transport card for all public transport.", "Turkish tea and simit bread are the ultimate street food.", "Galata Tower at sunset offers the best panoramic city view."]
  },
  {
    id: "jordan-petra", name: "Petra & Wadi Rum", country: "Jordan", continent: "Asia",
    image: "https://images.unsplash.com/photo-1548786811-dd6e453ccca7?auto=format&fit=crop&w=1200&q=80",
    description: "The Rose-Red City of Petra — one of the world's greatest archaeological sites, with Wadi Rum's Mars-like red desert.",
    bestTime: "March to May & September to November", currency: "JOD (JD)", tagline: "The Rose-Red City Half as Old as Time",
    places: [
      { id: "petra-treasury", name: "The Treasury Al-Khazneh", image: "https://images.unsplash.com/photo-1548786811-dd6e453ccca7?auto=format&fit=crop&w=600&q=80", description: "Petra's iconic rose-red temple carved into sandstone cliffs — a true wonder.", category: "UNESCO Heritage", duration: "5 Hours" },
      { id: "wadi-rum-jordan", name: "Wadi Rum Desert", image: "https://images.unsplash.com/photo-1516912481808-3406841bd33c?auto=format&fit=crop&w=600&q=80", description: "Mars-like red desert used as film location for 'The Martian' — stunning stargazing.", category: "Desert", duration: "Overnight" },
      { id: "dead-sea", name: "Dead Sea", image: "https://images.unsplash.com/photo-1531572753322-ad063cecc140?auto=format&fit=crop&w=600&q=80", description: "Float effortlessly in the world's saltiest body of water.", category: "Natural Wonder", duration: "Half Day" },
    ],
    hotels: { budget: [{ name: "Rocky Mountain Hotel Petra", rating: "4.1", pricePerNight: 28, image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=400&q=80", features: ["Wadi Musa Location", "Petra Gate Access", "Free Breakfast"] }], midRange: [{ name: "Movenpick Resort Petra", rating: "4.5", pricePerNight: 135, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80", features: ["Steps from Petra", "Pool", "Jordan Valley Views"] }], luxury: [{ name: "Six Senses Shaharut", rating: "4.9", pricePerNight: 750, image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=400&q=80", features: ["Desert Landscape", "Infinity Pool", "Spa"] }] },
    travelModes: [{ type: "Flight to Queen Alia International Amman", price: 380, duration: "5 Hours", frequency: "Daily", rating: "4.6/5", features: ["Royal Jordanian flights", "Visa on arrival"] }],
    tips: ["Stay overnight in Petra — Petra by Night is magical.", "Jordan Pass includes visa + Petra entry — great value.", "Sleep under the stars in a Bedouin camp in Wadi Rum."]
  },
  {
    id: "japan-kyoto", name: "Kyoto", country: "Japan", continent: "Asia",
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=80",
    description: "Japan's ancient capital — Fushimi Inari's gates, golden Kinkaku-ji, geisha Gion district, and the Arashiyama bamboo grove.",
    bestTime: "March to May & October to November", currency: "JPY (¥)", tagline: "Japan's Timeless Ancient Capital",
    places: [
      { id: "fushimi-inari-ky", name: "Fushimi Inari Shrine", image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=600&q=80", description: "Thousands of vermillion torii gates winding up a sacred mountain.", category: "Shrine", duration: "3 Hours" },
      { id: "kinkakuji", name: "Kinkaku-ji Golden Pavilion", image: "https://images.unsplash.com/photo-1524413840807-0c3cb6fa808d?auto=format&fit=crop&w=600&q=80", description: "Zen Buddhist temple covered in gold leaf reflecting in a mirror pond.", category: "Temple", duration: "1.5 Hours" },
      { id: "arashiyama-bamboo", name: "Arashiyama Bamboo Grove", image: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=600&q=80", description: "Ethereal grove of towering bamboo — magical in early morning.", category: "Nature", duration: "2 Hours" },
      { id: "gion-district-ky", name: "Gion Geisha District", image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=600&q=80", description: "Kyoto's most famous geisha district with preserved wooden townhouses.", category: "Cultural District", duration: "2 Hours" },
    ],
    hotels: { budget: [{ name: "Kyoto Piece Hostel", rating: "4.5", pricePerNight: 30, image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=400&q=80", features: ["Central Location", "Social Common Area", "Bike Rental"] }], midRange: [{ name: "The Celestine Kyoto Gion", rating: "4.6", pricePerNight: 180, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80", features: ["Gion Location", "Onsen Bath", "Japanese Breakfast"] }], luxury: [{ name: "Suiran a Luxury Collection Resort", rating: "4.9", pricePerNight: 850, image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=400&q=80", features: ["Arashiyama Riverside", "Private Onsen", "Tatami Rooms"] }] },
    travelModes: [{ type: "Shinkansen from Tokyo", price: 75, duration: "2.5 Hours", frequency: "Every 10 mins", rating: "4.9/5", features: ["On-time guarantee", "Scenic Fuji views"] }],
    tips: ["Visit Fushimi Inari at 6am to have the famous gates to yourself.", "Book a kaiseki dinner experience a week in advance.", "Cherry blossom (late March) and autumn leaves (November) — book 6 months ahead."]
  },
  {
    id: "nepal-everest", name: "Kathmandu & Everest", country: "Nepal", continent: "Asia",
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80",
    description: "Kathmandu's UNESCO Durbar Squares and Boudhanath stupa lead to the ultimate adventure — trekking toward the world's highest peak.",
    bestTime: "March to May & October to November", currency: "NPR (Rs.)", tagline: "The Gateway to the Roof of the World",
    places: [
      { id: "boudhanath", name: "Boudhanath Stupa", image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=600&q=80", description: "One of the largest Buddhist stupas — UNESCO site draped in prayer flags.", category: "UNESCO Heritage", duration: "2 Hours" },
      { id: "pashupatinath", name: "Pashupatinath Temple", image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=600&q=80", description: "Nepal's holiest Hindu temple on the Bagmati River.", category: "Temple", duration: "2 Hours" },
      { id: "ebc-trek", name: "Everest Base Camp Trek", image: "https://images.unsplash.com/photo-1516912481808-3406841bd33c?auto=format&fit=crop&w=600&q=80", description: "The iconic 12-14 day trek to 5,364m through Sherpa villages and glaciers.", category: "Trekking", duration: "14 Days" },
    ],
    hotels: { budget: [{ name: "Zostel Kathmandu", rating: "4.4", pricePerNight: 7, image: "https://images.unsplash.com/photo-1529290130-4ca3753253ae?auto=format&fit=crop&w=400&q=80", features: ["Thamel Location", "Travel Support", "Community Kitchen"] }], midRange: [{ name: "Hotel Shanker Kathmandu", rating: "4.4", pricePerNight: 85, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80", features: ["Heritage Palace", "Pool", "Garden"] }], luxury: [{ name: "Dwarika's Hotel Kathmandu", rating: "4.9", pricePerNight: 380, image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=400&q=80", features: ["Living Heritage Museum", "Multiple Pools", "Spa"] }] },
    travelModes: [{ type: "Flight to Tribhuvan International", price: 320, duration: "5 Hours", frequency: "Multiple Daily", rating: "4.3/5", features: ["Himalayan approach", "Visa on arrival"] }],
    tips: ["Acclimatize in Namche Bazaar for 2 nights during the EBC trek.", "Travel insurance covering high-altitude trekking is essential.", "Pokhara paragliding over Annapurnas is a bucket list experience."]
  },
  {
    id: "singapore", name: "Singapore", country: "Singapore", continent: "Asia",
    image: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=1200&q=80",
    description: "The Lion City — futuristic Marina Bay supertrees meet ancient Chinatown temples and world-class hawker centre food.",
    bestTime: "February to April", currency: "SGD (S$)", tagline: "Asia's Cleanest, Greenest City-State",
    places: [
      { id: "gardens-by-bay", name: "Gardens by the Bay", image: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=600&q=80", description: "Stunning supertree grove and glass domes — Cloud Forest and Flower Dome.", category: "Gardens", duration: "3 Hours" },
      { id: "marina-bay-sands", name: "Marina Bay Sands", image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=600&q=80", description: "Iconic boat-shaped infinity pool resort with views of the entire skyline.", category: "Landmark", duration: "2 Hours" },
      { id: "sentosa", name: "Sentosa Island", image: "https://images.unsplash.com/photo-1509392517070-8b97e2e62d76?auto=format&fit=crop&w=600&q=80", description: "Resort island with Universal Studios, S.E.A. Aquarium, and beaches.", category: "Entertainment", duration: "Full Day" },
    ],
    hotels: { budget: [{ name: "Inn Crowd Hostel Singapore", rating: "4.4", pricePerNight: 28, image: "https://images.unsplash.com/photo-1529290130-4ca3753253ae?auto=format&fit=crop&w=400&q=80", features: ["Little India", "Social Common Area", "Free Breakfast"] }], midRange: [{ name: "Hotel Boss Singapore", rating: "4.3", pricePerNight: 95, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80", features: ["City View", "Pool", "MRT Access"] }], luxury: [{ name: "Marina Bay Sands Hotel", rating: "4.9", pricePerNight: 550, image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=400&q=80", features: ["Infinity Pool Skypark", "Casino", "Michelin Restaurants"] }] },
    travelModes: [{ type: "Flight to Changi Airport", price: 280, duration: "5 Hours", frequency: "Multiple Daily", rating: "5.0/5", features: ["World's best airport (9-time winner)", "Free city tours on layover"] }],
    tips: ["Eat at hawker centres like Maxwell — S$5-8 for world-class food.", "The MRT is cheap and covers the whole island.", "Visit the Jewel Changi waterfall even if not flying — it's stunning."]
  },
  {
    id: "maldives", name: "Maldives", country: "Maldives", continent: "Asia/Oceania",
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1200&q=80",
    description: "Earth's lowest country — infinite turquoise lagoons, overwater bungalows, whale shark encounters, and pristine coral reefs.",
    bestTime: "November to April", currency: "MVR (Rf)", tagline: "The Last Paradise on Earth",
    places: [
      { id: "overwater-villa", name: "Overwater Villa Experience", image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=600&q=80", description: "Luxury villa suspended above crystal-clear Indian Ocean lagoon.", category: "Luxury Stay", duration: "Multiple Nights" },
      { id: "coral-reef-snorkel", name: "Coral Reef Snorkeling", image: "https://images.unsplash.com/photo-1583212292454-1fe6229603b7?auto=format&fit=crop&w=600&q=80", description: "World's most pristine reefs with manta rays, whale sharks, and neon fish.", category: "Marine", duration: "Half Day" },
      { id: "bioluminescent-beach", name: "Bioluminescent Beach", image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=600&q=80", description: "Vaadhoo Island's famous glowing beach where the sea lights up blue at night.", category: "Natural Phenomenon", duration: "Evening" },
    ],
    hotels: { budget: [{ name: "Maafushi Island Guesthouse", rating: "4.2", pricePerNight: 65, image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=400&q=80", features: ["Local Island", "Bikini Beach", "Snorkeling Trips"] }], midRange: [{ name: "Cinnamon Velifushi Maldives", rating: "4.5", pricePerNight: 380, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80", features: ["Overwater Bungalows", "House Reef", "All Inclusive"] }], luxury: [{ name: "Soneva Fushi Maldives", rating: "5.0", pricePerNight: 2000, image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=400&q=80", features: ["Private Beach Villa", "Observatory", "Multiple Restaurants"] }] },
    travelModes: [{ type: "Flight to Male + Seaplane Transfer", price: 650, duration: "6 Hours + Seaplane", frequency: "Multiple Daily", rating: "4.8/5", features: ["Seaplane is part of the experience", "Transfers arranged by resorts"] }],
    tips: ["Go to a local island like Maafushi for a budget-friendly experience.", "Whale shark snorkeling at Hanifaru Bay is best May to November.", "Overwater bungalows are expensive but incomparable."]
  },
];

// ─────────────────────────────────────────────
// EUROPE
// ─────────────────────────────────────────────
export const europe = [
  {
    id: "france-paris", name: "Paris", country: "France", continent: "Europe",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80",
    description: "The City of Light — world-class art, fashion, gastronomy and iconic landmarks from the Eiffel Tower to Versailles.",
    bestTime: "April to October", currency: "EUR (€)", tagline: "Experience Romance, Art, and Gastronomy",
    places: [
      { id: "eiffel-tower-par", name: "Eiffel Tower", image: "https://images.unsplash.com/photo-1431274172761-fca41d930114?auto=format&fit=crop&w=600&q=80", description: "The iconic wrought-iron lattice tower on the Champ de Mars.", category: "Landmark", duration: "2-3 Hours" },
      { id: "louvre-museum", name: "Louvre Museum", image: "https://images.unsplash.com/photo-1567942585146-33d62b775db0?auto=format&fit=crop&w=600&q=80", description: "The world's largest art museum, home to the Mona Lisa and Venus de Milo.", category: "Museum", duration: "4 Hours" },
      { id: "notre-dame", name: "Notre-Dame Cathedral", image: "https://images.unsplash.com/photo-1478147427282-58a87a120781?auto=format&fit=crop&w=600&q=80", description: "A masterpiece of French Gothic architecture being restored after 2019 fire.", category: "Cathedral", duration: "1.5 Hours" },
      { id: "versailles", name: "Palace of Versailles", image: "https://images.unsplash.com/photo-1508873699372-7aeab60b44ab?auto=format&fit=crop&w=600&q=80", description: "The greatest palace in the world — 2,300 rooms and the Hall of Mirrors.", category: "UNESCO Palace", duration: "Full Day" },
    ],
    hotels: { budget: [{ name: "Generator Paris", rating: "4.0", pricePerNight: 45, image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=400&q=80", features: ["Social Rooftop Bar", "Shared Rooms", "Laundry"] }], midRange: [{ name: "Hotel Regina Louvre", rating: "4.6", pricePerNight: 210, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80", features: ["Near Louvre", "Elegant French Decor", "Bar & Tea Room"] }], luxury: [{ name: "The Ritz Paris", rating: "4.9", pricePerNight: 950, image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=400&q=80", features: ["Ultra-Luxury Suites", "Michelin-Starred Dining", "Heated Pool"] }] },
    travelModes: [{ type: "Flight to Charles de Gaulle", price: 480, duration: "5.5 Hours", frequency: "15+ Daily", rating: "4.7/5", features: ["Standard Baggage Included", "Onboard Meals"] }],
    tips: ["Buy the Paris Museum Pass to skip long queues.", "Validate metro tickets to avoid hefty fines.", "Learn basic greetings like Bonjour and Merci — locals appreciate it."]
  },
  {
    id: "italy-rome", name: "Rome", country: "Italy", continent: "Europe",
    image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=1200&q=80",
    description: "The Eternal City — Colosseum, Vatican, Trevi Fountain, Pantheon and ancient streets at the centre of world history for 2,000 years.",
    bestTime: "April to June & September to October", currency: "EUR (€)", tagline: "All Roads Lead to Rome",
    places: [
      { id: "colosseum-rome", name: "Colosseum", image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=600&q=80", description: "The world's greatest amphitheatre hosting gladiatorial combat for 50,000 spectators.", category: "UNESCO Heritage", duration: "3 Hours" },
      { id: "vatican-sistine", name: "Vatican Museums & Sistine Chapel", image: "https://images.unsplash.com/photo-1541963463532-d68292c34b19?auto=format&fit=crop&w=600&q=80", description: "Michelangelo's breathtaking Sistine Chapel ceiling inside the world's most visited museum.", category: "Museum & Art", duration: "4 Hours" },
      { id: "trevi-fountain", name: "Trevi Fountain", image: "https://images.unsplash.com/photo-1555992336-03a23c7b20ee?auto=format&fit=crop&w=600&q=80", description: "Rome's most spectacular baroque fountain — toss a coin to return to Rome.", category: "Landmark", duration: "30 Mins" },
      { id: "pantheon-rome", name: "Pantheon", image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=600&q=80", description: "The best preserved ancient Roman building with a perfect dome oculus.", category: "Ancient Monument", duration: "1 Hour" },
    ],
    hotels: { budget: [{ name: "The Beehive Rome", rating: "4.3", pricePerNight: 28, image: "https://images.unsplash.com/photo-1529290130-4ca3753253ae?auto=format&fit=crop&w=400&q=80", features: ["Termini Location", "Garden", "Organic Cafe"] }], midRange: [{ name: "Hotel Raphael Rome", rating: "4.6", pricePerNight: 260, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80", features: ["Piazza Navona", "Rooftop Views", "Ivy-Covered Facade"] }], luxury: [{ name: "Hotel de Russie Rome", rating: "4.9", pricePerNight: 850, image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=400&q=80", features: ["Terraced Garden", "Spanish Steps Access", "Spa"] }] },
    travelModes: [{ type: "Flight to Fiumicino FCO", price: 320, duration: "4.5 Hours", frequency: "Multiple Daily", rating: "4.7/5", features: ["Train to city centre", "Budget options available"] }],
    tips: ["Book Vatican Museums online — skip the 2-hour queues.", "Many Rome sights like Pantheon and Spanish Steps are FREE.", "Romans eat dinner late at 8-9pm — earlier restaurants are tourist traps."]
  },
  {
    id: "italy-venice", name: "Venice", country: "Italy", continent: "Europe",
    image: "https://images.unsplash.com/photo-1534113414509-0eec2bfb493f?auto=format&fit=crop&w=1200&q=80",
    description: "La Serenissima — a city built on water with no roads, just 150 canals, 400 bridges, gondolas and St Mark's Square.",
    bestTime: "April to June & September to October", currency: "EUR (€)", tagline: "The Floating City of Canals and Gondolas",
    places: [
      { id: "st-marks-venice", name: "St Mark's Square & Basilica", image: "https://images.unsplash.com/photo-1534113414509-0eec2bfb493f?auto=format&fit=crop&w=600&q=80", description: "Venice's magnificent central piazza with Byzantine basilica and Doge's Palace.", category: "UNESCO Heritage", duration: "3 Hours" },
      { id: "grand-canal-venice", name: "Grand Canal Vaporetto", image: "https://images.unsplash.com/photo-1555992336-03a23c7b20ee?auto=format&fit=crop&w=600&q=80", description: "Take vaporetto line 1 down the Grand Canal for the world's most scenic city ride.", category: "Experience", duration: "1 Hour" },
      { id: "rialto-bridge", name: "Rialto Bridge & Market", image: "https://images.unsplash.com/photo-1534113414509-0eec2bfb493f?auto=format&fit=crop&w=600&q=80", description: "Venice's oldest bridge spanning the Grand Canal, surrounded by fish markets.", category: "Landmark", duration: "1.5 Hours" },
    ],
    hotels: { budget: [{ name: "Generator Hostel Venice", rating: "4.2", pricePerNight: 35, image: "https://images.unsplash.com/photo-1529290130-4ca3753253ae?auto=format&fit=crop&w=400&q=80", features: ["Social Atmosphere", "Bar", "Canal View Terrace"] }], midRange: [{ name: "Ca' Sagredo Hotel", rating: "4.6", pricePerNight: 290, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80", features: ["Grand Canal Views", "Frescoed Ceilings", "Restaurant"] }], luxury: [{ name: "The Gritti Palace Venice", rating: "4.9", pricePerNight: 1100, image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=400&q=80", features: ["Grand Canal Terrace", "Historic Palace", "Luxury Suites"] }] },
    travelModes: [{ type: "Train to Venezia Santa Lucia", price: 35, duration: "2.5 Hours from Milan", frequency: "Hourly", rating: "4.8/5", features: ["City centre station", "No car access to Venice"] }],
    tips: ["Buy a multi-day vaporetto pass — cheaper than single rides.", "Walk across Rialto at 7am before crowds arrive.", "Day-trip to Burano (colourful houses) and Murano (glass-blowing) by ferry."]
  },
  {
    id: "spain-barcelona", name: "Barcelona", country: "Spain", continent: "Europe",
    image: "https://images.unsplash.com/photo-1583422409516-2895a77efded?auto=format&fit=crop&w=1200&q=80",
    description: "Gaudi's architectural city by the Mediterranean — Sagrada Familia, Park Guell, Gothic Quarter tapas bars, and beautiful beaches.",
    bestTime: "May to June & September to October", currency: "EUR (€)", tagline: "Architecture, Beach and Tapas in Catalonia",
    places: [
      { id: "sagrada-familia", name: "Sagrada Familia", image: "https://images.unsplash.com/photo-1583422409516-2895a77efded?auto=format&fit=crop&w=600&q=80", description: "Gaudi's unfinished masterpiece — UNESCO basilica under construction since 1882.", category: "UNESCO Architecture", duration: "2.5 Hours" },
      { id: "park-guell-bcn", name: "Park Guell", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=600&q=80", description: "Gaudi's whimsical public park with mosaic terraces and city panoramas.", category: "Park & Art", duration: "2 Hours" },
      { id: "gothic-quarter", name: "Gothic Quarter", image: "https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?auto=format&fit=crop&w=600&q=80", description: "Medieval maze with Barcelona Cathedral, Roman ruins and tapas bars.", category: "Historic Quarter", duration: "3 Hours" },
    ],
    hotels: { budget: [{ name: "Generator Barcelona", rating: "4.3", pricePerNight: 25, image: "https://images.unsplash.com/photo-1529290130-4ca3753253ae?auto=format&fit=crop&w=400&q=80", features: ["Gracia District", "Rooftop Bar", "Social Events"] }], midRange: [{ name: "Hotel Arts Barcelona", rating: "4.7", pricePerNight: 310, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80", features: ["Beachfront", "Infinity Pool", "Michelin Restaurant"] }], luxury: [{ name: "W Barcelona", rating: "4.8", pricePerNight: 480, image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=400&q=80", features: ["Sail Shape Tower", "Beach Club", "Rooftop Bar"] }] },
    travelModes: [{ type: "Flight to Barcelona El Prat", price: 280, duration: "4 Hours", frequency: "Multiple Daily", rating: "4.7/5", features: ["Budget flights from across Europe", "Metro to city"] }],
    tips: ["Book Sagrada Familia tickets 2+ weeks ahead — it sells out.", "Head to La Barceloneta beach in the morning — afternoons get extremely crowded.", "The 10-trip metro card (T-Casual) is cheapest for public transport."]
  },
  {
    id: "uk-london", name: "London", country: "United Kingdom", continent: "Europe",
    image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1200&q=80",
    description: "The world's most visited city — Big Ben, Tower of London, Buckingham Palace, world-class museums and incredible global food.",
    bestTime: "May to September", currency: "GBP (£)", tagline: "Where History Meets Global Culture",
    places: [
      { id: "tower-of-london", name: "Tower of London", image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=600&q=80", description: "1,000-year-old royal fortress housing the Crown Jewels and Beefeaters.", category: "UNESCO Heritage", duration: "3 Hours" },
      { id: "british-museum", name: "British Museum", image: "https://images.unsplash.com/photo-1550340499-a6c60fc8287c?auto=format&fit=crop&w=600&q=80", description: "Free entry to 8 million objects spanning 2 million years — Rosetta Stone and Elgin Marbles.", category: "Museum", duration: "4 Hours" },
      { id: "buckingham-palace", name: "Buckingham Palace", image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=600&q=80", description: "The King's official London residence — watch the Changing of the Guard.", category: "Royal Palace", duration: "1.5 Hours" },
    ],
    hotels: { budget: [{ name: "Generator London", rating: "4.3", pricePerNight: 35, image: "https://images.unsplash.com/photo-1529290130-4ca3753253ae?auto=format&fit=crop&w=400&q=80", features: ["Bloomsbury", "Social Bar", "Events"] }], midRange: [{ name: "The Ned London", rating: "4.7", pricePerNight: 350, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80", features: ["Bank/City Location", "8 Restaurants", "Pool & Spa"] }], luxury: [{ name: "The Savoy London", rating: "4.9", pricePerNight: 950, image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=400&q=80", features: ["Thames Views", "140yr Legacy Hotel", "Afternoon Tea"] }] },
    travelModes: [{ type: "Flight to Heathrow LHR", price: 350, duration: "5.5 Hours", frequency: "100+ Daily", rating: "4.6/5", features: ["World's busiest international airport", "Elizabeth Line to central London"] }],
    tips: ["Many of London's greatest museums are FREE — British Museum, Natural History Museum, Tate Modern.", "Get an Oyster card or use contactless on the Underground.", "Borough Market on Saturday morning is London's best food experience."]
  },
  {
    id: "greece-santorini", name: "Santorini", country: "Greece", continent: "Europe",
    image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1200&q=80",
    description: "Greece's volcanic caldera island — white-washed Cycladic architecture, blue-domed churches, epic Aegean sunsets from Oia.",
    bestTime: "April to October", currency: "EUR (€)", tagline: "The Most Dramatic Sunset in Europe",
    places: [
      { id: "oia-sunset", name: "Oia Village & Sunset", image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=600&q=80", description: "The world's most photographed sunset over the caldera from Oia's windmills.", category: "Village & View", duration: "3 Hours" },
      { id: "fira-caldera", name: "Fira Caldera Walk", image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=600&q=80", description: "Spectacular clifftop path from Fira to Oia above the ancient volcanic caldera.", category: "Hiking", duration: "4 Hours" },
      { id: "akrotiri-san", name: "Akrotiri Archaeological Site", image: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=600&q=80", description: "The Minoan Pompeii — Bronze Age city buried under volcanic ash 3,500 years ago.", category: "Archaeological Site", duration: "2 Hours" },
    ],
    hotels: { budget: [{ name: "Youth Hostel Anna Santorini", rating: "3.9", pricePerNight: 25, image: "https://images.unsplash.com/photo-1529290130-4ca3753253ae?auto=format&fit=crop&w=400&q=80", features: ["Fira Location", "Social Events", "Pool"] }], midRange: [{ name: "Canaves Oia Boutique Hotel", rating: "4.7", pricePerNight: 380, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80", features: ["Caldera Views", "Infinity Pool", "Breakfast Included"] }], luxury: [{ name: "Grace Hotel Santorini", rating: "4.9", pricePerNight: 900, image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=400&q=80", features: ["Champagne Pool", "Private Plunge Pools", "Caldera Suite Views"] }] },
    travelModes: [{ type: "Flight to Santorini Thira Airport", price: 380, duration: "5 Hours", frequency: "Multiple Daily (summer)", rating: "4.5/5", features: ["Ferry from Athens also popular", "Seasonal schedules"] }],
    tips: ["Arrive at the Oia sunset spot 2 hours early — it gets incredibly crowded.", "Hire an ATV to explore the island — cheapest and most fun.", "Red Beach and Perissa (black sand) are beautiful but less visited."]
  },
  {
    id: "portugal-lisbon", name: "Lisbon", country: "Portugal", continent: "Europe",
    image: "https://images.unsplash.com/photo-1513735492246-483525079686?auto=format&fit=crop&w=1200&q=80",
    description: "Europe's oldest capital — Belem's Tower, Alfama fado district, yellow trams up steep hills, and the world's best pastel de nata.",
    bestTime: "March to May & September to October", currency: "EUR (€)", tagline: "Seven Hills, Fado Music, and Pastel de Nata",
    places: [
      { id: "belem-tower-lis", name: "Belem Tower", image: "https://images.unsplash.com/photo-1513735492246-483525079686?auto=format&fit=crop&w=600&q=80", description: "16th century Manueline fortress — starting point of Portugal's Age of Discovery.", category: "UNESCO Monument", duration: "1.5 Hours" },
      { id: "alfama-fado", name: "Alfama & Fado Night", image: "https://images.unsplash.com/photo-1555992336-03a23c7b20ee?auto=format&fit=crop&w=600&q=80", description: "Lisbon's oldest Moorish quarter with castle views and soulful fado music.", category: "Cultural District", duration: "Evening" },
      { id: "jeronimos", name: "Jeronimos Monastery", image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=600&q=80", description: "UNESCO Manueline masterpiece where Vasco da Gama is buried.", category: "UNESCO Heritage", duration: "2 Hours" },
    ],
    hotels: { budget: [{ name: "Yes! Lisbon Hostel", rating: "4.5", pricePerNight: 20, image: "https://images.unsplash.com/photo-1529290130-4ca3753253ae?auto=format&fit=crop&w=400&q=80", features: ["Marques de Pombal", "Rooftop Bar", "Social Events"] }], midRange: [{ name: "Bairro Alto Hotel", rating: "4.7", pricePerNight: 280, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80", features: ["Rooftop Bar", "City Views", "Boutique Design"] }], luxury: [{ name: "Bela Vista Hotel", rating: "4.9", pricePerNight: 680, image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=400&q=80", features: ["Historic Mansion", "Michelin Restaurant", "Sea Views"] }] },
    travelModes: [{ type: "Flight to Lisbon Humberto Delgado", price: 290, duration: "4 Hours", frequency: "Multiple Daily", rating: "4.6/5", features: ["Budget flights from across Europe", "Metro to centre"] }],
    tips: ["Take Tram 28 through Alfama — most scenic tram ride in Europe.", "Go to Pasteis de Belem bakery — queue is worth it.", "Sintra is 40 minutes by train — absolutely worth a day trip."]
  },
  {
    id: "iceland", name: "Iceland", country: "Iceland", continent: "Europe",
    image: "https://images.unsplash.com/photo-1533240332313-0db49b459ad6?auto=format&fit=crop&w=1200&q=80",
    description: "Land of Fire and Ice — Northern Lights, geysers, glacial lagoons, volcanic landscapes, and the Golden Circle.",
    bestTime: "June to August (midnight sun) & October to March (Northern Lights)", currency: "ISK (kr)", tagline: "Where Northern Lights Dance Over Glaciers",
    places: [
      { id: "northern-lights-ice", name: "Northern Lights", image: "https://images.unsplash.com/photo-1533240332313-0db49b459ad6?auto=format&fit=crop&w=600&q=80", description: "Green, purple and blue auroras dancing across Iceland's skies.", category: "Natural Phenomenon", duration: "Evening" },
      { id: "golden-circle", name: "Golden Circle", image: "https://images.unsplash.com/photo-1516912481808-3406841bd33c?auto=format&fit=crop&w=600&q=80", description: "Thingvellir tectonic plates, Geysir erupting every 8 minutes, and Gullfoss waterfall.", category: "Natural Route", duration: "Full Day" },
      { id: "jokulsarlon", name: "Jokulsarlon Glacier Lagoon", image: "https://images.unsplash.com/photo-1533240332313-0db49b459ad6?auto=format&fit=crop&w=600&q=80", description: "Floating blue and white icebergs drifting in a lagoon from Vatnajokull glacier.", category: "Glacier", duration: "2 Hours" },
      { id: "blue-lagoon", name: "Blue Lagoon Geothermal Spa", image: "https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&w=600&q=80", description: "Milky-blue geothermal spa at 38 degrees with silica mud masks.", category: "Spa", duration: "3 Hours" },
    ],
    hotels: { budget: [{ name: "KEX Hostel Reykjavik", rating: "4.4", pricePerNight: 40, image: "https://images.unsplash.com/photo-1529290130-4ca3753253ae?auto=format&fit=crop&w=400&q=80", features: ["Social Atmosphere", "Bar & Restaurant", "Central"] }], midRange: [{ name: "ION Adventure Hotel", rating: "4.6", pricePerNight: 310, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80", features: ["Northern Lights Viewing", "Geothermal Pool", "Nature Setting"] }], luxury: [{ name: "The Retreat at Blue Lagoon", rating: "4.9", pricePerNight: 1200, image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=400&q=80", features: ["Private Lagoon Access", "Michelin Restaurant", "Spa"] }] },
    travelModes: [{ type: "Flight to Keflavik International", price: 480, duration: "6 Hours", frequency: "Multiple Daily", rating: "4.7/5", features: ["Icelandair hub", "45 min to Reykjavik by bus"] }],
    tips: ["Book Blue Lagoon minimum 2 months ahead — it sells out completely.", "Rent a car to explore — Iceland's Ring Road is one of the world's great drives.", "Northern Lights only visible October to March in clear dark skies."]
  },
  {
    id: "norway-fjords", name: "Norwegian Fjords", country: "Norway", continent: "Europe",
    image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1200&q=80",
    description: "Norway's majestic fjords, Bergen's colourful Bryggen wharf, Tromso's Northern Lights, and Lofoten's dramatic fishing villages.",
    bestTime: "June to August & October to March", currency: "NOK (kr)", tagline: "Dramatic Fjords and the Arctic Circle",
    places: [
      { id: "geirangerfjord", name: "Geirangerfjord", image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=600&q=80", description: "UNESCO World Heritage fjord — 15km of emerald-green water flanked by waterfalls.", category: "Natural Wonder", duration: "Full Day" },
      { id: "bergen-bryggen", name: "Bergen & Bryggen Wharf", image: "https://images.unsplash.com/photo-1529922037651-01f17e2c2d36?auto=format&fit=crop&w=600&q=80", description: "Colourful wooden Hanseatic merchant buildings along Bergen's historic wharf.", category: "UNESCO Heritage", duration: "Half Day" },
      { id: "lofoten-islands", name: "Lofoten Islands", image: "https://images.unsplash.com/photo-1516912481808-3406841bd33c?auto=format&fit=crop&w=600&q=80", description: "Dramatic Arctic islands with red fishing huts, midnight sun and volcanic peaks.", category: "Islands", duration: "3 Days" },
    ],
    hotels: { budget: [{ name: "Marken Hostel Bergen", rating: "4.3", pricePerNight: 35, image: "https://images.unsplash.com/photo-1529290130-4ca3753253ae?auto=format&fit=crop&w=400&q=80", features: ["City Centre", "Mountain Access", "Social Kitchen"] }], midRange: [{ name: "Union Oye Luxury Hotel", rating: "4.7", pricePerNight: 380, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80", features: ["Historic Royal Fjord Hotel", "Gourmet Dining", "Boat Trips"] }], luxury: [{ name: "Juvet Landscape Hotel", rating: "4.9", pricePerNight: 750, image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=400&q=80", features: ["Floor-to-Ceiling Fjord Views", "Minimalist Design", "Nature Immersion"] }] },
    travelModes: [{ type: "Flight to Bergen Flesland or Oslo", price: 420, duration: "5 Hours", frequency: "Multiple Daily", rating: "4.6/5", features: ["Bergen Airport connections", "Scenic train options"] }],
    tips: ["Take the Bergen Railway from Oslo — one of the world's most scenic train journeys.", "The Norway in a Nutshell tour covers best fjord scenery in one day.", "Norway is expensive — budget EUR 100+ per day for food and transport."]
  },
  {
    id: "czechia-prague", name: "Prague", country: "Czechia", continent: "Europe",
    image: "https://images.unsplash.com/photo-1519677100203-a0e668c92439?auto=format&fit=crop&w=1200&q=80",
    description: "The City of a Hundred Spires — Charles Bridge, Prague Castle, Old Town Astronomical Clock, and Europe's most beautiful medieval centre.",
    bestTime: "April to May & September to October", currency: "CZK (Kc)", tagline: "The Most Beautiful Medieval City in Europe",
    places: [
      { id: "charles-bridge", name: "Charles Bridge", image: "https://images.unsplash.com/photo-1519677100203-a0e668c92439?auto=format&fit=crop&w=600&q=80", description: "14th century Gothic bridge decorated with 30 baroque statues spanning the Vltava.", category: "UNESCO Heritage", duration: "1 Hour" },
      { id: "prague-castle", name: "Prague Castle", image: "https://images.unsplash.com/photo-1541532713592-79a0317b6b77?auto=format&fit=crop&w=600&q=80", description: "The world's largest ancient castle — home to St Vitus Cathedral.", category: "Castle", duration: "3 Hours" },
      { id: "old-town-prague", name: "Old Town Square & Astronomical Clock", image: "https://images.unsplash.com/photo-1467082550786-d3837f8d17ae?auto=format&fit=crop&w=600&q=80", description: "Stunning Gothic square with the medieval Astronomical Clock performing every hour.", category: "Square", duration: "2 Hours" },
    ],
    hotels: { budget: [{ name: "Sophie's Hostel Prague", rating: "4.5", pricePerNight: 15, image: "https://images.unsplash.com/photo-1529290130-4ca3753253ae?auto=format&fit=crop&w=400&q=80", features: ["Old Town Access", "Social Bar", "Free Breakfast"] }], midRange: [{ name: "Hotel Josef Prague", rating: "4.5", pricePerNight: 145, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80", features: ["Josefov Jewish Quarter", "Design Hotel", "Garden"] }], luxury: [{ name: "Four Seasons Prague", rating: "4.9", pricePerNight: 680, image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=400&q=80", features: ["Vltava River Views", "Historic Building", "Spa"] }] },
    travelModes: [{ type: "Flight to Prague Vaclav Havel", price: 280, duration: "3.5 Hours", frequency: "Multiple Daily", rating: "4.6/5", features: ["Good transport to city centre", "Budget flights available"] }],
    tips: ["Walk Charles Bridge at 6am for the most magical experience.", "Czech pilsner is the world's best lager — try it at U Fleku brewery.", "Prague is one of Europe's most affordable capitals."]
  },
  {
    id: "hungary-budapest", name: "Budapest", country: "Hungary", continent: "Europe",
    image: "https://images.unsplash.com/photo-1616432902940-b7a1acbc60b3?auto=format&fit=crop&w=1200&q=80",
    description: "Pearl of the Danube — stunning Parliament building, Buda Castle, Fisherman's Bastion, and Europe's best thermal bath culture.",
    bestTime: "April to June & September to October", currency: "HUF (Ft)", tagline: "Thermal Baths and Gothic Grandeur on the Danube",
    places: [
      { id: "hungarian-parliament", name: "Hungarian Parliament", image: "https://images.unsplash.com/photo-1616432902940-b7a1acbc60b3?auto=format&fit=crop&w=600&q=80", description: "Europe's third largest parliament — neo-Gothic masterpiece illuminated on the Danube.", category: "Landmark", duration: "2 Hours" },
      { id: "fishermans-bastion", name: "Fisherman's Bastion", image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=600&q=80", description: "Neo-Romanesque terrace with the best panoramic views over Budapest.", category: "Viewpoint", duration: "1.5 Hours" },
      { id: "szechenyi-baths", name: "Szechenyi Thermal Baths", image: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=600&q=80", description: "Europe's largest medicinal thermal bath complex — outdoor pools open year-round.", category: "Thermal Bath", duration: "3 Hours" },
    ],
    hotels: { budget: [{ name: "Retox Party Hostel Budapest", rating: "4.2", pricePerNight: 12, image: "https://images.unsplash.com/photo-1529290130-4ca3753253ae?auto=format&fit=crop&w=400&q=80", features: ["Party Atmosphere", "Bar", "City Centre"] }], midRange: [{ name: "Hotel Rum Budapest", rating: "4.5", pricePerNight: 110, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80", features: ["Rooftop Bar", "Design Hotel", "City Views"] }], luxury: [{ name: "Four Seasons Gresham Palace", rating: "4.9", pricePerNight: 620, image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=400&q=80", features: ["Art Nouveau Palace", "Chain Bridge Views", "Spa"] }] },
    travelModes: [{ type: "Flight to Budapest Ferenc Liszt", price: 260, duration: "3 Hours", frequency: "Multiple Daily", rating: "4.5/5", features: ["Good budget options", "Shuttle to centre"] }],
    tips: ["Take a Danube river cruise at night for spectacular views.", "Ruin bars in the Jewish Quarter are Budapest's unique nightlife.", "Try langos and kurtoskalacs from street vendors."]
  },
  {
    id: "croatia-dubrovnik", name: "Dubrovnik & Croatia", country: "Croatia", continent: "Europe",
    image: "https://images.unsplash.com/photo-1534113414509-0eec2bfb493f?auto=format&fit=crop&w=1200&q=80",
    description: "The Pearl of the Adriatic — Game of Thrones' King's Landing, walled old city, crystal-clear seas, and the spectacular Plitvice Lakes.",
    bestTime: "May to June & September to October", currency: "EUR (€)", tagline: "The Pearl of the Adriatic",
    places: [
      { id: "dubrovnik-old-town", name: "Dubrovnik Old Town Walls", image: "https://images.unsplash.com/photo-1571536802807-30451e3955d8?auto=format&fit=crop&w=600&q=80", description: "UNESCO World Heritage walled city — walk the 2km city walls for epic Adriatic views.", category: "UNESCO Heritage", duration: "3 Hours" },
      { id: "plitvice-lakes", name: "Plitvice Lakes National Park", image: "https://images.unsplash.com/photo-1501426026826-31c667bdf23d?auto=format&fit=crop&w=600&q=80", description: "Turquoise cascading lakes and waterfalls in one of Europe's most beautiful parks.", category: "National Park", duration: "Full Day" },
      { id: "hvar-island", name: "Hvar Island", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80", description: "Croatia's sunniest island — medieval old town, lavender fields and crystal-clear bays.", category: "Island", duration: "2 Days" },
    ],
    hotels: { budget: [{ name: "Old Town Hostel Dubrovnik", rating: "4.3", pricePerNight: 30, image: "https://images.unsplash.com/photo-1529290130-4ca3753253ae?auto=format&fit=crop&w=400&q=80", features: ["Old Town Location", "Sea Views", "Social Events"] }], midRange: [{ name: "Hotel Excelsior Dubrovnik", rating: "4.6", pricePerNight: 250, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80", features: ["Adriatic Views", "Private Beach", "Pool"] }], luxury: [{ name: "Villa Dubrovnik", rating: "4.9", pricePerNight: 780, image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=400&q=80", features: ["Clifftop Location", "Private Beach", "Infinity Pool"] }] },
    travelModes: [{ type: "Flight to Dubrovnik Airport", price: 310, duration: "4 Hours", frequency: "Multiple Daily (summer)", rating: "4.6/5", features: ["Seasonal flights increase greatly", "Ferries between islands"] }],
    tips: ["Visit Dubrovnik in May or September — summer is brutally crowded and hot.", "The Game of Thrones locations tour is surprisingly excellent.", "Take a day trip to Lokrum Island from the old port."]
  },
];

// ─────────────────────────────────────────────
// NORTH AMERICA
// ─────────────────────────────────────────────
export const northAmerica = [
  {
    id: "usa-new-york", name: "New York City", country: "United States", continent: "North America",
    image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=1200&q=80",
    description: "The Big Apple — Times Square, Statue of Liberty, Central Park, Broadway, world-class museums and the most iconic skyline on earth.",
    bestTime: "September to November & June to August", currency: "USD ($)", tagline: "Explore the Empire City & Broadway Lights",
    places: [
      { id: "statue-of-liberty-ny", name: "Statue of Liberty", image: "https://images.unsplash.com/photo-1605130284535-11dd9eedc58a?auto=format&fit=crop&w=600&q=80", description: "France's monumental copper gift to America on Liberty Island.", category: "Monument", duration: "3 Hours" },
      { id: "times-square-ny", name: "Times Square", image: "https://images.unsplash.com/photo-1534430480872-3498386e7856?auto=format&fit=crop&w=600&q=80", description: "The high-voltage commercial center with endless digital screens and Broadway theatres.", category: "Square", duration: "1 Hour" },
      { id: "central-park-ny", name: "Central Park", image: "https://images.unsplash.com/photo-1507608869274-d3177c8bb4c7?auto=format&fit=crop&w=600&q=80", description: "An expansive 843-acre urban oasis in the heart of Manhattan.", category: "Park", duration: "3 Hours" },
      { id: "empire-state", name: "Empire State Building", image: "https://images.unsplash.com/photo-1502104034360-73176bb1e92e?auto=format&fit=crop&w=600&q=80", description: "Historic 102-story Art Deco skyscraper with breathtaking Manhattan views.", category: "Tower", duration: "2 Hours" },
    ],
    hotels: { budget: [{ name: "Pod 39 Hotel", rating: "4.3", pricePerNight: 85, image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=400&q=80", features: ["Compact Rooms", "Rooftop Cafe", "Playroom Lounge"] }], midRange: [{ name: "CitizenM New York Times Square", rating: "4.6", pricePerNight: 260, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80", features: ["iPad Room Automation", "Superfast Wifi", "Rooftop Deck"] }], luxury: [{ name: "The Plaza Hotel", rating: "4.9", pricePerNight: 850, image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=400&q=80", features: ["Historic Landmark", "Champagne Bar", "Central Park Views"] }] },
    travelModes: [{ type: "Flight to JFK or Newark", price: 490, duration: "6.5 Hours", frequency: "30+ Daily", rating: "4.6/5", features: ["Subway to Manhattan", "AirTrain connections"] }],
    tips: ["Use contactless OMNY payment at subway turnstiles.", "Broadway tickets cheapest at TKTS booth in Times Square on show day.", "Tipping 18-20% is standard at sit-down restaurants."]
  },
  {
    id: "usa-los-angeles", name: "Los Angeles", country: "United States", continent: "North America",
    image: "https://images.unsplash.com/photo-1534430480872-3498386e7856?auto=format&fit=crop&w=1200&q=80",
    description: "The City of Angels — Hollywood glamour, Santa Monica beaches, Griffith Observatory views, and world-class museums.",
    bestTime: "March to May & September to November", currency: "USD ($)", tagline: "Hollywood Dreams and Pacific Sunsets",
    places: [
      { id: "griffith-observatory", name: "Griffith Observatory", image: "https://images.unsplash.com/photo-1534430480872-3498386e7856?auto=format&fit=crop&w=600&q=80", description: "Free entry observatory with the most spectacular views of LA and the Hollywood Sign.", category: "Observatory & Views", duration: "2 Hours" },
      { id: "santa-monica-pier", name: "Santa Monica Pier", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80", description: "Iconic pier with funfair, Pacific views and the famous Route 66 endpoint.", category: "Beach & Pier", duration: "2 Hours" },
      { id: "getty-center", name: "The Getty Center", image: "https://images.unsplash.com/photo-1550340499-a6c60fc8287c?auto=format&fit=crop&w=600&q=80", description: "Free world-class art museum on a hilltop with sweeping LA views.", category: "Museum", duration: "3 Hours" },
    ],
    hotels: { budget: [{ name: "USA Hostels Hollywood", rating: "4.3", pricePerNight: 35, image: "https://images.unsplash.com/photo-1529290130-4ca3753253ae?auto=format&fit=crop&w=400&q=80", features: ["Hollywood Location", "Social Events", "Pool"] }], midRange: [{ name: "The Line Hotel Los Angeles", rating: "4.5", pricePerNight: 220, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80", features: ["Koreatown", "Rooftop Pool", "Michelin Restaurant"] }], luxury: [{ name: "Chateau Marmont", rating: "4.8", pricePerNight: 680, image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=400&q=80", features: ["Legendary Hollywood History", "Bungalows", "Celebrity Haunt"] }] },
    travelModes: [{ type: "Flight to LAX Los Angeles", price: 420, duration: "7 Hours", frequency: "30+ Daily", rating: "4.5/5", features: ["Major US hub", "Car rental essential"] }],
    tips: ["Rent a car — LA is very spread out and public transport is limited.", "Hike Runyon Canyon for celebrity spotting and free great views.", "Do the Studio Warner Bros or Universal Studios tour — behind-the-scenes Hollywood magic."]
  },
  {
    id: "usa-national-parks", name: "Grand Canyon & US National Parks", country: "United States", continent: "North America",
    image: "https://images.unsplash.com/photo-1474044159687-1ee9f3a51722?auto=format&fit=crop&w=1200&q=80",
    description: "America's greatest natural wonders — the mile-deep Grand Canyon, Yellowstone's geysers, Yosemite's waterfalls, and Zion's vermillion cliffs.",
    bestTime: "March to May & September to November", currency: "USD ($)", tagline: "America's Greatest Natural Wonders",
    places: [
      { id: "grand-canyon-rim", name: "Grand Canyon South Rim", image: "https://images.unsplash.com/photo-1474044159687-1ee9f3a51722?auto=format&fit=crop&w=600&q=80", description: "One mile deep, 10 miles wide — the greatest geological spectacle on Earth.", category: "Natural Wonder", duration: "Full Day" },
      { id: "yellowstone-np", name: "Yellowstone National Park", image: "https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&w=600&q=80", description: "World's first national park — Old Faithful, Grand Prismatic Spring, and bison herds.", category: "National Park", duration: "3 Days" },
      { id: "yosemite-valley", name: "Yosemite National Park", image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=600&q=80", description: "Half Dome, El Capitan and Yosemite Falls in a glacially carved valley.", category: "National Park", duration: "3 Days" },
    ],
    hotels: { budget: [{ name: "El Tovar Lodge Grand Canyon", rating: "4.4", pricePerNight: 120, image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=400&q=80", features: ["Rim Location", "Historic Lodge", "Canyon Views"] }], midRange: [{ name: "The Ahwahnee Yosemite", rating: "4.6", pricePerNight: 380, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80", features: ["Valley Views", "Historic Hotel", "Meadow Setting"] }], luxury: [{ name: "Under Canvas Grand Canyon", rating: "4.7", pricePerNight: 280, image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=400&q=80", features: ["Glamping Tents", "Stargazing", "Remote Location"] }] },
    travelModes: [{ type: "Rental Car Self-Drive", price: 45, duration: "Self-Drive", frequency: "Flexible", rating: "4.8/5", features: ["Essential for national parks", "Freedom to explore"] }],
    tips: ["Get the America the Beautiful Annual Pass ($80) — covers all national parks.", "Book Yosemite campsites 5 months ahead — they sell out instantly.", "Sunrise at Mather Point Grand Canyon is one of the world's greatest spectacles."]
  },
  {
    id: "canada-banff", name: "Banff & Canadian Rockies", country: "Canada", continent: "North America",
    image: "https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&w=1200&q=80",
    description: "Canada's crown jewel — turquoise Lake Louise, Moraine Lake, the Icefields Parkway, and wilderness stretching to the horizon.",
    bestTime: "June to October & December to March", currency: "CAD (C$)", tagline: "Turquoise Lakes and Rocky Mountain Majesty",
    places: [
      { id: "lake-louise", name: "Lake Louise", image: "https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&w=600&q=80", description: "Glacier-fed turquoise lake with the iconic Fairmont Chateau on its shore.", category: "Lake", duration: "Half Day" },
      { id: "moraine-lake", name: "Moraine Lake", image: "https://images.unsplash.com/photo-1561134643-668f9057cce4?auto=format&fit=crop&w=600&q=80", description: "Valley of Ten Peaks lake on the Canadian $20 bill — possibly the most beautiful lake on earth.", category: "Lake", duration: "Half Day" },
      { id: "icefields-parkway", name: "Icefields Parkway", image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=600&q=80", description: "World's most scenic highway — 230km through glaciers, waterfalls and alpine meadows.", category: "Scenic Drive", duration: "Full Day" },
    ],
    hotels: { budget: [{ name: "HI Banff Alpine Centre", rating: "4.3", pricePerNight: 45, image: "https://images.unsplash.com/photo-1529290130-4ca3753253ae?auto=format&fit=crop&w=400&q=80", features: ["Mountain Views", "Heated Pool", "Bar"] }], midRange: [{ name: "Buffalo Mountain Lodge Banff", rating: "4.5", pricePerNight: 220, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80", features: ["Forest Setting", "Fireplace Rooms", "Mountain Views"] }], luxury: [{ name: "Fairmont Chateau Lake Louise", rating: "4.9", pricePerNight: 750, image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=400&q=80", features: ["Lake Louise Frontage", "Legendary Hotel", "Canoe Rentals"] }] },
    travelModes: [{ type: "Flight to Calgary + Rental Car", price: 520, duration: "10 Hours", frequency: "Multiple Daily", rating: "4.6/5", features: ["Car essential for Rockies", "Banff shuttle from Calgary"] }],
    tips: ["Book Moraine Lake shuttle months ahead — cars banned in peak season.", "The Fairmont Lake Louise afternoon tea is a classic Canadian experience.", "Bear spray is essential if hiking — know how to use it."]
  },
  {
    id: "mexico-cancun", name: "Cancun & Riviera Maya", country: "Mexico", continent: "North America",
    image: "https://images.unsplash.com/photo-1552074284-5e88ef1aef18?auto=format&fit=crop&w=1200&q=80",
    description: "Caribbean beaches, Mayan ruins at Chichen Itza and Tulum, cenote swimming, and the turquoise waters of the Riviera Maya.",
    bestTime: "November to April", currency: "MXN ($)", tagline: "Caribbean Turquoise and Ancient Maya Ruins",
    places: [
      { id: "chichen-itza", name: "Chichen Itza", image: "https://images.unsplash.com/photo-1518638150340-f706e86654de?auto=format&fit=crop&w=600&q=80", description: "One of the New Seven Wonders — the Maya pyramid El Castillo aligned with the equinox sun.", category: "UNESCO Ancient Wonder", duration: "4 Hours" },
      { id: "tulum-ruins", name: "Tulum Archaeological Site", image: "https://images.unsplash.com/photo-1552074284-5e88ef1aef18?auto=format&fit=crop&w=600&q=80", description: "Mayan ruins on a cliff overlooking turquoise Caribbean waters.", category: "Archaeological Site", duration: "2 Hours" },
      { id: "cenote-swimming", name: "Cenote Swimming", image: "https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&w=600&q=80", description: "Underground freshwater sinkholes unique to the Yucatan — crystal-clear natural pools.", category: "Nature & Swimming", duration: "Half Day" },
    ],
    hotels: { budget: [{ name: "Hostel Mayan Monkey Cancun", rating: "4.4", pricePerNight: 20, image: "https://images.unsplash.com/photo-1529290130-4ca3753253ae?auto=format&fit=crop&w=400&q=80", features: ["Pool", "Social Events", "Downtown"] }], midRange: [{ name: "Grand Hyatt Playa del Carmen", rating: "4.6", pricePerNight: 280, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80", features: ["Beach Access", "Multiple Pools", "Dining"] }], luxury: [{ name: "Nizuc Resort & Spa Cancun", rating: "4.9", pricePerNight: 650, image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=400&q=80", features: ["Private Beach Club", "5 Pools", "Michelin-Level Dining"] }] },
    travelModes: [{ type: "Flight to Cancun International", price: 350, duration: "5 Hours", frequency: "Multiple Daily", rating: "4.6/5", features: ["ADO buses to Tulum", "Transfers easy"] }],
    tips: ["Go to Chichen Itza as early as possible — crowds and heat become intense by 10am.", "Cenote Ik Kil near Chichen Itza is most famous.", "Drink fresh fruit agua frescas — the best summer drinks."]
  },
  {
    id: "caribbean-cuba", name: "Havana & Cuba", country: "Cuba", continent: "North America",
    image: "https://images.unsplash.com/photo-1489824904134-891ab64532f1?auto=format&fit=crop&w=1200&q=80",
    description: "Frozen in time — 1950s American muscle cars rolling through colonial Havana, mojitos at legendary bars, and the pristine Valle de Vinales.",
    bestTime: "November to April", currency: "CUP (peso)", tagline: "The Last Great Living Museum City",
    places: [
      { id: "old-havana", name: "Old Havana Historic Centre", image: "https://images.unsplash.com/photo-1489824904134-891ab64532f1?auto=format&fit=crop&w=600&q=80", description: "UNESCO World Heritage old town — magnificent Spanish colonial architecture and classic cars.", category: "UNESCO Heritage", duration: "Full Day" },
      { id: "malecon-havana", name: "Malecon Seawall", image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=600&q=80", description: "Havana's famous 8km seafront boulevard — watch the sunset with locals and musicians.", category: "Promenade", duration: "Evening" },
      { id: "vinales-valley", name: "Valle de Vinales", image: "https://images.unsplash.com/photo-1501426026826-31c667bdf23d?auto=format&fit=crop&w=600&q=80", description: "Lush UNESCO valley with mogote rock formations and tobacco farms.", category: "Valley", duration: "Full Day" },
    ],
    hotels: { budget: [{ name: "Casa Particular Vedado", rating: "4.2", pricePerNight: 28, image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=400&q=80", features: ["Local Cuban Home", "Included Breakfast", "Cultural Experience"] }], midRange: [{ name: "Hotel Nacional de Cuba", rating: "4.3", pricePerNight: 130, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80", features: ["Historic 1930s Hotel", "Malecon Views", "Pool"] }], luxury: [{ name: "Gran Hotel Manzana Kempinski La Habana", rating: "4.8", pricePerNight: 380, image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=400&q=80", features: ["Old Havana", "Rooftop Pool", "Spa"] }] },
    travelModes: [{ type: "Flight to Jose Marti International", price: 450, duration: "8 Hours", frequency: "Multiple Daily", rating: "4.3/5", features: ["Check visa requirements", "US citizens need special license"] }],
    tips: ["Bring cash — US credit cards don't work in Cuba.", "Stay in a casa particular for authentic Cuban family experience.", "Hire a classic 1950s convertible for a drive around Old Havana."]
  },
];

// ─────────────────────────────────────────────
// SOUTH AMERICA
// ─────────────────────────────────────────────
export const southAmerica = [
  {
    id: "brazil-rio", name: "Rio de Janeiro", country: "Brazil", continent: "South America",
    image: "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&w=1200&q=80",
    description: "The Marvelous City — Christ the Redeemer over Sugarloaf, Copacabana and Ipanema beaches, and the world's greatest carnival.",
    bestTime: "December to March (Carnival) & June to September", currency: "BRL (R$)", tagline: "The Marvelous City Where Jungle Meets the Sea",
    places: [
      { id: "christ-redeemer", name: "Christ the Redeemer", image: "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&w=600&q=80", description: "One of the New Seven Wonders — the 38m Art Deco Christ statue overlooking all of Rio.", category: "UNESCO Landmark", duration: "2 Hours" },
      { id: "sugarloaf", name: "Sugarloaf Mountain", image: "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&w=600&q=80", description: "Cable car ascent to the iconic granite peak with 360 degree panoramas.", category: "Viewpoint", duration: "2.5 Hours" },
      { id: "copacabana-beach", name: "Copacabana Beach", image: "https://images.unsplash.com/photo-1516912481808-3406841bd33c?auto=format&fit=crop&w=600&q=80", description: "Rio's most famous 4km arc of sand — beach volleyball, samba and ocean swimming.", category: "Beach", duration: "Half Day" },
    ],
    hotels: { budget: [{ name: "El Misti Hostel Ipanema", rating: "4.4", pricePerNight: 20, image: "https://images.unsplash.com/photo-1529290130-4ca3753253ae?auto=format&fit=crop&w=400&q=80", features: ["Ipanema Location", "Pool", "Social Atmosphere"] }], midRange: [{ name: "Copacabana Palace Hotel", rating: "4.8", pricePerNight: 580, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80", features: ["Beachfront", "Pool", "Michelin Restaurant"] }], luxury: [{ name: "Fasano Rio de Janeiro", rating: "4.9", pricePerNight: 850, image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=400&q=80", features: ["Rooftop Pool", "Ipanema Frontage", "Spa"] }] },
    travelModes: [{ type: "Flight to Rio Galeao or Santos Dumont", price: 680, duration: "13 Hours", frequency: "Multiple Daily", rating: "4.5/5", features: ["Santos Dumont is closer to city", "Metro system available"] }],
    tips: ["Take the van to Christ the Redeemer — the cog train gets extremely crowded.", "Beach safety is important — leave valuables at hotel.", "Go to a samba school rehearsal during carnival season."]
  },
  {
    id: "peru-machu-picchu", name: "Machu Picchu & Cusco", country: "Peru", continent: "South America",
    image: "https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=1200&q=80",
    description: "The Lost City of the Incas hidden in Andean clouds — one of the world's most awe-inspiring archaeological sites.",
    bestTime: "May to September", currency: "PEN (S/.)", tagline: "The Lost City of the Incas in the Clouds",
    places: [
      { id: "machu-picchu-citadel", name: "Machu Picchu", image: "https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=600&q=80", description: "The 15th century Inca citadel perched at 2,430m — a UNESCO World Heritage wonder.", category: "UNESCO Ancient Wonder", duration: "Full Day" },
      { id: "cusco-historic", name: "Cusco Historic Centre", image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=600&q=80", description: "The navel of the Inca Empire — Plaza de Armas and the Qorikancha sun temple.", category: "UNESCO Heritage", duration: "Full Day" },
      { id: "sacred-valley", name: "Sacred Valley", image: "https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=600&q=80", description: "Fertile Andean valley with Inca terraces at Pisac and Ollantaytambo fortress.", category: "Archaeological", duration: "Full Day" },
    ],
    hotels: { budget: [{ name: "Inkallpa Hostel Aguas Calientes", rating: "4.3", pricePerNight: 18, image: "https://images.unsplash.com/photo-1529290130-4ca3753253ae?auto=format&fit=crop&w=400&q=80", features: ["Machu Picchu Village", "Included Breakfast", "Mountain Views"] }], midRange: [{ name: "Belmond Palacio Nazarenas Cusco", rating: "4.8", pricePerNight: 480, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80", features: ["Convent Converted Hotel", "Open Air Pool", "Spa"] }], luxury: [{ name: "Belmond Sanctuary Lodge Machu Picchu", rating: "4.9", pricePerNight: 1200, image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=400&q=80", features: ["Only Hotel Next to Ruins", "Private Access", "Exclusive"] }] },
    travelModes: [{ type: "Flight to Cusco + Vistadome Train", price: 280, duration: "2 Hours flight + 3.5 Hours train", frequency: "Multiple Daily", rating: "4.8/5", features: ["Vistadome has panoramic windows", "Most scenic journey in the Americas"] }],
    tips: ["Acclimatize in Cusco for 2 days before climbing — altitude sickness is very real.", "Book Machu Picchu tickets 3+ months ahead — slots are strictly limited.", "Take the Huayna Picchu mountain hike for most dramatic views."]
  },
  {
    id: "argentina-buenos-aires", name: "Buenos Aires", country: "Argentina", continent: "South America",
    image: "https://images.unsplash.com/photo-1589909202802-8f4aadce1849?auto=format&fit=crop&w=1200&q=80",
    description: "The Paris of South America — tango milongas, Recoleta cemetery, La Boca's colourful Caminito, and incredible steakhouses.",
    bestTime: "September to November & March to May", currency: "ARS ($)", tagline: "Tango, Steak and European Grandeur in South America",
    places: [
      { id: "la-boca-caminito", name: "La Boca & Caminito", image: "https://images.unsplash.com/photo-1612294037637-ec328d0e075e?auto=format&fit=crop&w=600&q=80", description: "Buenos Aires' most colourful neighbourhood — tango, painted houses, and street art.", category: "Cultural District", duration: "2 Hours" },
      { id: "recoleta-cemetery", name: "Recoleta Cemetery", image: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=600&q=80", description: "One of the world's most beautiful cemeteries — ornate mausoleums including Eva Peron's tomb.", category: "Cultural Site", duration: "1.5 Hours" },
      { id: "tango-show", name: "Tango Milonga Show", image: "https://images.unsplash.com/photo-1484968844823-cc8b93a48c77?auto=format&fit=crop&w=600&q=80", description: "Argentina's passionate national dance performed live at a traditional milonga.", category: "Cultural Experience", duration: "Evening" },
    ],
    hotels: { budget: [{ name: "Portal del Sur Hostel", rating: "4.4", pricePerNight: 15, image: "https://images.unsplash.com/photo-1529290130-4ca3753253ae?auto=format&fit=crop&w=400&q=80", features: ["Microcentro", "Pool", "Social Bar"] }], midRange: [{ name: "Hotel Madero Buenos Aires", rating: "4.6", pricePerNight: 145, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80", features: ["Puerto Madero", "Pool", "River Views"] }], luxury: [{ name: "Alvear Palace Hotel", rating: "4.9", pricePerNight: 450, image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=400&q=80", features: ["Recoleta Palace", "Spa", "Michelin Fine Dining"] }] },
    travelModes: [{ type: "Flight to Buenos Aires Ezeiza", price: 780, duration: "15 Hours", frequency: "Multiple Daily", rating: "4.5/5", features: ["Aerolineas hub", "Shuttle to city centre"] }],
    tips: ["Eat dinner after 9pm — that's when Portenos eat and restaurants come alive.", "Book a parrilla steakhouse ahead for authentic Argentine beef.", "Day trip to Tigre Delta for a beautiful Parana River experience."]
  },
  {
    id: "chile-patagonia", name: "Patagonia & Torres del Paine", country: "Chile", continent: "South America",
    image: "https://images.unsplash.com/photo-1501426026826-31c667bdf23d?auto=format&fit=crop&w=1200&q=80",
    description: "South America's end of the world — Torres del Paine's granite towers, the Atacama's moonscapes, and Easter Island's moai statues.",
    bestTime: "November to March", currency: "CLP ($)", tagline: "The End of the World's Most Dramatic Landscapes",
    places: [
      { id: "torres-del-paine", name: "Torres del Paine", image: "https://images.unsplash.com/photo-1501426026826-31c667bdf23d?auto=format&fit=crop&w=600&q=80", description: "Patagonia's crown — granite towers, glaciers, and the famous W Trek.", category: "National Park", duration: "3-8 Days" },
      { id: "atacama-desert", name: "Atacama Desert", image: "https://images.unsplash.com/photo-1516912481808-3406841bd33c?auto=format&fit=crop&w=600&q=80", description: "Earth's driest non-polar desert — geysers, salt flats, flamingos and world's best stargazing.", category: "Desert", duration: "3 Days" },
      { id: "easter-island", name: "Easter Island", image: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=600&q=80", description: "Remote Pacific island with 900 mysterious moai statues of the ancient Rapa Nui people.", category: "UNESCO Heritage", duration: "3 Days" },
    ],
    hotels: { budget: [{ name: "Ecocamp Patagonia", rating: "4.5", pricePerNight: 85, image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=400&q=80", features: ["Dome Tents", "Park Views", "Meals Included"] }], midRange: [{ name: "Hotel Las Torres Patagonia", rating: "4.6", pricePerNight: 280, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80", features: ["Park Gate Location", "Guided Hikes", "Mountain Views"] }], luxury: [{ name: "Explora Patagonia", rating: "4.9", pricePerNight: 780, image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=400&q=80", features: ["All Inclusive", "Private Excursions", "Pool & Spa"] }] },
    travelModes: [{ type: "Flight to Punta Arenas or Puerto Natales", price: 850, duration: "15+ Hours", frequency: "Multiple Daily", rating: "4.4/5", features: ["Multiple hubs possible", "Bus to park from Puerto Natales"] }],
    tips: ["Book Torres del Paine campsites 6 months ahead in peak summer.", "Weather changes every 15 minutes in Patagonia — bring full waterproofs.", "Sunrise at Laguna Amarga with the towers golden is one of life's great sights."]
  },
  {
    id: "colombia-cartagena", name: "Cartagena & Colombia", country: "Colombia", continent: "South America",
    image: "https://images.unsplash.com/photo-1489824904134-891ab64532f1?auto=format&fit=crop&w=1200&q=80",
    description: "Colombia's colonial jewel — Cartagena's Walled City, Medellin's cable cars over barrios, and the Coffee Region's stunning valleys.",
    bestTime: "December to March", currency: "COP ($)", tagline: "Colombia's Walled City and Coffee Country",
    places: [
      { id: "walled-city-cartagena", name: "Cartagena Walled City", image: "https://images.unsplash.com/photo-1489824904134-891ab64532f1?auto=format&fit=crop&w=600&q=80", description: "UNESCO colonial walled city with colourful buildings, horse carriages and Caribbean charm.", category: "UNESCO Heritage", duration: "Full Day" },
      { id: "medellin-cable", name: "Medellin Cable Cars", image: "https://images.unsplash.com/photo-1534430480872-3498386e7856?auto=format&fit=crop&w=600&q=80", description: "Urban cable cars connecting hillside comunas to the city — incredible urban renewal story.", category: "City Experience", duration: "Half Day" },
      { id: "cocora-valley", name: "Cocora Valley", image: "https://images.unsplash.com/photo-1501426026826-31c667bdf23d?auto=format&fit=crop&w=600&q=80", description: "Misty cloud forest valley with Colombia's national tree — the towering wax palm.", category: "Nature", duration: "Full Day" },
    ],
    hotels: { budget: [{ name: "Selina Cartagena", rating: "4.3", pricePerNight: 22, image: "https://images.unsplash.com/photo-1529290130-4ca3753253ae?auto=format&fit=crop&w=400&q=80", features: ["Walled City", "Pool", "Social Events"] }], midRange: [{ name: "Hotel Capilla del Mar Cartagena", rating: "4.5", pricePerNight: 155, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80", features: ["Beach Access", "Pool", "City Views"] }], luxury: [{ name: "Sofitel Legend Santa Clara Cartagena", rating: "4.9", pricePerNight: 480, image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=400&q=80", features: ["Former Convent", "Pool", "Historic Walled City"] }] },
    travelModes: [{ type: "Flight to Cartagena Rafael Nunez", price: 580, duration: "10 Hours", frequency: "Multiple Daily", rating: "4.5/5", features: ["Colombia hub connections", "Easy domestic flights"] }],
    tips: ["Cartagena is safest and best explored on foot within the Walled City.", "Colombia is no longer the country of its past reputation — very safe for tourists.", "Try arepas, bandeja paisa, and aguardiente for the authentic Colombian experience."]
  },
  {
    id: "bolivia-uyuni", name: "Salar de Uyuni & Bolivia", country: "Bolivia", continent: "South America",
    image: "https://images.unsplash.com/photo-1501426026826-31c667bdf23d?auto=format&fit=crop&w=1200&q=80",
    description: "Earth's largest salt flat — a mirror to the sky, pink flamingo lagoons, and La Paz's dramatic cable car system over the rooftops.",
    bestTime: "November to March (wet season for reflections)", currency: "BOB (Bs)", tagline: "Walking on the Mirror of the Sky",
    places: [
      { id: "salar-de-uyuni", name: "Salar de Uyuni", image: "https://images.unsplash.com/photo-1501426026826-31c667bdf23d?auto=format&fit=crop&w=600&q=80", description: "The world's largest salt flat — 10,000 sq km of white crust that reflects the sky perfectly.", category: "Natural Wonder", duration: "2 Days" },
      { id: "moon-valley-lapaz", name: "Moon Valley La Paz", image: "https://images.unsplash.com/photo-1516912481808-3406841bd33c?auto=format&fit=crop&w=600&q=80", description: "Otherworldly clay spires and canyons just outside of La Paz.", category: "Nature", duration: "Half Day" },
      { id: "lapaz-cable-cars", name: "La Paz Mi Teleferico", image: "https://images.unsplash.com/photo-1534430480872-3498386e7856?auto=format&fit=crop&w=600&q=80", description: "World's longest urban cable car network linking La Paz and El Alto.", category: "City Experience", duration: "2 Hours" },
    ],
    hotels: { budget: [{ name: "Hostel Jardines de Uyuni", rating: "4.0", pricePerNight: 12, image: "https://images.unsplash.com/photo-1529290130-4ca3753253ae?auto=format&fit=crop&w=400&q=80", features: ["Simple Rooms", "Warm Atmosphere", "Free Breakfast"] }], midRange: [{ name: "Luna Salada Hotel", rating: "4.4", pricePerNight: 90, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80", features: ["Built from Salt Blocks", "Salt Flat Views", "Unique Experience"] }], luxury: [{ name: "Palacio de Sal Hotel", rating: "4.6", pricePerNight: 180, image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=400&q=80", features: ["Entirely Salt Constructed", "Pool", "Stunning Views"] }] },
    travelModes: [{ type: "Flight to La Paz El Alto + Bus to Uyuni", price: 620, duration: "12 Hours + 10 Hour Bus", frequency: "Multiple Daily", rating: "4.2/5", features: ["Bus overnight saves accommodation", "Train from Oruro to Uyuni scenic"] }],
    tips: ["The best Uyuni photos are taken during the wet season when the salt flat floods.", "Wear sunscreen and sunglasses — the salt flat reflects intense UV light.", "Acclimatize in La Paz for 2 days before Uyuni — altitude is 3,600m."]
  },
];

// ─────────────────────────────────────────────
// OCEANIA
// ─────────────────────────────────────────────
export const oceania = [
  {
    id: "australia-sydney", name: "Sydney", country: "Australia", continent: "Oceania",
    image: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=1200&q=80",
    description: "Australia's harbour city — the Opera House, Harbour Bridge, Bondi Beach surf, and the world's most spectacular urban harbour.",
    bestTime: "September to November & March to May", currency: "AUD (A$)", tagline: "The Harbour City of Opera, Surf, and Sunshine",
    places: [
      { id: "sydney-opera-house", name: "Sydney Opera House", image: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=600&q=80", description: "Australia's most iconic building — UNESCO World Heritage 20th century masterpiece.", category: "UNESCO Landmark", duration: "2 Hours" },
      { id: "harbour-bridge-climb", name: "Sydney Harbour Bridge Climb", image: "https://images.unsplash.com/photo-1524293581917-878a6d017c71?auto=format&fit=crop&w=600&q=80", description: "Climb to the top of the iconic coathanger bridge for unbeatable harbour panoramas.", category: "Adventure", duration: "3.5 Hours" },
      { id: "bondi-beach", name: "Bondi Beach", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80", description: "Australia's most famous beach — surf, sun, and the spectacular coastal walk to Coogee.", category: "Beach", duration: "Half Day" },
    ],
    hotels: { budget: [{ name: "Wake Up! Sydney Hostel", rating: "4.4", pricePerNight: 28, image: "https://images.unsplash.com/photo-1529290130-4ca3753253ae?auto=format&fit=crop&w=400&q=80", features: ["Central Station", "Bar & Cafe", "Social Common Areas"] }], midRange: [{ name: "QT Sydney Hotel", rating: "4.6", pricePerNight: 280, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80", features: ["Theatre District", "Rooftop Bar", "Design Hotel"] }], luxury: [{ name: "Park Hyatt Sydney", rating: "4.9", pricePerNight: 850, image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=400&q=80", features: ["Opera House Views", "Harbour Pool", "Sydney's Best Location"] }] },
    travelModes: [{ type: "Flight to Sydney Kingsford Smith", price: 950, duration: "12 Hours", frequency: "Multiple Daily", rating: "4.7/5", features: ["Major Pacific hub", "Train to city centre"] }],
    tips: ["Take the Manly Ferry from Circular Quay for the best cheap harbour experience.", "The Bondi to Coogee coastal walk takes 2 hours and is spectacular.", "Book the Harbour Bridge Climb at sunset for an unforgettable experience."]
  },
  {
    id: "australia-uluru", name: "Uluru & Outback Australia", country: "Australia", continent: "Oceania",
    image: "https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&w=1200&q=80",
    description: "The spiritual heart of Australia — the sacred Uluru monolith at sunrise, the Great Barrier Reef's coral gardens, and the Red Centre.",
    bestTime: "May to September (Outback) & June to October (Reef)", currency: "AUD (A$)", tagline: "Australia's Sacred Red Heart and the Great Barrier Reef",
    places: [
      { id: "uluru-monolith", name: "Uluru Sunrise", image: "https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&w=600&q=80", description: "Watch Uluru change colour from purple to orange to blazing red at sunrise — sacred Anangu site.", category: "UNESCO World Heritage", duration: "Morning" },
      { id: "great-barrier-reef", name: "Great Barrier Reef", image: "https://images.unsplash.com/photo-1583212292454-1fe6229603b7?auto=format&fit=crop&w=600&q=80", description: "The world's largest coral reef — UNESCO World Heritage site with 1,500 species of fish.", category: "Marine & UNESCO", duration: "Full Day" },
      { id: "kata-tjuta", name: "Kata Tjuta (The Olgas)", image: "https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&w=600&q=80", description: "36 mysterious domed rock formations — equally spectacular to Uluru and far less visited.", category: "Nature", duration: "3 Hours" },
    ],
    hotels: { budget: [{ name: "Ayers Rock Resort Campground", rating: "4.0", pricePerNight: 45, image: "https://images.unsplash.com/photo-1529290130-4ca3753253ae?auto=format&fit=crop&w=400&q=80", features: ["Uluru Views", "Under Stars", "Pool"] }], midRange: [{ name: "Sails in the Desert Hotel", rating: "4.4", pricePerNight: 280, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80", features: ["Uluru Views", "Outback Design", "Pool"] }], luxury: [{ name: "Longitude 131 Uluru", rating: "4.9", pricePerNight: 1800, image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=400&q=80", features: ["Uluru View Tents", "Private Dune Dining", "Exclusive"] }] },
    travelModes: [{ type: "Flight to Ayers Rock Airport", price: 380, duration: "3 Hours from Sydney", frequency: "Multiple Daily", rating: "4.5/5", features: ["Small regional airport", "Transfers to resort"] }],
    tips: ["Do NOT climb Uluru — it's deeply sacred to the Anangu people and officially banned.", "The Field of Light at Uluru is one of the world's most magical art installations.", "Combine Great Barrier Reef trip with Cairns rainforest for the complete North Queensland experience."]
  },
  {
    id: "new-zealand-queenstown", name: "New Zealand", country: "New Zealand", continent: "Oceania",
    image: "https://images.unsplash.com/photo-1507699622108-4be3abd695ad?auto=format&fit=crop&w=1200&q=80",
    description: "The Adventure Capital of the World — Queenstown's bungee and skiing, Milford Sound's fjords, Rotorua's geothermal Maori culture.",
    bestTime: "December to February (summer) & June to August (skiing)", currency: "NZD (NZ$)", tagline: "The Adventure Capital of the World",
    places: [
      { id: "milford-sound-nz", name: "Milford Sound", image: "https://images.unsplash.com/photo-1507699622108-4be3abd695ad?auto=format&fit=crop&w=600&q=80", description: "The 8th Wonder of the World — dramatic fjord with Mitre Peak and cascading waterfalls.", category: "Fjord", duration: "Full Day" },
      { id: "queenstown-adventure", name: "Queenstown Adventures", image: "https://images.unsplash.com/photo-1469521669194-babb45599def?auto=format&fit=crop&w=600&q=80", description: "Bungee jumping, skydiving, jet boating and skiing all within a few km.", category: "Adventure Sports", duration: "Full Day" },
      { id: "rotorua-geothermal", name: "Rotorua Geothermal Area", image: "https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&w=600&q=80", description: "Boiling mud pools, geysers and Maori culture at Wai-O-Tapu and Te Puia.", category: "Geothermal", duration: "Full Day" },
    ],
    hotels: { budget: [{ name: "Base Queenstown Hostel", rating: "4.3", pricePerNight: 30, image: "https://images.unsplash.com/photo-1529290130-4ca3753253ae?auto=format&fit=crop&w=400&q=80", features: ["Lake Views", "Bar", "Social Events"] }], midRange: [{ name: "Eichardt's Private Hotel Queenstown", rating: "4.7", pricePerNight: 380, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80", features: ["Lake Wakatipu Views", "Heritage Hotel", "Fine Dining"] }], luxury: [{ name: "The Rees Hotel Queenstown", rating: "4.8", pricePerNight: 480, image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=400&q=80", features: ["Lakefront", "Mountain Views", "Spa"] }] },
    travelModes: [{ type: "Flight to Auckland or Queenstown", price: 980, duration: "12 Hours", frequency: "Multiple Daily", rating: "4.6/5", features: ["Auckland is main hub", "Air New Zealand excellent"] }],
    tips: ["The Tongariro Alpine Crossing is one of the world's best day hikes.", "Book Milford Sound cruises online — the overnight cruise is incredible.", "New Zealand roads are excellent but distances are vast — allow more time than expected."]
  },
  {
    id: "fiji", name: "Fiji", country: "Fiji", continent: "Oceania",
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1200&q=80",
    description: "333 islands of tropical paradise — coral reefs, remote beaches, village life, and the most genuinely welcoming people on earth.",
    bestTime: "May to October", currency: "FJD (FJ$)", tagline: "The Soft Coral Capital of the World",
    places: [
      { id: "yasawa-islands", name: "Yasawa Islands", image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=600&q=80", description: "Stunning volcanic chain of islands with pristine beaches and spectacular snorkeling.", category: "Islands", duration: "Multiple Days" },
      { id: "denarau-resort", name: "Denarau Island", image: "https://images.unsplash.com/photo-1583212292454-1fe6229603b7?auto=format&fit=crop&w=600&q=80", description: "Fiji's main resort hub with world-class hotels and marina access to outer islands.", category: "Resort Island", duration: "Multiple Days" },
      { id: "coral-coast", name: "Coral Coast", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80", description: "Fiji's most scenic coastal stretch with surf beaches and village experiences.", category: "Coast", duration: "Full Day" },
    ],
    hotels: { budget: [{ name: "Beachcomber Island Resort", rating: "4.3", pricePerNight: 55, image: "https://images.unsplash.com/photo-1529290130-4ca3753253ae?auto=format&fit=crop&w=400&q=80", features: ["Budget Island Resort", "Beach Access", "Social Atmosphere"] }], midRange: [{ name: "Tokoriki Island Resort", rating: "4.6", pricePerNight: 380, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80", features: ["Adults Only", "Private Beach", "Snorkeling Reef"] }], luxury: [{ name: "Laucala Island Fiji", rating: "5.0", pricePerNight: 5000, image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=400&q=80", features: ["Private Island", "Own Golf Course", "Ultimate Exclusivity"] }] },
    travelModes: [{ type: "Flight to Nadi International", price: 780, duration: "10 Hours", frequency: "Multiple Daily", rating: "4.6/5", features: ["Fiji Airways hub", "Ferry to outer islands"] }],
    tips: ["Bula (hello) — saying it with a big smile will make your entire trip.", "Village visits are incredibly rewarding — bring kava as a traditional gift.", "The outer islands (Yasawa, Mamanuca) offer the most authentic Fiji experience."]
  },
];

// ─────────────────────────────────────────────
// COMBINED EXPORT
// ─────────────────────────────────────────────

export const allWorldDestinations = [
  ...africa,
  ...asia,
  ...europe,
  ...northAmerica,
  ...southAmerica,
  ...oceania,
];
