# TrippyToe ✈️: Smart Travel Planner

TrippyToe builds a day-by-day itinerary for 59 curated destinations, or for any place you type. Each plan comes with hotel picks for your budget tier, ways to get there, local tips, and a check against your budget.

## Quick start

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build → dist/
npm run preview    # serve the production build locally
```

Requires Node 18+.

## Features

- **Search & autocomplete** across the destination catalogue. Unknown places get a generated plan.
- **Day-by-day itinerary** with morning, afternoon and evening activities. It recalculates when you toggle attractions, change the number of days or switch budget tier.
- **Budget check**: estimated trip total (stay + daily spend) against the budget you entered, in your currency.
- **Shareable links**: every plan lives in the URL (`/?dest=paris&days=4&tier=midRange`). Share opens the native share sheet on phones and copies the link on desktop. Back and Forward work.
- **AR view**: "View in AR" on itinerary attractions opens `/ar/<place>` on a phone, or shows a QR code on a computer.
- **Saved trips**: heart a plan to keep it on this device.
- **Currency & region preferences**: INR, USD, EUR, GBP and JPY, remembered between visits.
- **Print / Save as PDF** with a clean print layout.
- Browse all destinations by continent, with paging and lazy-loaded images.

## Tech stack

React 18 · Vite 5 · Tailwind CSS 3 · lucide-react icons. No backend: everything runs in the browser, and user data lives in `localStorage`.

## Project structure

```
src/
├── App.jsx                     # Page layout, trip state (derived from the URL), share/save
├── main.jsx                    # Entry + global broken-image fallback
├── index.css                   # Design tokens, buttons, animations, print styles
├── data/
│   ├── index.js                # Merged, de-duplicated catalogue + lookup helpers
│   ├── destinations.js         # Hand-curated destinations
│   └── allDestinations.js      # World database (by continent)
├── hooks/
│   ├── useTripUrl.js           # Trip ⇄ URL query-string sync
│   └── useLocalStorage.js      # Persisted state
├── utils/
│   ├── aiPlanner.js            # Itinerary generator
│   ├── destinationGenerator.js # Plans for places not in the catalogue
│   ├── currency.js             # Conversion + formatting
│   └── image.js                # Resizes Unsplash URLs to the rendered size
└── components/
    ├── Navbar, SearchHero, RecommendedCarousel, DestinationGrid
    ├── PlaceSelector, ItineraryDisplay, HotelSuggestions, TravelSuggestions
    ├── SettingsModal, SavedTripsModal, SplashLoader
    └── ARViewPage, ARViewerModal, ARErrorBoundary   # /ar/:placeId, loaded on demand
```

## Deploying (free) on Vercel

`vercel.json` is already set up: SPA routing, long-term caching for hashed assets, and security headers.

1. Push this folder to a GitHub repository.
2. Go to <https://vercel.com/new>, sign in with GitHub and import the repo. Vercel detects Vite, so you can keep the defaults and click **Deploy**.
3. You get a URL like `https://trippytoe.vercel.app`. Every later `git push` redeploys automatically.

Alternative without GitHub: `npx vercel` (first run asks you to log in), then `npx vercel --prod`.

## Roadmap

See [ROADMAP.md](ROADMAP.md) for planned features, inspired by MakeMyTrip, Goibibo and others.
