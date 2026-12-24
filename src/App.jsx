import React, { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Share2, Printer, Heart, Minus, Plus, Check } from 'lucide-react';

import SplashLoader        from './components/SplashLoader';
import Navbar              from './components/Navbar';
import SearchHero          from './components/SearchHero';
import PlaceSelector       from './components/PlaceSelector';
import ItineraryDisplay    from './components/ItineraryDisplay';
import HotelSuggestions    from './components/HotelSuggestions';
import TravelSuggestions   from './components/TravelSuggestions';
import RecommendedCarousel from './components/RecommendedCarousel';
import DestinationGrid     from './components/DestinationGrid';
import SettingsModal       from './components/SettingsModal';
import SavedTripsModal     from './components/SavedTripsModal';
import TripDates           from './components/TripDates';
import ARErrorBoundary     from './components/ARErrorBoundary';

import { allDestinations, findDestinationById, findPlaceById } from './data';
import { generateAIItinerary }       from './utils/aiPlanner';
import { findOrGenerateDestination } from './utils/destinationGenerator';
import { sizedImage }                from './utils/image';
import { MIN_DAYS, MAX_DAYS, clampDays, formatRange } from './utils/dates';
import { useLocalStorage }           from './hooks/useLocalStorage';
import { useForecast }               from './hooks/useForecast';
import { useTripUrl, buildTripUrl, buildArUrl } from './hooks/useTripUrl';

// Loaded on demand so AR (and the QR library) stays out of the main bundle
const ARViewPage    = lazy(() => import('./components/ARViewPage'));
const ARViewerModal = lazy(() => import('./components/ARViewerModal'));

const TIERS = [
  { key: 'budget',   label: '$ Eco' },
  { key: 'midRange', label: '$$ Mid' },
  { key: 'luxury',   label: '$$$ Luxe' },
];

const FEATURES = [
  { icon: '🗺️', color: 'bg-orange-50 border-orange-200', title: 'Day-by-Day Planning',
    desc: 'A structured itinerary with morning, afternoon and evening activities — tailored to your budget and timeline.' },
  { icon: '🏨', color: 'bg-sky-50 border-sky-200', title: 'Curated Accommodations',
    desc: 'Hotel picks across budget, mid-range and luxury tiers with real pricing and top traveller-rated features.' },
  { icon: '🧭', color: 'bg-emerald-50 border-emerald-200', title: 'Smart Travel Suggestions',
    desc: 'Get the best transport options, local tips and travel hacks for every destination — fully customised for you.' },
];

