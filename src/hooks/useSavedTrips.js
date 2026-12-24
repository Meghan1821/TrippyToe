import { useEffect, useMemo, useRef, useState } from 'react';
import { useLocalStorage } from './useLocalStorage';

const MAX_ON_DEVICE = 50;

/**
 * Saved trips, on this device when signed out and in the account when signed in.
 * Signing in moves the device's trips to the account. A trip leaves the device only once
 * the account has it, so anything that fails to upload stays here and is tried again
 * on the next visit.
 */
export function useSavedTrips({ client, user }) {
  const [onDevice, setOnDevice] = useLocalStorage('tt_saved_trips', []);
  const [inAccount, setInAccount] = useState(null); // null until the account's trips arrive
  const tried = useRef(new Set());
  const uid = user?.uid;

  useEffect(() => {
    setInAccount(null);
    tried.current = new Set();
    if (!uid) return undefined;
    return client.watchTrips(uid, setInAccount, () => setInAccount(null));
  }, [client, uid]);

  useEffect(() => {
    if (!uid || !inAccount) return;
    const dropFromDevice = (url) => {
      tried.current.delete(url);
      setOnDevice(list => list.filter(t => t.url !== url));
    };
    const known = new Set(inAccount.map(t => t.url));
    onDevice.filter(t => !tried.current.has(t.url)).forEach((trip) => {
      if (known.has(trip.url)) { dropFromDevice(trip.url); return; }
      tried.current.add(trip.url);
      client.saveTrip(uid, trip).then(() => dropFromDevice(trip.url), () => {});
    });
  }, [client, uid, inAccount, onDevice, setOnDevice]);

  const trips = useMemo(() => {
    const byUrl = new Map([...onDevice, ...(inAccount || [])].map(t => [t.url, t]));
    return [...byUrl.values()].sort((a, b) => b.savedAt - a.savedAt);
  }, [onDevice, inAccount]);

  // Always lands on the device first; the effect above moves it when signed in
  const add = (trip) => setOnDevice(list => [trip, ...list].slice(0, MAX_ON_DEVICE));

  const remove = (url) => {
    tried.current.delete(url);
    setOnDevice(list => list.filter(t => t.url !== url));
    if (!inAccount) return Promise.resolve();
    return client.removeTrip(uid, url);
  };

  return { trips, add, remove, synced: Boolean(inAccount) };
}
