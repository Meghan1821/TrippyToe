# TrippyToe: Feature Roadmap

Ideas taken from the features that make MakeMyTrip, Goibibo, Cleartrip, EaseMyTrip, Booking.com and Airbnb work, adjusted to TrippyToe's strength, which is **planning** rather than booking.
They are grouped into phases. Each phase can ship on its own, and the free-tier tools needed are noted.

Effort: 🟢 small (≤1 day) · 🟡 medium (2–5 days) · 🔴 large (1–3 weeks)

---

## Phase 1: Core "real app" features (no backend needed)

| # | Feature | Reference | Effort | Notes |
|---|---------|-----------|--------|-------|
| 1 | **Date picker instead of "number of days"** | MMT/Goibibo search bar | 🟢 | Pick from and to dates. Shows weekday names in the itinerary and enables season warnings ("Monsoon in Goa"). |
| 2 | **Travellers & rooms selector** | MMT "Rooms & Guests" | 🟢 | Adults, children and rooms. Multiply costs and pick room types to match. |
| 3 | **Origin city ("From")** | Every OTA | 🟢 | Needed for realistic transport prices (Delhi→Goa vs Mumbai→Goa). |
| 4 | **Recent searches** | MMT, Goibibo home | 🟢 | Last 5 searches as chips under the search bar (localStorage). |
| 5 | **Filters & sort on hotels** | MMT hotel listing | 🟡 | Price slider, star rating, amenities (pool, breakfast, free cancellation), sort by price or rating. |
| 6 | **Drag-and-drop itinerary editing** | Wanderlog, TripIt | 🟡 | Reorder activities, move one to another day, add a custom stop or note. |
| 7 | **Trip budget breakdown chart** | Goibibo "fare breakup" | 🟢 | Donut chart: stay, transport, food, activities. The budget-vs-estimate check is already in place. |
| 8 | **Packing checklist** | TripIt, PackPoint | 🟢 | Generated from destination, season and trip length. Tick items off, saved locally. |
| 9 | **Download itinerary as PDF** | MMT e-tickets | 🟢 | Print works now. A styled PDF (react-pdf) would look more professional. |
| 10 | **Dark mode** | n/a | 🟢 | Tailwind `dark:` classes plus a toggle. |
| 11 | **Installable PWA + offline itinerary** | MMT app | 🟡 | `vite-plugin-pwa`. Saved trips open offline on a plane. |
| 12 | **Hindi + regional language support** | MMT (Hindi), Goibibo | 🟡 | `react-i18next`. A big plus for the Indian market. |

## Phase 2: Accounts & social (free backend: Supabase or Firebase)

| # | Feature | Reference | Effort | Notes |
|---|---------|-----------|--------|-------|
| 13 | **Login (Google / phone OTP)** | MMT, Goibibo | 🟡 | Supabase Auth free tier. Saved trips sync across devices. |
| 14 | **Collaborative trip planning** | Wanderlog | 🔴 | Invite friends to a trip. Shared editing and voting on attractions. |
| 15 | **Reviews & ratings with photos** | MMT/Booking reviews | 🟡 | Users rate attractions and hotels they visited. |
| 16 | **Traveller Q&A per destination** | Tripadvisor forums | 🟡 | "Is Goa safe in July?" Community answers. |
| 17 | **Wishlist / bucket-list map** | Airbnb wishlists | 🟢 | Heart destinations and show them on a world map. |
| 18 | **Referral rewards / TrippyCoins** | goCash (Goibibo), MMT Black | 🟡 | Points for sharing plans and writing reviews. Good for growth. |
| 19 | **Price-drop & trip reminders** | MMT fare alerts | 🟡 | Email (Resend free tier) or web push before the trip: "Pack sunscreen, 3 days to go". |

## Phase 3: Live data (free API tiers)