const scrollToResults = () =>
  setTimeout(() => document.getElementById('planner-results')?.scrollIntoView({ behavior: 'smooth' }), 80);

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
  const [savedTrips, setSavedTrips]             = useLocalStorage('tt_saved_trips', []);
  const [isSettingsOpen, setIsSettingsOpen]     = useState(false);
  const [isSavedOpen, setIsSavedOpen]           = useState(false);
  const [budgetUSD, setBudgetUSD]               = useState(null); // only set when the user enters one
  const [toast, setToast]                       = useState(null);
  const toastTimer = useRef(null);

  /* ── Trip state lives in the URL (?dest=…&from=…&days=…&tier=…) ── */
  const [trip, setTrip, { openAR, closeAR }] = useTripUrl();
  const { start, days, tier: budgetTier } = trip;
  const excludedKey = trip.excluded.join(',');

  const activeDestination = useMemo(() => {
    if (trip.dest) return findDestinationById(trip.dest);
    if (trip.q)    return findOrGenerateDestination(trip.q);
    return null;
  }, [trip.dest, trip.q]);

  const selectedPlaceIds = useMemo(() => {
    if (!activeDestination) return [];
    const excluded = new Set(excludedKey.split(',').filter(Boolean));
    return activeDestination.places.map(p => p.id).filter(id => !excluded.has(id));
  }, [activeDestination, excludedKey]);

  const itinerary = useMemo(() => activeDestination
    ? generateAIItinerary({ destination: activeDestination, startDate: start, days, budgetTier, selectedPlaceIds })
    : null,
  [activeDestination, start, days, budgetTier, selectedPlaceIds]);

  const forecast = useForecast(activeDestination, start, days);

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
    if (!isAROpen) return;
    setQrPlace(null);
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, [isAROpen]);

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

  const showToast = (msg) => {
    clearTimeout(toastTimer.current);
    setToast(msg);
    toastTimer.current = setTimeout(() => setToast(null), 2500);
  };

  /* ── Navigation ── */
  const destParams = (destination) =>
    findDestinationById(destination.id) ? { dest: destination.id } : { q: destination.name };

  const handleSearch = ({ destination, start = null, days, budgetTier, customBudget }) => {
    setBudgetUSD(customBudget ?? null);
    setTrip({ ...destParams(destination), start, days, tier: budgetTier, excluded: [] });
    scrollToResults();
  };

  const handleExploreById = (destId) => {
    const dest = findDestinationById(destId);
    if (dest) handleSearch({ destination: dest, days: 4, budgetTier: 'midRange' });
  };

  const goHome = () => {
    setTrip({});
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Tweaks to the current trip replace the history entry instead of stacking up Back presses
  const updateTrip = (changes) => setTrip({ ...trip, ...changes }, { replace: true });

  const handleTogglePlace = (placeId) => {
    const excluded = trip.excluded.includes(placeId)
      ? trip.excluded.filter(id => id !== placeId)
      : [...trip.excluded, placeId];
    updateTrip({ excluded });
  };

  /* ── Share / Save ── */
  const currentUrl = buildTripUrl(trip);
  const isSaved = savedTrips.some(t => t.url === currentUrl);

  const handleShare = async () => {
    const url = window.location.href;
    const title = `${days}-day ${activeDestination.name} trip plan`;
    if (navigator.share) {
      try { await navigator.share({ title, text: `Check out my ${title}${start ? ` (${formatRange(start, days)})` : ''} on TrippyToe`, url }); return; }
      catch (e) { if (e.name === 'AbortError') return; }
    }
    try {
      await navigator.clipboard.writeText(url);
      showToast('Link copied — paste it anywhere to share this plan');
    } catch {
      showToast('Could not copy automatically — copy the address bar link');
    }
  };

  const toggleSave = () => {
    if (isSaved) {
      setSavedTrips(list => list.filter(t => t.url !== currentUrl));
      showToast('Removed from saved trips');
    } else {
      setSavedTrips(list => [{
        url: currentUrl,
        name: activeDestination.name,
        image: activeDestination.image,
        params: { ...trip },
        savedAt: Date.now(),
      }, ...list].slice(0, 50));
      showToast('Trip saved');
    }
  };

  const openSavedTrip = (saved) => {
    setIsSavedOpen(false);
    setTrip(saved.params);
    scrollToResults();
  };

  if (isLoading) return <SplashLoader onComplete={finishSplash} />;

  const arView = isAROpen && (
    <ARErrorBoundary>
      <Suspense fallback={
        <div role="status" className="fixed inset-0 z-50 flex items-center justify-center bg-black text-white text-sm font-semibold">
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
    {/* React 18 only passes `inert` through as a string */}
    <div className="min-h-screen bg-[#f8f5f0] text-[#1a1a2e] flex flex-col" inert={isAROpen ? '' : undefined}>

      <Navbar
        onHome={goHome}
        onOpenSaved={() => setIsSavedOpen(true)}
        savedCount={savedTrips.length}
        destinationCount={allDestinations.length}
        selectedCurrency={selectedCurrency}
        onOpenSettings={() => setIsSettingsOpen(true)}
      />

      <SearchHero onSearch={handleSearch} selectedCurrency={selectedCurrency} />

      {!activeDestination && (
        <section className="bg-white border-y border-slate-200 py-14">
          <div className="container">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {FEATURES.map((f) => (
                <div key={f.title} className={`flex items-start gap-4 p-6 rounded-2xl border ${f.color} hover-card`}>
                  <div className="text-3xl flex-shrink-0" aria-hidden="true">{f.icon}</div>
                  <div>
                    <h4 className="font-extrabold font-heading text-[#1a1a2e] text-base mb-1">{f.title}</h4>
                    <p className="text-slate-500 text-sm leading-relaxed">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {!activeDestination && <RecommendedCarousel onExplore={handleExploreById} />}

      <main id="planner-results" className="container py-12 flex-1 scroll-mt-16">
        {activeDestination && itinerary ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

            {/* ── Left Column ── */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="relative h-56 rounded-2xl overflow-hidden border border-slate-200 shadow-md">
                <img
                  src={sizedImage(activeDestination.image, 900)}
                  alt={activeDestination.name}
                  className="absolute inset-0 h-full w-full object-cover brightness-[0.7] bg-slate-300"
                />
                <div className="absolute inset-0 p-6 flex flex-col justify-end bg-gradient-to-t from-black/70 via-black/20 to-transparent">
                  <span className="text-amber-300 text-xs font-bold uppercase tracking-widest mb-1">
                    {activeDestination.bestTime && `Best time: ${activeDestination.bestTime}`}
                  </span>
                  <h2 className="text-2xl font-extrabold font-heading text-white mb-1">{activeDestination.name}</h2>
                  <p className="text-white/80 text-xs line-clamp-2 leading-relaxed">{activeDestination.description}</p>
                </div>
              </div>

              <PlaceSelector
                destination={activeDestination}
                selectedIds={selectedPlaceIds}
                onToggle={handleTogglePlace}
              />

              <HotelSuggestions
                destination={activeDestination}
                budgetTier={budgetTier}
                selectedCurrency={selectedCurrency}
              />

              <TravelSuggestions destination={activeDestination} selectedCurrency={selectedCurrency} />

              <div className="bg-white rounded-2xl border border-slate-200 shadow-md p-6">
                <h3 className="text-base font-extrabold font-heading text-[#1a1a2e] mb-4 flex items-center gap-2">
                  💡 Travel Tips & Guidelines
                </h3>
                <ul className="flex flex-col gap-3">
                  {activeDestination.tips.map((tip, i) => (
                    <li key={i} className="text-xs text-slate-600 leading-relaxed flex items-start gap-2.5">
                      <span className="text-orange-500 font-bold mt-0.5 flex-shrink-0">•</span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* ── Right Column ── */}
            <div className="lg:col-span-7 lg:sticky lg:top-20">
              {/* Toolbar: adjust days & budget in place, share, save, print */}
              <div className="flex flex-wrap items-center justify-between gap-3 bg-white border border-slate-200 p-3 rounded-xl mb-4 shadow-sm print:hidden">
                <div className="flex flex-wrap items-center gap-3">
                  <TripDates start={start} days={days} onChange={(next) => updateTrip({ start: next })} />
                  <div className="flex items-center rounded-lg border border-slate-200 bg-slate-50" aria-label="Trip length">
                    <button
                      onClick={() => updateTrip({ days: clampDays(days - 1) })}
                      disabled={days <= MIN_DAYS}
                      aria-label="One day fewer"
                      className="p-2 text-slate-500 hover:text-orange-600 disabled:opacity-30"
                    ><Minus className="h-3.5 w-3.5" /></button>
                    <span className="text-xs font-bold text-slate-700 w-14 text-center">{days} {days === 1 ? 'day' : 'days'}</span>
                    <button
                      onClick={() => updateTrip({ days: clampDays(days + 1) })}
                      disabled={days >= MAX_DAYS}
                      aria-label="One day more"
                      className="p-2 text-slate-500 hover:text-orange-600 disabled:opacity-30"
                    ><Plus className="h-3.5 w-3.5" /></button>
                  </div>
                  <div className="grid grid-cols-3 bg-slate-100 rounded-lg p-0.5 border border-slate-200" role="radiogroup" aria-label="Budget tier">
                    {TIERS.map(t => (
                      <button
                        key={t.key}
                        role="radio"
                        aria-checked={budgetTier === t.key}
                        onClick={() => updateTrip({ tier: t.key })}
                        className={`py-1.5 px-2.5 text-[11px] font-bold rounded-md transition-all ${
                          budgetTier === t.key ? 'bg-orange-500 text-white shadow' : 'text-slate-500 hover:text-[#1a1a2e]'
                        }`}
                      >{t.label}</button>
                    ))}
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={toggleSave}
                    aria-pressed={isSaved}
                    className={`p-2 rounded-lg border transition-all ${
                      isSaved
                        ? 'bg-rose-50 border-rose-300 text-rose-500'
                        : 'bg-slate-50 border-slate-200 text-slate-500 hover:border-rose-300 hover:bg-rose-50 hover:text-rose-500'
                    }`}
                    title={isSaved ? 'Saved — click to remove' : 'Save trip'}
                  >
                    <Heart className={`h-4 w-4 ${isSaved ? 'fill-rose-500' : ''}`} />
                  </button>
                  <button
                    onClick={handleShare}
                    className="p-2 rounded-lg bg-slate-50 border border-slate-200 hover:border-orange-300 hover:bg-orange-50 text-slate-500 hover:text-orange-600 transition-all"
                    title="Share itinerary link"
                  >
                    <Share2 className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => window.print()}
                    className="p-2 rounded-lg bg-slate-50 border border-slate-200 hover:border-orange-300 hover:bg-orange-50 text-slate-500 hover:text-orange-600 transition-all"
                    title="Print / save as PDF"
                  >
                    <Printer className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <ItineraryDisplay
                itinerary={itinerary}
                destination={activeDestination}
                selectedCurrency={selectedCurrency}
                budgetUSD={budgetUSD}
                days={days}
                forecast={forecast}
                arUrlFor={(place) => buildArUrl(place.id, trip)}
                onViewAR={handleViewAR}
              />
            </div>
          </div>
        ) : (
          <DestinationGrid onSelect={(dest) => handleSearch({ destination: dest, days: 4, budgetTier: 'midRange' })} />
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white py-8 text-center text-slate-400 text-xs mt-10 print:hidden">
        <div className="container flex flex-col sm:flex-row items-center justify-between gap-4">
          <span>© {new Date().getFullYear()} TrippyToe. Made with 🧡 for explorers.</span>
          <span>Prices are indicative estimates, not live fares.</span>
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
          onRemove={(url) => setSavedTrips(list => list.filter(t => t.url !== url))}
          onClose={() => setIsSavedOpen(false)}
        />
      )}

      {qrPlace && (
        <ARErrorBoundary>
          <Suspense fallback={null}>
            <ARViewerModal
              place={qrPlace}
              arUrl={window.location.origin + buildArUrl(qrPlace.id, trip)}
              onClose={() => setQrPlace(null)}
              onLaunchAR={openAR}
            />
          </Suspense>
        </ARErrorBoundary>
      )}

      {toast && (
        <div
          role="status"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 bg-[#1a1a2e] text-white text-sm font-semibold px-4 py-3 rounded-xl shadow-2xl animate-slide-up"
        >
          <Check className="h-4 w-4 text-emerald-400" /> {toast}
        </div>
      )}
    </div>
    </>
  );
}
