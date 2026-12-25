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
- **Day-by-day itinerary** with morning, afternoon and evening activities, paced by how long each place takes (`src/utils/pacing.js`). If the places need more days than the trip has, the page says so and offers to add them. It recalculates when you toggle attractions, change the dates or number of days or switch budget tier.
- **Editable plan**: drag stops within a day or to another day, change times, add your own stops and notes, remove what you don't want. Edits are kept in the link (`plan=…`, see `src/utils/planEdits.js`), so sharing and saved trips include them.
- **Trip dates & weather**: pick from and to dates (1 to 14 days). Each day shows its weekday, date and forecast. Days more than about two weeks away show the destination's best season instead.
- **Trip map**: each day's stops as numbered pins joined in visiting order, or the whole trip at once. Tiles come from OpenStreetMap, drawn with Leaflet. Pin positions are in `src/data/placeCoordinates.js`: add a line there when you add an attraction. Stops you add yourself get a pin once you pick their place, which is looked up with OpenStreetMap's search. Its [usage policy](https://operations.osmfoundation.org/policies/nominatim/) allows one search a second across the whole site and no search-as-you-type, so a busy site needs its own host: see `src/map/placeSearch.js`.
- **Starting city & travellers**: the total covers the whole group: getting there and back, rooms (two people to a room) and daily spend. Travel is estimated from the distance in `src/utils/travel.js`, with no fare service. Daily spend depends on the travel style and country (`src/data/dailySpend.js`). Starting cities are listed in `src/data/cities.js`.
- **Budget check**: estimated cost per person against the budget you entered, in your currency.
- **Shareable links**: every plan lives in the URL (`/?dest=paris&origin=delhi&people=4&from=2027-01-04&days=4&tier=midRange`; `origin`, `people` and `from` are optional). Share opens the native share sheet on phones and copies the link on desktop. Back and Forward work.
- **AR view**: "View in AR" on 14 famous landmarks opens `/ar/<place>` on a phone, or shows a QR code on a computer. Phones with ARCore or Quick Look can stand the 3D model on a real surface. Models are listed in `src/data/arModels.js`, with files in `public/models`.
- **Saved trips**: heart a plan to keep it on this device, or sign in to have it on all of them.
- **Accounts (optional)**: Google, or email and password. Includes password reset, email confirmation and account deletion. Firebase setup is below.
- **Currency & region preferences**: INR, USD, EUR, GBP and JPY, remembered between visits.
- **Print / Save as PDF** with a clean print layout.
- Browse all destinations by continent, with paging and lazy-loaded images.

## Tech stack

React 18 · Vite 5 · Tailwind CSS 3 · lucide-react icons · three.js for the globe. No server of our own: everything runs in the browser. Saved trips live in `localStorage`, or in Firebase for people who sign in. Forecasts and place lookup come from [Open-Meteo](https://open-meteo.com/) (no key; the free service is for non-commercial use).

## Project structure

```
src/
├── App.jsx                     # Page layout, trip state (derived from the URL), share/save
├── main.jsx                    # Entry + global broken-image fallback
├── index.css                   # Design tokens, buttons, animations, print styles
├── account/                    # Firebase config, calls and error messages (loaded on demand)
├── data/
│   ├── index.js                # Merged, de-duplicated catalogue + lookup helpers
│   ├── coordinates.js          # Where to read the weather for each destination
│   ├── dailySpend.js           # Food, sights and local transport per day, by country
│   ├── cities.js               # Cities a trip can start from
│   ├── destinations.js         # Hand-curated destinations
│   └── allDestinations.js      # World database (by continent)
├── hooks/
│   ├── useTripUrl.js           # Trip ⇄ URL query-string sync
│   ├── useWaysThere.js         # Ways to get there from the starting city
│   ├── useForecast.js          # Forecast for the open trip
│   ├── useAccount.js           # Who is signed in
│   ├── useSavedTrips.js        # Saved trips, on the device or in the account
│   ├── usePlaceSearch.js       # Finding the place of a stop someone adds
│   └── useLocalStorage.js      # Persisted state
├── utils/
│   ├── aiPlanner.js            # Itinerary generator
│   ├── pacing.js               # How much fits in a day, and sharing places out over a trip
│   ├── planEdits.js            # Edited plans: changes, and reading/writing them in the link
│   ├── destinationGenerator.js # Plans for places not in the catalogue
│   ├── screenTransition.js     # Animated moves between home, trip and AR
│   ├── tilt.js                 # Cards that lean towards the mouse
│   ├── tiers.js                # Eco, Mid and Luxe travel styles
│   ├── dates.js                # Calendar-day arithmetic + formatting
│   ├── weather.js              # Open-Meteo client
│   ├── travel.js               # Travel options and fares, estimated from distance
│   ├── costs.js                # What the trip costs the group
│   ├── currency.js             # Conversion + formatting
│   └── image.js                # Picks photo URLs at the rendered size
├── globe/                      # 3D globe (three.js, loaded after the page): scene + landmark models
└── components/
    ├── SplashLoader, Navbar, SearchHero, HeroGlobe
    ├── PopularDestinations, PlanFeatures, DestinationGrid
    ├── TripSummary, TripDates, TierPicker, DayWeather
    ├── OriginPicker, TravellersStepper, Stepper
    ├── PlaceSelector, ItineraryDisplay, HotelSuggestions, TravelSuggestions
    ├── PlanEditor, StopForm    # Editing the itinerary, loaded on demand
    ├── Modal, SettingsModal, SavedTripsModal, AccountModal
    └── ARViewPage, ARViewerModal, ARErrorBoundary   # /ar/:placeId, loaded on demand
```

## Deploying (free) on Vercel

`vercel.json` is already set up: SPA routing, long-term caching for hashed assets, and security headers.

1. Push this folder to a GitHub repository.
2. Go to <https://vercel.com/new>, sign in with GitHub and import the repo. Vercel detects Vite, so you can keep the defaults and click **Deploy**.
3. You get a URL like `https://trippytoe.vercel.app`. Every later `git push` redeploys automatically.

Alternative without GitHub: `npx vercel` (first run asks you to log in), then `npx vercel --prod`.

## Turning on accounts (free) with Firebase

The free Spark plan covers this and needs no payment card. Don't turn on phone sign-in: text messages cost money.

1. In the [Firebase console](https://console.firebase.google.com/), create a project and add a web app. Put its `firebaseConfig` object in `src/account/config.js`. The values are public by design.
2. **Authentication > Sign-in method**: enable Google and Email/Password.
3. **Authentication > Settings > Authorized domains**: add the site's domain, e.g. `trippy-toe.vercel.app`. Google sign-in only works on listed domains.
4. **Firestore Database**: create a database in production mode, then paste [firestore.rules](firestore.rules) into its Rules tab and publish. These rules are what keep each person's trips private.

To work on accounts without a real project, run the local emulators (they need Java 25 or later) and the app side by side:

```bash
npx firebase-tools emulators:start --project demo-trippytoe
VITE_FIREBASE_EMULATORS=1 npm run dev
```

## Roadmap

See [ROADMAP.md](ROADMAP.md) for planned features, inspired by MakeMyTrip, Goibibo and others.