| # | Feature | Reference | Effort | Free source |
|---|---------|-----------|--------|-------------|
| 20 | **Interactive map of the itinerary** | Google Trips, Wanderlog | 🟡 | Leaflet + OpenStreetMap (free, no key). Pins per day, route lines. |
| 21 | **Weather forecast for trip dates** | MMT "weather at destination" | 🟢 | Open-Meteo API (free, no key). |
| 22 | **Live currency rates** | n/a | 🟢 | Frankfurter API (free, no key). Replaces the hard-coded rates in `currency.js`. |
| 23 | **Real AI itineraries** | MMT "Myra" assistant | 🟡 | A Vercel serverless function calls an LLM API. The current planner is template-based. |
| 24 | **AI trip chat assistant** | MMT Myra, Booking AI | 🟡 | "Make day 2 more relaxed" or "add a vegetarian dinner spot". |
| 25 | **Real attraction photos & details** | Tripadvisor | 🟡 | Wikipedia / Wikimedia API (free). Fixes the dead Unsplash photos for good. |
| 26 | **Search any city worldwide** | All OTAs | 🟡 | Photon / Nominatim geocoding (free) for autocomplete beyond the built-in 59 destinations. |
| 27 | **Visa requirement checker** | MMT "Visa" tab | 🟡 | "Indian passport → Thailand: visa on arrival". Start with a static dataset. |

## Phase 4: Booking & monetisation (affiliate first, never handle payments yourself early on)

| # | Feature | Reference | Effort | Notes |
|---|---------|-----------|--------|-------|
| 28 | **"Book this hotel" affiliate links** | Every OTA | 🟢 | Booking.com / Agoda / Hotels.com affiliate programmes. Earn commission without building payments. |
| 29 | **Flight & train search deep-links** | MMT, ixigo, ConfirmTkt | 🟢 | Link to Skyscanner/ixigo with origin, destination and date pre-filled. |
| 30 | **Activities & tours** | MMT Activities, Klook | 🟢 | GetYourGuide / Klook affiliate widgets per attraction. |
| 31 | **Holiday packages** | MMT/Goibibo "Holidays" | 🔴 | Curated bundles (stay + transfers + tours) with day-wise plans. TrippyToe already generates these. |
| 32 | **Cab & airport transfers** | Goibibo cabs | 🟡 | Affiliate (e.g. Savaari, Uber deep-links). |
| 33 | **Travel insurance add-on** | MMT, Cleartrip | 🟡 | Affiliate (Acko, Digit). |
| 34 | **Offers & coupon strip** | MMT/Goibibo home banners | 🟢 | Rotating deals carousel. The carousel component can be reused. |

## Phase 5: Make the AR feature real

The repo already has `ARViewPage.jsx` and `ARViewerModal.jsx`, but **nothing links to them**, so the AR feature is currently unreachable.
On Vercel the site is HTTPS, so phone cameras will work. That removes the need for the ngrok tunnel input.

| # | Feature | Effort | Notes |
|---|---------|--------|-------|
| 35 | Re-add a `/ar/:placeId` route, lazy-loaded so it doesn't grow the main bundle | 🟢 | Use `React.lazy`. |
| 36 | "View in AR" button on itinerary activities, with the QR built from `window.location.origin` | 🟢 | |
| 37 | Real 3D landmark models via `<model-viewer>` (WebXR / Scene Viewer / Quick Look) | 🟡 | Free models from Sketchfab (check licences). |

---

## Technical debt worth fixing along the way

- **6 dead Unsplash photos** in `src/data` still need a replacement: Prague Old Town Square, Tango Milonga Show, Uluwatu Temple, Bergen's Bryggen, Valley of the Kings, and one shared by Chatuchak, Dubai Mall, Grand Bazaar and Sentosa. A placeholder is shown for now. Replace the URLs or move to #25.
- **TypeScript**: migrate gradually (`.jsx` → `.tsx`). The destination data shape benefits most.
- **Tests**: Vitest for `aiPlanner`, `useTripUrl` and `destinationGenerator`. Playwright for the search → plan → share flow.
- **Analytics**: Vercel Web Analytics (free tier) to see which destinations people plan.
- **Move destination data to JSON / a database** once it grows past a few hundred entries. Load it on demand instead of bundling.
- **ESLint + Prettier**: the old `lint` script referenced ESLint, which was never installed.

## Suggested order

1 → 3 → 21 → 20 → 22 → 28/29 (first revenue) → 13 → 23 → 11 → the rest.
