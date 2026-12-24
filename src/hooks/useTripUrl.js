import { useCallback, useEffect, useState } from 'react';
import { clampDays, isValidISODate } from '../utils/dates';

/**
 * Keeps the current trip in the URL query string, e.g.
 *   /?dest=france-paris&from=2027-01-04&days=4&tier=midRange
 *   /?q=Hampi&days=3&tier=budget          (free-text / generated destination)
 * `from` is optional: links without it open as undated plans.
 * Trips survive refreshes, can be shared, and the Back button works.
 */
const TIERS = ['budget', 'midRange', 'luxury'];

function readUrl() {
  const p = new URLSearchParams(window.location.search);
  const days = clampDays(parseInt(p.get('days'), 10) || 4);
  const start = isValidISODate(p.get('from')) ? p.get('from') : null;
  const tier = TIERS.includes(p.get('tier')) ? p.get('tier') : 'midRange';
  const excluded = (p.get('skip') || '').split(',').filter(Boolean);
  return { dest: p.get('dest'), q: p.get('q'), start, days, tier, excluded };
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

  return [state, update];
}
