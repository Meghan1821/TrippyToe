import React, { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Share2, Printer, Heart, Check } from 'lucide-react';

import SplashLoader        from './components/SplashLoader';
import Navbar              from './components/Navbar';
import SearchHero          from './components/SearchHero';
import TripChat            from './components/TripChat';
import PhotoSearch         from './components/PhotoSearch';
import AskGuide            from './components/AskGuide';
import ScamPractice        from './components/ScamPractice';
import PlaceSelector       from './components/PlaceSelector';
import ItineraryDisplay    from './components/ItineraryDisplay';
import HotelSuggestions    from './components/HotelSuggestions';
import TravelSuggestions   from './components/TravelSuggestions';
import PopularDestinations from './components/PopularDestinations';
import PlanFeatures        from './components/PlanFeatures';
import DestinationGrid     from './components/DestinationGrid';
import SettingsModal       from './components/SettingsModal';
import SavedTripsModal     from './components/SavedTripsModal';
import AccountModal        from './components/AccountModal';
import TripSummary         from './components/TripSummary';
import ARErrorBoundary     from './components/ARErrorBoundary';
import DirectionsLink      from './components/DirectionsLink';

import { findDestinationById, findPlaceById } from './data';
import { generateAIItinerary }       from './utils/aiPlanner';
import { addPlace, addStop, daysFromPlan, dropPlace, fitDays, placesIn, planFromItinerary, readPlan, strandedStops, writePlan } from './utils/planEdits';
import { tripWithLandmark }          from './utils/landmarkTrip';
import { findOrGenerateDestination } from './utils/destinationGenerator';
import { prefersCalm }               from './utils/screenTransition';
import { sizedImage }                from './utils/image';
import { destinationDirections }     from './utils/directions';
import { conversionRates }          from './utils/currency';
import { formatRange }               from './utils/dates';
import { clampTravellers }           from './utils/costs';
import { findCity }                  from './data/cities';
import { useLocalStorage }           from './hooks/useLocalStorage';
import { useAccount }                from './hooks/useAccount';
import { useSavedTrips }             from './hooks/useSavedTrips';
import { useForecast }               from './hooks/useForecast';
import { useWaysThere }              from './hooks/useWaysThere';
import { usePlanChat }               from './hooks/usePlanChat';
import { useTripUrl, buildTripUrl, buildArUrl, savedTripKey } from './hooks/useTripUrl';

// Loaded on demand so AR (and the QR library) stays out of the main bundle
const ARViewPage    = lazy(() => import('./components/ARViewPage'));
const ARViewerModal = lazy(() => import('./components/ARViewerModal'));

const TRIP_SECTIONS = [
  { id: 'plan',          label: 'Plan' },
  { id: 'places',        label: 'Places' },
  { id: 'stay',          label: 'Stay' },
  { id: 'getting-there', label: 'Getting there' },
  { id: 'tips',          label: 'Tips' },
  { id: 'photo',         label: 'Photo' },
  { id: 'guide',         label: 'Ask' },
];

// Browsers and chat apps cope with links this long. Longer ones start to break.
const MAX_LINK = 6000;

const scrollToSection = (id) => document.getElementById(id)?.scrollIntoView({
  behavior: prefersCalm() ? 'auto' : 'smooth',
});

