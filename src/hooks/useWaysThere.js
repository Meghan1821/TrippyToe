import { useEffect, useMemo, useState } from 'react';
import { findCity } from '../data/cities';
import { knownLocation, locate } from '../utils/weather';
import { waysThere } from '../utils/travel';

/**
 * How to get from the trip's starting city to its destination. status is "idle" (no starting
 * city), "loading", "ready" or "error" (a typed-in destination that couldn't be found). `to` is where
 * the destination is, once known, with or without a starting city.
 */
export function useWaysThere(destination, { origin, travellers, tier }) {
  const from = findCity(origin);
  const known = useMemo(() => destination && knownLocation(destination), [destination]);
  // Only typed-in destinations have to be looked up
  const [found, setFound] = useState({ destination: null, to: null });
  const mustLookUp = Boolean(destination && !known);

  useEffect(() => {
    if (!mustLookUp) return undefined;
    let current = true;
    const finish = (to) => current && setFound({ destination, to });
    locate(destination).then(finish, () => finish(null));
    return () => { current = false; };
  }, [destination, mustLookUp]);

  const isFound = found.destination === destination;
  const to = known || (isFound ? found.to : null);

  return useMemo(() => {
    if (!from || !destination) return { status: 'idle', from: null, to, ways: null };
    if (!to) return { status: isFound ? 'error' : 'loading', from, to: null, ways: null };
    return { status: 'ready', from, to, ways: waysThere({ from, to, budgetTier: tier, travellers }) };
  }, [destination, from, to, isFound, tier, travellers]);
}
