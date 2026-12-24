import { useCallback, useEffect, useState } from 'react';
import { clampDays, isValidISODate } from '../utils/dates';

/**
 * Keeps the current trip in the URL query string, e.g.
 *   /?dest=france-paris&from=2027-01-04&days=4&tier=midRange
 *   /?q=Hampi&days=3&tier=budget          (free-text / generated destination)
 * `from` is optional: links without it open as undated plans.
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
  return { dest: p.get('dest'), q: p.get('q'), start, days, tier, excluded, arPlaceId: readArPlaceId() };
}

export function buildTripUrl({ dest, q, start, days, tier, excluded = [] }) {
  const p = new URLSearchParams();
  if (dest) p.set('dest', dest);
  else if (q) p.set('q', q);
  if (dest || q) {
    if (start) p.set('from', start);
    p.set('days', String(days));
    p.set('tier', tier);
    if (excluded.length) p.set('skip', excluded.join(','));
  }
  const qs = p.toString();
  return qs ? `/?${qs}` : '/';
}

export function buildArUrl(placeId, trip) {
  return `/ar/${encodeURIComponent(placeId)}${buildTripUrl(trip).slice(1)}`;
}

export function useTripUrl() {
  const [state, setState] = useState(readUrl);

  useEffect(() => {
    const onPop = () => setState(readUrl());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  // push = new history entry (new search); replace = tweak of the same trip
  const update = useCallback((next, { replace = false } = {}) => {
    const url = buildTripUrl(next);
    if (url !== window.location.pathname + window.location.search) {
      window.history[replace ? 'replaceState' : 'pushState'](null, '', url);
    }
    setState(readUrl());
  }, []);

  const openAR = useCallback((placeId) => {
    window.history.pushState({ arFromApp: true }, '', buildArUrl(placeId, readUrl()));
    setState(readUrl());
  }, []);

  // Opened from the planner: step back to it. Opened from a link or QR code: there is
  // no planner entry behind us, so swap this one for the trip instead of leaving the site.
  const closeAR = useCallback(() => {
    if (window.history.state?.arFromApp) window.history.back();
    else update(readUrl(), { replace: true });
  }, [update]);

  return [state, update, { openAR, closeAR }];
}
