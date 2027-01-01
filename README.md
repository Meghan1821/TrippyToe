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

- **AI trip planner**: describe a trip in your own words and get a day-by-day plan, then ask for changes. See [AI trip planner](#ai-trip-planner) below.
- **Trip assistant**: on a trip, ask for a change such as "Day 2 is too packed" or "plan around the rain", and an AI agent makes it. See [Trip assistant](#trip-assistant) below.
- **Trip rehearsal**: play the trip hour by hour for the people who are coming, see who gets tired and where the rain catches them, and fix it with one press. See [Trip rehearsal](#trip-rehearsal) below.
- **Scam practice**: an AI plays a trick that travellers have reported at the destination, you practise saying no, and a coach scores your answers. See [Scam practice](#scam-practice) below.
- **Travel guide**: ask a question about a place and get a short answer with links to the articles it came from. See [Travel guide](#travel-guide) below.
- **Landmark photos**: add a photo of a landmark, learn what it is, and add it to your trip or plan one around it. See [Landmark photos](#landmark-photos) below.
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

React 18 · Vite 5 · Tailwind CSS 3 · lucide-react icons · three.js for the globe. The AI planner has a small Python backend (FastAPI, Pydantic, Gemini). Everything else runs in the browser. Saved trips live in `localStorage`, or in Firebase for people who sign in. Forecasts and place lookup come from [Open-Meteo](https://open-meteo.com/) (no key; the free service is for non-commercial use).

## AI trip planner

```
TripChat.jsx ──POST /api/chat──▶ FastAPI (backend/main.py) ──▶ Gemini
     ▲        whole chat + plan so far        │   answers in the shape of schemas.py
     └──────── reply + checked trip ◀─────────┘
```

1. **The request.** The browser sends the whole conversation and the current plan each time. The backend stores nothing, so it fits serverless hosting.
2. **The prompt** (`backend/prompt.py`). Rules, today's date, and a catalogue of the site's 59 destinations with ids, visit lengths and daily costs. The catalogue keeps the model to places the app can show.
3. **Structured output** (`backend/schemas.py`). One set of Pydantic models is the JSON schema Gemini has to follow, the check on its answer, and the API's own documentation at `/api/docs`.
4. **Checks** (`backend/planner.py`, `backend/gemini.py`). A schema guarantees the shape of an answer, not that it is true. Made-up ids are dropped, stops are put in time order, and past dates are removed. An answer with days missing is refused. If the first model is busy, out of quota or gives a bad answer, it gets one more try, and then a second model takes over. The small, fast model goes first: in testing on the free tier the bigger one often took over 45 seconds.
5. **Sums stay in code.** The model only reads "₹40,000 for all of us" into an amount, a currency and who it covers. `src/utils/chatTrip.js` and `costs.js` work out the cost.
6. **Opening the trip.** The plan becomes an edited plan in the link, so maps, editing, saving and sharing work as for any other trip.

Two kinds of tests: `tests/` uses a stand-in for Gemini and checks our code. `evals/` sends 10 conversations to the real model and scores each answer with plain rules, such as the right number of days, real place ids and no overlapping stops.

## Trip assistant

This is an AI agent: a model that works in a loop and uses tools. The planner above makes one call and writes a whole trip. The assistant looks at the open trip, decides what to do, does it, sees what happened, and goes on until it is finished.

```
"It may rain on Saturday"
   └▶ Gemini: check_weather()              ──▶ our code: "Saturday: Thunderstorm, 95% chance of rain"
   └▶ Gemini: move_stop("s6", day 3, 16:30) ──▶ our code: day 3 as it is now, or what went wrong
   └▶ Gemini: "I moved the beach to Sunday, because Saturday looks wet."
```

1. **Tools** (`backend/trip_tools.py`). `check_weather`, `search_guide`, `move_stop`, `add_stop`, `remove_stop`, `set_note` and `set_trip_length`. Each has a Pydantic model, which Gemini gets as a JSON schema and which checks what comes back. The model only ever names a tool and its arguments. Our code does the work.
2. **The loop** (`backend/assistant.py`). Run the tools the model asks for, send back the results, ask again. It stops when the model replies without asking for a tool, or after 7 rounds or 90 seconds. Without a limit, a confused model could use up the free quota.
3. **Mistakes go back to the model.** A made-up stop, a day that doesn't exist or a badly written time comes back as an error it can read, so it can try something else.
4. **Small edits, not a new plan.** Each stop has an id, and only the tools can change one. Stops nobody asked about can't be lost or reworded, and keep their map pins and notes.
5. **You can see what it did.** The list under each reply is written by our code from the tools that ran, not by the model. Changes show up at once, and one press undoes them.
6. **The forecast comes from the browser**, which has already loaded it for the page. Open-Meteo limits requests by address, and a server shares its address with many other sites.
7. **The guide is a tool too.** `search_guide` is the vector search described below, so ideas for a rainy day come from real articles.

`evals/assistant.py` gives the real model a 3-day trip with a made-up storm on day 2. It scores the plan that comes out: is the beach on a dry day, is anything lost, were the other days left alone?

## Trip rehearsal

The other AI features write or change a plan. This one tests it: a simulation with AI at both ends.

```
open trip + who's coming + forecast + map pins
   └▶ how hard is each stop?      ratings.json, or Gemini for stops people add themselves
   └▶ play every day              our code (backend/rehearsal.py): energy, walking, rain, heat, lateness, meals
   └▶ what would they say?        Gemini, only about what happened in the log
   └▶ "Fix it for me"             our code (backend/repair.py): try a change, play it again, keep the best
```

1. **The model judges, the code counts.** Whether a fort is a hard climb is a judgement. How tired someone is after three of them is a sum. Keeping sums in code makes two plans comparable.
2. **Ratings are kept.** The model's ratings differed a little each time, so the same plan got 54 for one visitor and 71 for another. `backend/build_ratings.py` now rates the catalogue once, into a file that can be corrected by hand. Stops people add themselves are rated on the spot and reused for the next rehearsal.
3. **The fix is a search, not a prompt.** At first the trip assistant got the list of problems. In one test it took a plan from 54 to 25, because it can't foresee what a change does. `repair.py` can: it tries every small change, keeps the best, and repeats (hill climbing). It never loses a stop someone chose, and never ends up worse.
4. **Voices can't invent.** They may only use the log, and lines for stops or people that don't exist are dropped. Without them the rehearsal still works.
5. **Rules of thumb.** How fast people tire is an estimate, not science. The numbers are at the top of `rehearsal.py`. The forecast is for whole days, so a wet day counts as wet all day.

The idea is close to [AlterAtlas](https://arxiv.org/abs/2607.16565), a research system that plays single-day walking routes for made-up travellers. This one plays whole trips with the forecast.

## Scam practice

```
once:       guide articles ─▶ Gemini writes scenes ─▶ code checks each quote ─▶ scenes.json
each line:  scene + the talk so far ─▶ the actor answers, and says whether the talk is over
at the end: the whole talk ─▶ the coach sorts each line into one of five kinds ─▶ code works out the score
```

1. **Only reported tricks.** `backend/build_scenes.py` has Gemini turn the guide's warnings into scenes. Each one must quote its article word for word, and code throws it away if the quote isn't there. The result was then read and edited by hand: 22 scenes for 16 destinations. Other destinations don't show this section.
2. **Two prompts, two jobs.** The actor stays in its role and never gives advice. The coach never plays. One prompt doing both tends to break character.
3. **The model sorts, the code counts.** Each line is a refusal, a check, a stall, some ground given, or a yes. Later lines weigh more, and being fooled caps the score at 30.
4. **It knows when to stop.** If someone seems to be in real trouble, the actor is replaced by a fixed message about getting help, and nothing is scored.
5. **Nothing is stored.** The page sends the whole talk each time, so the backend keeps no state.

## Travel guide

This is retrieval-augmented generation (RAG). A model on its own answers from memory, which can be wrong and has no sources. Here it gets the right passages to read first, and may use nothing else.

```
Once, on a developer's computer (backend/build_library.py):
Wikivoyage articles ──▶ passages of about 1,500 characters ──▶ a vector for each ──▶ backend/library/

For every question (backend/guide.py):
question ──▶ its vector ──▶ the 6 closest passages ──▶ Gemini answers from them ──▶ sources checked ──▶ page
```

1. **Passages.** Articles are cut by section ("Get in", "Eat", "Stay safe"), keeping paragraphs whole. A whole article would bury the one useful line, and a single sentence would lose what it is about.
2. **Embeddings** (`backend/library.py`). Gemini turns each passage into 768 numbers that stand for its meaning, so "will I feel sick when I arrive?" finds a passage on altitude.
3. **Vector search.** The question gets a vector too. Multiplying it with all the others gives their cosine similarity, and the 6 highest win. With about 1,300 passages this takes a few milliseconds in NumPy, so there is no vector database to run. With hundreds of thousands, one such as pgvector would be the next step.
4. **The answer** (`backend/guide.py`). The passages are numbered in the prompt, and the model has to cite them like `[2]`. An answer without a citation is refused and asked for again. Numbers that don't exist are removed, and the rest become links to the exact version of the article that was read.
5. **"I don't know" is allowed.** The model reports whether the passages answer the question, and the page says so if they don't.

The checks prove that an answer has real sources, not that it reads them correctly. `evals/guide.py` measures that with questions whose right article and key fact are known, including some the guide should decline.

The articles are by [Wikivoyage](https://en.wikivoyage.org/) contributors, under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). That licence also covers the text in `backend/library/`, and the page credits them under each answer. To refresh the articles, run `python -m backend.build_library`.

## Landmark photos

This is multimodal AI: the model gets a picture and words in the same prompt.

```
photo ──▶ shrunk in the browser ──POST /api/landmark──▶ Gemini (photo + rules + catalogue)
                                                          │  name, clues, how certain, ids
page ◀── add to trip / plan a trip ◀── ids checked ◀──────┘
```

1. **The photo is redrawn in the browser** (`src/utils/photo.js`), at most 1,024 pixels wide or high. That makes a large phone photo a small upload, turns an iPhone's HEIC into JPEG in Safari, and drops the hidden location data. The backend only takes JPEGs up to 2 MB and doesn't store them.
2. **Clues first** (`LandmarkGuess` in `backend/schemas.py`). A model writes its answer from top to bottom, so the schema asks what it can see before it asks for a name. The page shows those clues, so people can judge the answer.
3. **"I don't know" is allowed.** The model says if it is certain, if it is only likely, or if the photo could be anywhere. The page words its answer to match.
4. **The catalogue decides** (`backend/landmark.py`). Made-up ids are dropped, and a listed place always gets its real destination, whatever the model paired it with.
5. **Adding it.** A place the destination lists joins the plan at once. Any other landmark opens the "Add a stop" form with its name filled in. Its map pin comes from OpenStreetMap, because a model's coordinates can be made up.

`evals/landmark.py` sends 12 of the site's own photos to the real model: 10 landmarks, and two ordinary bays where the right answer is that it can't tell.

## Setting up the AI features (free)

1. Create a key at [Google AI Studio](https://aistudio.google.com/apikey), in a project without billing so it can never cost money.
2. In Vercel: **Settings > Environment Variables**, add `GEMINI_API_KEY` for Production and Preview, then redeploy.

Good to know: the free tier has [limits](https://aistudio.google.com/rate-limit) shared by everyone using the site, and Google may use what people type and the photos they add to improve its products. Its [terms](https://ai.google.dev/gemini-api/terms) don't allow offering the free tier to people in the EEA, Switzerland or the UK, so `backend/main.py` turns them away there.

### Working on them

```bash
python -m venv .venv && source .venv/bin/activate   # Windows: .venv\Scripts\activate
pip install -r requirements-dev.txt
export GEMINI_API_KEY=...                           # Windows PowerShell: $env:GEMINI_API_KEY="..."
uvicorn api.index:app --reload --port 8000          # next to `npm run dev`, which passes /api on to it

pytest                                              # no key needed
python -m evals.run                                 # or --url https://trippy-toe.vercel.app
python -m evals.guide                               # the same for the travel guide
python -m evals.assistant                           # and the trip assistant, which needs no server running
python -m evals.landmark                            # and landmark photos
python -m evals.rehearsal                           # and the trip rehearsal, without a server
python -m evals.practice                            # and scam practice
```

Run `npm run catalogue` after changing `src/data`, so the planner knows about it, then `python -m backend.build_ratings` for the rehearsal.

## Project structure

```
api/index.py                    # Where Vercel starts the Python backend
backend/                        # main (web API), gemini (calls and errors), schemas
                                # AI planner: planner, prompt, catalogue
                                # Trip assistant: assistant (the loop), trip_tools
                                # Travel guide: guide, library (search), build_library
                                # Landmark photos: landmark
                                # Trip rehearsal: rehearsal, repair, build_ratings
                                # Scam practice: practice, build_scenes
evals/                          # Scores the real model's answers
tests/                          # Backend tests, without the real model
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
│   ├── usePlanChat.js          # The conversation with the AI planner
│   ├── useTripAssistant.js     # The conversation with the trip assistant
│   ├── useRehearsal.js         # Rehearsing and fixing the open trip
│   ├── useScamPractice.js      # A practice talk and its review
│   ├── useSavedTrips.js        # Saved trips, on the device or in the account
│   ├── usePlaceSearch.js       # Finding the place of a stop someone adds
│   └── useLocalStorage.js      # Persisted state
├── utils/
│   ├── api.js                  # Calls the Python backend
│   ├── aiPlanner.js            # Itinerary generator for the search form (rules, not AI)
│   ├── chatTrip.js             # Turns the AI planner's trip into the app's
│   ├── photo.js                # Shrinks a photo and drops its location before it is sent
│   ├── landmarkTrip.js         # Adds a landmark to a trip, or plans one around it
│   ├── assistantTrip.js        # The open trip to and from the trip assistant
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
    ├── SplashLoader, Navbar, SearchHero, HeroGlobe, TripChat, TripAssistant, TripRehearsal, ScamPractice, AskGuide, PhotoSearch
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