export default function App() {
  // Splash only on the first visit of a browser session, and never on a shared/deep link
  const [isLoading, setIsLoading] = useState(() =>
    !sessionStorage.getItem('tt_splash_seen') && !window.location.search && window.location.pathname === '/');
  const finishSplash = useCallback(() => {
    sessionStorage.setItem('tt_splash_seen', '1');
    setIsLoading(false);
  }, []);

  const [selectedCurrency, setSelectedCurrency] = useLocalStorage('tt_currency', 'INR');
  const [selectedRegion, setSelectedRegion]     = useLocalStorage('tt_region', 'India');
  // Where this person sets off from and with how many, for their next trip
  const [homeCity, setHomeCity]                 = useLocalStorage('tt_origin', null);
  const [partySize, setPartySize]               = useLocalStorage('tt_travellers', 2);
  const account = useAccount();
  const { trips: savedTrips, add: addSavedTrip, remove: removeSavedTrip, synced } = useSavedTrips(account);
  const [isAccountOpen, setIsAccountOpen]       = useState(false);
  const [isSettingsOpen, setIsSettingsOpen]     = useState(false);
  const [isSavedOpen, setIsSavedOpen]           = useState(false);
  const [budgetUSD, setBudgetUSD]               = useState(null); // only set when the user enters one
  const [toast, setToast]                       = useState(null);
  const toastTimer = useRef(null);
  const chat = usePlanChat(selectedCurrency); // kept here, so it is still there on the way back from a trip

  /* ── Trip state lives in the URL (?dest=…&from=…&days=…&tier=…) ── */
  const [trip, setTrip, { openAR, closeAR }] = useTripUrl();
  const { start, days, tier: budgetTier } = trip;
  const excludedKey = trip.excluded.join(',');

  const activeDestination = useMemo(() => {
    if (trip.dest) return findDestinationById(trip.dest);
    if (trip.q)    return findOrGenerateDestination(trip.q);
    return null;
  }, [trip.dest, trip.q]);

  // Set once the itinerary has been edited. Until then it is worked out from the trip's details.
  const plan = useMemo(() => activeDestination && trip.plan != null
    ? readPlan(trip.plan, activeDestination, days)
    : null,
  [activeDestination, trip.plan, days]);

  const selectedPlaceIds = useMemo(() => {
    if (!activeDestination) return [];
    if (plan) return placesIn(plan);
    const excluded = new Set(excludedKey.split(',').filter(Boolean));
    return activeDestination.places.map(p => p.id).filter(id => !excluded.has(id));
  }, [activeDestination, excludedKey, plan]);

  const itinerary = useMemo(() => {
    if (!activeDestination) return null;
    const suggested = generateAIItinerary({ destination: activeDestination, startDate: start, days, budgetTier, selectedPlaceIds });
    return plan
      ? { ...suggested, days: daysFromPlan(plan, { destination: activeDestination, startDate: start, budgetTier }) }
      : suggested;
  }, [activeDestination, start, days, budgetTier, selectedPlaceIds, plan]);

  // The travel guide has read about the destinations in the catalogue, not about every place on earth
  const hasGuide = Boolean(activeDestination && findDestinationById(activeDestination.id));
  const directions = activeDestination && destinationDirections(activeDestination);
  const forecast = useForecast(activeDestination, start, days);
  const route = useWaysThere(activeDestination, trip);

  /* ── AR view (/ar/:placeId) ── */
  const isAROpen = trip.arPlaceId !== null;
  const arPlace = useMemo(() => isAROpen
    ? activeDestination?.places.find(p => p.id === trip.arPlaceId) || findPlaceById(trip.arPlaceId)
    : null,
  [isAROpen, trip.arPlaceId, activeDestination]);
  const [qrPlace, setQrPlace] = useState(null);

  // Under the AR view the planner stays mounted, so closing it returns to the same day and
  // scroll position. A direct /ar/ link skips the planner until it is needed.
  const plannerShown = useRef(false);
  if (!isAROpen) plannerShown.current = true;

  useEffect(() => {
    if (isAROpen) setQrPlace(null);
  }, [isAROpen]);

  // The splash and the AR view cover the page, so it must not scroll or take focus behind them
  const isCovered = isAROpen || isLoading;
  useEffect(() => {
    if (!isCovered) return undefined;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, [isCovered]);

  // Phones go straight to the camera; computers get a QR code to continue on a phone
  const handleViewAR = (place) => {
    if (window.matchMedia('(pointer: coarse)').matches) openAR(place.id);
    else setQrPlace(place);
  };

  useEffect(() => {
    if (isAROpen) {
      document.title = `${arPlace ? `${arPlace.name} in AR` : 'AR view'} | TrippyToe`;
      return;
    }
    document.title = activeDestination
      ? `${days}-Day ${activeDestination.name} Trip Plan | TrippyToe`
      : 'TrippyToe - Smart Travel Planner & Day-by-Day Itineraries';
  }, [activeDestination, days, isAROpen, arPlace]);

  const showToast = (text, onUndo = null) => {
    clearTimeout(toastTimer.current);
    setToast({ text, onUndo });
    toastTimer.current = setTimeout(() => setToast(null), onUndo ? 7000 : 2500);
  };

  /* ── Navigation ── */
  const destParams = (destination) =>
    findDestinationById(destination.id) ? { dest: destination.id } : { q: destination.name };

  const usual = { origin: findCity(homeCity)?.id ?? null, travellers: clampTravellers(Number(partySize) || 2) };
  const rememberUsual = ({ origin, travellers }) => {
    if (origin !== undefined) setHomeCity(origin);
    if (travellers !== undefined) setPartySize(travellers);
  };

  const handleSearch = ({ destination, origin = usual.origin, travellers = usual.travellers, start = null, days, budgetTier, customBudget, plan = null }) => {
    setBudgetUSD(customBudget ?? null);
    rememberUsual({ origin, travellers });
    const next = { ...destParams(destination), origin, travellers, start, days, tier: budgetTier, excluded: [] };
    if (plan) next.plan = writePlan(plan);
    // The stops matter more than the notes on them
    if (plan && buildTripUrl(next).length > MAX_LINK) next.plan = writePlan(plan.map(stops => stops.map(s => ({ ...s, note: '' }))));
    setTrip(next, { toTop: true });
  };

  const handleExploreById = (destId) => {
    const dest = findDestinationById(destId);
    if (dest) handleSearch({ destination: dest, days: 4, budgetTier: 'midRange' });
  };

  const goHome = () => {
    setTrip({}, { toTop: true });
  };

  // Tweaks to the current trip replace the history entry instead of stacking up Back presses
  const updateTrip = (changes) => {
    rememberUsual(changes);
    if (plan && changes.days && changes.days !== days) {
      const moved = strandedStops(plan, changes.days).length > 0;
      if (editPlan(fitDays(plan, changes.days), { days: changes.days }) && moved) {
        showToast(`Stops from the days you removed are now on day ${changes.days}`, undoTo(trip));
      }
      return;
    }
    if (plan) replaceTrip({ ...trip, ...changes });
    else setTrip({ ...trip, ...changes }, { replace: true });
  };

  /* ── Editing the itinerary ── */

  // A saved trip follows its edits, so nobody has to remember to save again
  const replaceTrip = (next) => {
    const from = savedTripKey(latestTrip.current);
    const to = savedTripKey(next);
    if (from !== to && savedTrips.some(t => t.url === from)) {
      addSavedTrip(savedEntry(next));
      removeSaved(from);
    }
    setTrip(next, { replace: true });
  };

  const undoTo = (before) => () => {
    setToast(null);
    // Only while that trip is still open
    if (latestTrip.current.dest === before.dest && latestTrip.current.q === before.q) latestReplace.current(before);
  };

  /** Returns false, and changes nothing, when the edits no longer fit in a link */
  const editPlan = (nextPlan, changes = {}) => {
    const next = { ...trip, ...changes, plan: writePlan(nextPlan), excluded: [] };
    if (buildTripUrl(next).length > MAX_LINK) {
      showToast('This plan is full. Shorten a note or remove a stop first');
      return false;
    }
    replaceTrip(next);
    return true;
  };

  const handleEditPlan = (nextPlan, message) => {
    const done = editPlan(nextPlan);
    if (done && message) showToast(message, undoTo(trip));
    return done;
  };

  /** Returns what undoes it, or null if the plan doesn't fit */
  const applyAssistantPlan = (nextPlan) =>
    editPlan(nextPlan, { days: nextPlan.length }) ? undoTo(trip) : null;

  const addOwnStop = (day, stop) =>
    handleEditPlan(addStop(plan || planFromItinerary(itinerary), day, stop), `${stop.body} added to day ${day + 1}`);

  const resetPlan = () => {
    replaceTrip({ ...trip, plan: null });
    showToast('Back to the suggested plan', undoTo(trip));
  };

  const handleTogglePlace = (placeId) => {
    if (plan) {
      const { name } = activeDestination.places.find(p => p.id === placeId);
      if (selectedPlaceIds.includes(placeId)) {
        handleEditPlan(dropPlace(plan, placeId), `${name} removed`);
      } else {
        const [next, day, lastDay] = addPlace(plan, placeId, activeDestination);
        handleEditPlan(next, `${name} added to ${day === lastDay ? 'day' : 'days'} ${day}${day === lastDay ? '' : ` to ${lastDay}`}`);
      }
      return;
    }
    const excluded = trip.excluded.includes(placeId)
      ? trip.excluded.filter(id => id !== placeId)
      : [...trip.excluded, placeId];
    updateTrip({ excluded });
  };

  /* ── Share / Save ── */
  const currentKey = savedTripKey(trip);
  const isSaved = savedTrips.some(t => t.url === currentKey);
  const savedEntry = (saved) => ({
    url: savedTripKey(saved),
    name: activeDestination.name,
    image: activeDestination.image,
    params: { ...saved },
    savedAt: Date.now(),
  });

  // An Undo button can be pressed several edits after it was made
  const latestTrip = useRef(trip);
  latestTrip.current = trip;
  const latestReplace = useRef(replaceTrip);
  latestReplace.current = replaceTrip;

  const handleShare = async () => {
    const url = window.location.href;
    const title = `${days}-day ${activeDestination.name} trip plan`;
    if (navigator.share) {
      try { await navigator.share({ title, text: `Check out my ${title}${start ? ` (${formatRange(start, days)})` : ''} on TrippyToe`, url }); return; }
      catch (e) { if (e.name === 'AbortError') return; }
    }
    try {
      await navigator.clipboard.writeText(url);
      showToast('Link copied. Paste it anywhere to share this plan');
    } catch {
      showToast('Could not copy it. Copy the link from the address bar instead');
    }
  };

  const removeSaved = (url) =>
    removeSavedTrip(url).catch(() => showToast('Could not remove it. Please try again'));

  const toggleSave = () => {
    if (isSaved) {
      removeSaved(currentKey);
      showToast('Removed from saved trips');
    } else {
      addSavedTrip(savedEntry(trip));
      showToast('Trip saved');
    }
  };

  const openAccount = () => {
    account.load(); // starts now, so Google's window can open straight from the button press
    setIsSavedOpen(false);
    setIsAccountOpen(true);
  };

  const openSavedTrip = (saved) => {
    setIsSavedOpen(false);
    setTrip(saved.params, { toTop: true });
  };

  const arView = isAROpen && (
    <ARErrorBoundary>
      <Suspense fallback={
        <div role="status" className="fixed inset-0 z-50 flex items-center justify-center bg-sea-pale text-ink font-bold">
          Opening AR view…
        </div>
      }>
        <ARViewPage key={trip.arPlaceId} place={arPlace} onExit={closeAR} />
      </Suspense>
    </ARErrorBoundary>
  );

  if (!plannerShown.current) return arView;

  return (
    <>
    {arView}
    {isLoading && <SplashLoader onComplete={finishSplash} />}
    {/* React 18 only passes `inert` through as a string */}
    <div className="relative flex min-h-screen flex-col" inert={isCovered ? '' : undefined}>

      <Navbar
        onHome={goHome}
        showNewTrip={Boolean(activeDestination)}
        onOpenSaved={() => setIsSavedOpen(true)}
        savedCount={savedTrips.length}
        selectedCurrency={selectedCurrency}
        currencySymbol={conversionRates[selectedCurrency]?.symbol}
        onOpenSettings={() => setIsSettingsOpen(true)}
        showAccount={account.enabled}
        accountEmail={account.user?.email}
        onOpenAccount={openAccount}
      />

      {activeDestination ? (
        <main className="flex-1">
          {/* ── Trip photo ── */}
          <div data-stage className="relative overflow-hidden bg-sea text-white print:bg-white print:text-ink">
            <img
              key={activeDestination.image}
              src={sizedImage(activeDestination.image, 1800)}
              srcSet={[900, 1800].map(w => `${sizedImage(activeDestination.image, w)} ${w}w`).join(', ')}
              sizes="(max-width: 700px) 170vw, 100vw"
              alt=""
              className="sink absolute inset-0 h-full w-full object-cover print:hidden"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-sea-dark/80 via-sea-dark/40 to-transparent print:hidden" />
            <div className="absolute inset-0 bg-gradient-to-b from-sea-dark/60 via-transparent to-sea-dark/70 print:hidden" />
            <div className="container relative pb-[104px] pt-[170px] sm:pt-[230px] print:py-4">
              <h1 className="text-balance font-display text-[clamp(52px,8vw,104px)] leading-none">{activeDestination.name}</h1>
              <p className="mt-4 max-w-[620px] text-lg leading-relaxed">{activeDestination.description}</p>
              <DirectionsLink {...directions} className="mt-6 border-white">Directions to {directions.to}</DirectionsLink>
              {start && <p className="mt-2 hidden font-bold print:block">{formatRange(start, days)}</p>}
            </div>
          </div>

          <TripSummary
            destination={activeDestination}
            trip={trip}
            route={route}
            onChange={updateTrip}
            selectedCurrency={selectedCurrency}
            budgetUSD={budgetUSD}
          />

          {/* ── Section links: the page is one long column on phones ── */}
          <nav aria-label="On this page" className="rail sticky top-0 z-20 mt-6 border-b border-line bg-white lg:hidden print:hidden">
            <div className="flex w-max gap-1 px-2.5">
              {TRIP_SECTIONS.filter(s => s.id !== 'guide' || hasGuide).map(s => (
                <button key={s.id} onClick={() => scrollToSection(s.id)} className="min-h-[52px] px-2.5 font-bold hover:text-ember focus-visible:-outline-offset-4">
                  {s.label}
                </button>
              ))}
            </div>
          </nav>

          <div className="container grid gap-14 pb-20 pt-9 lg:grid-cols-[minmax(0,1fr)_350px] lg:pt-16">
            <div id="plan" className="min-w-0 scroll-mt-20">
              <ItineraryDisplay
                key={activeDestination.id}
                trip={trip}
                onAssistantPlan={applyAssistantPlan}
                plan={plan || planFromItinerary(itinerary)}
                isEdited={Boolean(plan)}
                onEdit={handleEditPlan}
                onReset={resetPlan}
                onChangeDays={(next) => updateTrip({ days: next })}
                itinerary={itinerary}
                destination={activeDestination}
                forecast={forecast}
                arUrlFor={(place) => buildArUrl(place.id, trip)}
                onViewAR={handleViewAR}
                actions={
                  <div className="flex flex-wrap gap-2 print:hidden">
                    <button
                      onClick={toggleSave}
                      aria-pressed={isSaved}
                      className={`btn-secondary px-5 ${isSaved ? '!bg-sea !text-white' : ''}`}
                    >
                      <Heart className={`h-5 w-5 ${isSaved ? 'fill-current' : ''}`} /> {isSaved ? 'Saved' : 'Save'}
                    </button>
                    <button onClick={handleShare} className="btn-secondary px-5">
                      <Share2 className="h-5 w-5" /> Share
                    </button>
                    <button onClick={() => window.print()} className="btn-secondary !px-3.5" aria-label="Print or save as PDF" title="Print or save as PDF">
                      <Printer className="h-5 w-5" />
                    </button>
                  </div>
                }
              />
            </div>

            <aside className="flex min-w-0 flex-col gap-12">
              <PlaceSelector
                destination={activeDestination}
                selectedIds={selectedPlaceIds}
                onToggle={handleTogglePlace}
              />
              <HotelSuggestions
                destination={activeDestination}
                budgetTier={budgetTier}
                days={days}
                travellers={trip.travellers}
                selectedCurrency={selectedCurrency}
              />
              <TravelSuggestions
                destination={activeDestination}
                route={route}
                travellers={trip.travellers}
                selectedCurrency={selectedCurrency}
              />
              <section id="tips" className="scroll-mt-20">
                <h2 className="title-aside mb-1">Good to know</h2>
                <ul>
                  {activeDestination.tips.map((tip) => (
                    <li key={tip} className="border-b border-line py-4 leading-relaxed last:border-0">{tip}</li>
                  ))}
                </ul>
              </section>
            </aside>
          </div>
          <PhotoSearch
            key={`photo-${activeDestination.id}`}
            trip={{
              destination: activeDestination,
              days: itinerary.days,
              plan: plan || planFromItinerary(itinerary),
              placeIds: selectedPlaceIds,
              onAddPlace: handleTogglePlace,
              onAddStop: addOwnStop,
            }}
            onPlan={(landmark) => handleSearch(tripWithLandmark(landmark))}
          />
          <ScamPractice key={`practice-${activeDestination.id}`} destination={activeDestination} />
          {hasGuide && <AskGuide key={activeDestination.id} destination={activeDestination} />}
        </main>
      ) : (
        <main className="flex-1">
          <SearchHero onSearch={handleSearch} selectedCurrency={selectedCurrency} {...usual} paused={isCovered} />
          <TripChat chat={chat} selectedCurrency={selectedCurrency} onOpen={handleSearch} />
          <PhotoSearch onPlan={(landmark) => handleSearch(tripWithLandmark(landmark))} />
          <AskGuide />
          <PopularDestinations onExplore={handleExploreById} selectedCurrency={selectedCurrency} />
          <PlanFeatures />
          <DestinationGrid onSelect={(dest) => handleSearch({ destination: dest, days: 4, budgetTier: 'midRange' })} />
        </main>
      )}

      <footer className="bg-sea-dark text-sea-pale print:hidden">
        <div className="container flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-11">
          <span className="font-display text-[30px] leading-none text-white">TrippyToe</span>
          <span>Prices are indicative estimates, not live fares.</span>
          <span>© {new Date().getFullYear()} TrippyToe</span>
          <a href="/photo-credits.html" className="inline-flex min-h-[44px] items-center underline hover:text-white focus-visible:outline-white">Credits</a>
        </div>
      </footer>

      {isSettingsOpen && (
        <SettingsModal
          selectedRegion={selectedRegion}
          setSelectedRegion={setSelectedRegion}
          selectedCurrency={selectedCurrency}
          setSelectedCurrency={setSelectedCurrency}
          onClose={() => setIsSettingsOpen(false)}
        />
      )}

      {isSavedOpen && (
        <SavedTripsModal
          trips={savedTrips}
          onOpen={openSavedTrip}
          synced={synced}
          onSignIn={account.enabled && !account.user ? openAccount : null}
          onRemove={removeSaved}
          onClose={() => setIsSavedOpen(false)}
        />
      )}

      {isAccountOpen && (
        <AccountModal account={account} onDone={showToast} onClose={() => setIsAccountOpen(false)} />
      )}

      {qrPlace && (
        <ARErrorBoundary>
          <Suspense fallback={null}>
            <ARViewerModal
              place={qrPlace}
              // Edits can make the link too long to scan. AR works without the trip behind it.
              arUrl={window.location.origin + buildArUrl(qrPlace.id, plan ? {} : trip)}
              onClose={() => setQrPlace(null)}
              onLaunchAR={openAR}
            />
          </Suspense>
        </ARErrorBoundary>
      )}

      {toast && (
        <div
          role="status"
          // One with Undo stays up long enough to get in the way of a pop-up, so it goes underneath
          className={`fixed bottom-24 left-1/2 flex w-max max-w-[calc(100vw-32px)] -translate-x-1/2 animate-fade-in items-center gap-2 rounded-full bg-sea-dark px-5 py-3 font-semibold text-white shadow-ticket print:hidden ${toast.onUndo ? 'z-40' : 'z-50'}`}
        >
          <Check className="h-4 w-4 flex-none text-apricot" /> {toast.text}
          {toast.onUndo && (
            <button onClick={toast.onUndo} className="-my-2 -mr-2 min-h-[44px] flex-none rounded-full px-3 font-bold text-apricot underline hover:text-white focus-visible:outline-white">
              Undo
            </button>
          )}
        </div>
      )}
    </div>
    </>
  );
}
