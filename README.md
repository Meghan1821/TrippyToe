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
- **Day-by-day itinerary** with morning, afternoon and evening activities. It recalculates when you toggle attractions, change the dates or number of days or switch budget tier.
- **Trip dates & weather**: pick from and to dates (1 to 14 days). Each day shows its weekday, date and forecast. Days more than about two weeks away show the destination's best season instead.
- **Budget check**: estimated trip total (stay + daily spend) against the budget you entered, in your currency.
- **Shareable links**: every plan lives in the URL (`/?dest=paris&from=2027-01-04&days=4&tier=midRange`; `from` is optional). Share opens the native share sheet on phones and copies the link on desktop. Back and Forward work.
- **AR view**: "View in AR" on itinerary attractions opens `/ar/<place>` on a phone, or shows a QR code on a computer.
- **Saved trips**: heart a plan to keep it on this device.
- **Currency & region preferences**: INR, USD, EUR, GBP and JPY, remembered between visits.
- **Print / Save as PDF** with a clean print layout.
- Browse all destinations by continent, with paging and lazy-loaded images.

## Tech stack

React 18 · Vite 5 · Tailwind CSS 3 · lucide-react icons. No backend: everything runs in the browser, and user data lives in `localStorage`. Forecasts and place lookup come from [Open-Meteo](https://open-meteo.com/) (no key; the free service is for non-commercial use).

## Project structure

```
src/
├── App.jsx                     # Page layout, trip state (derived from the URL), share/save
├── main.jsx                    # Entry + global broken-image fallback
├── index.css                   # Design tokens, buttons, animations, print styles
├── data/
│   ├── index.js                # Merged, de-duplicated catalogue + lookup helpers
│   ├── coordinates.js          # Where to read the weather for each destination
│   ├── destinations.js         # Hand-curated destinations
│   └── allDestinations.js      # World database (by continent)
├── hooks/
│   ├── useTripUrl.js           # Trip ⇄ URL query-string sync
│   ├── useForecast.js          # Forecast for the open trip
│   └── useLocalStorage.js      # Persisted state
├── utils/
│   ├── aiPlanner.js            # Itinerary generator
│   ├── destinationGenerator.js # Plans for places not in the catalogue
│   ├── tiers.js                # Eco, Mid and Luxe travel styles
│   ├── dates.js                # Calendar-day arithmetic + formatting
│   ├── weather.js              # Open-Meteo client
│   ├── currency.js             # Conversion + formatting
│   └── image.js                # Resizes Unsplash URLs to the rendered size
└── components/
    ├── SplashLoader, Navbar, SearchHero
    ├── PopularDestinations, PlanFeatures, DestinationGrid
    ├── TripSummary, TripDates, TierPicker, DayWeather
    ├── PlaceSelector, ItineraryDisplay, HotelSuggestions, TravelSuggestions
    ├── Modal, SettingsModal, SavedTripsModal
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
