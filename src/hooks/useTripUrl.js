import { useCallback, useEffect, useRef, useState } from 'react';
import { clampDays, isValidISODate } from '../utils/dates';
import { findCity } from '../data/cities';
import { clampTravellers } from '../utils/costs';
import { changeScreen } from '../utils/screenTransition';

/**
 * Keeps the current trip in the URL query string, e.g.
 *   /?dest=france-paris&from=2027-01-04&days=4&tier=midRange
 *   /?q=Hampi&days=3&tier=budget          (free-text / generated destination)
 * `from` is optional: links without it open as undated plans.
 * `origin` (a city in data/cities.js) and `people` are optional too. Without them the trip is
 * for one person and leaves out the cost of getting there.
 * `plan` is only there once someone edits the itinerary (see utils/planEdits.js).
 * Trips survive refreshes, can be shared, and the Back button works.
 *
 * The AR view is a path in front of the same query string:
 *   /ar/eiffel-tower?dest=france-paris&days=4&tier=midRange
 * The query is optional for catalogue places, and lets the AR view close back to the trip.
 */
const TIERS = ['budget', 'midRange', 'luxury'];

function readArPlaceId() {
  const match = window.location.pathname.match(/^\/ar\/([^/]+)\/?$/);
  if (!match) return null;
  try { return decodeURIComponent(match[1]); }
  catch { return match[1]; }
}

function readUrl() {
  const p = new URLSearchParams(window.location.search);
  const days = clampDays(parseInt(p.get('days'), 10) || 4);
  const start = isValidISODate(p.get('from')) ? p.get('from') : null;
  const tier = TIERS.includes(p.get('tier')) ? p.get('tier') : 'midRange';
  const excluded = (p.get('skip') || '').split(',').filter(Boolean);
  const origin = findCity(p.get('origin'))?.id ?? null;
  const travellers = clampTravellers(parseInt(p.get('people'), 10) || 1);
  return { dest: p.get('dest'), q: p.get('q'), origin, travellers, start, days, tier, excluded, plan: p.get('plan'), arPlaceId: readArPlaceId() };
}

export function buildTripUrl({ dest, q, origin, travellers, start, days, tier, excluded = [], plan }) {
  const p = new URLSearchParams();
  if (dest) p.set('dest', dest);
  else if (q) p.set('q', q);
  if (dest || q) {
    if (origin) p.set('origin', origin);
    if (travellers > 1) p.set('people', String(travellers));
    if (start) p.set('from', start);
    p.set('days', String(days));
    // Not last: it can end in a full stop, which chat apps cut off the end of a link
    if (plan != null) p.set('plan', plan);
    p.set('tier', tier);
    if (excluded.length) p.set('skip', excluded.join(','));
  }
  const qs = p.toString();
  return qs ? `/?${qs}` : '/';
}

/**
 * How a trip is recognised among the saved ones: by its link, or by a shortened form when
 * edits make it longer than the 2000 characters firestore.rules allows.
 */
export function savedTripKey(trip) {
  const url = buildTripUrl(trip);
  if (url.length < 1900) return url;
  let hash = 0;
  for (let i = 0; i < url.length; i++) hash = (Math.imul(hash, 31) + url.charCodeAt(i)) | 0;
  return `${url.slice(0, 1800)}#${url.length}.${hash >>> 0}`;
}

export function buildArUrl(placeId, trip) {
  return `/ar/${encodeURIComponent(placeId)}${buildTripUrl(trip).slice(1)}`;
}

/** Which animation fits the move, or null when only the open trip's details changed */
function moveBetween(from, to) {
  if (from.arPlaceId !== to.arPlaceId) return to.arPlaceId ? 'ar' : 'ar-close';
  const [before, after] = [from, to].map(s => s.dest || s.q);
  if (before === after) return null;
  return after ? 'trip' : 'back';
}

export function useTripUrl() {
  const [state, setState] = useState(readUrl);
  const shown = useRef(state);

  const show = useCallback((next, { animate = true, toTop = false } = {}) => {
    const move = animate && moveBetween(shown.current, next);
    shown.current = next;
    const update = () => {
      setState(next);
      if (toTop) window.scrollTo(0, 0);
    };
    if (move) changeScreen(move, update);
    else update();
  }, []);

  useEffect(() => {
    // Swiping back on a phone already animates, so don't animate twice
    const onPop = (e) => show(readUrl(), { animate: !e.hasUAVisualTransition });
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, [show]);

  // push = new history entry (new search); replace = tweak of the same trip
  const update = useCallback((next, { replace = false, toTop = false } = {}) => {
    const url = buildTripUrl(next);
    if (url !== window.location.pathname + window.location.search) {
      window.history[replace ? 'replaceState' : 'pushState'](null, '', url);
    }
    show(readUrl(), { toTop });
  }, [show]);

  const openAR = useCallback((placeId) => {
    window.history.pushState({ arFromApp: true }, '', buildArUrl(placeId, readUrl()));
    show(readUrl());
  }, [show]);

  // Opened from the planner: step back to it. Opened from a link or QR code: there is
  // no planner entry behind us, so swap this one for the trip instead of leaving the site.
  const closeAR = useCallback(() => {
    if (window.history.state?.arFromApp) window.history.back();
    else update(readUrl(), { replace: true });
  }, [update]);

  return [state, update, { openAR, closeAR }];
}
