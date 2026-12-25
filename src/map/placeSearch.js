/**
 * Looks up the places people add themselves with Nominatim, OpenStreetMap's own search:
 * free, no key. The rules that shape this file and its form:
 *   - at most one request a second, counting everyone using the site
 *   - only when someone asks for it: never as they type, and never in the background
 *   - never send anything personal, so a stop's name ("Dinner with Priya") stays out of it
 *   - credit OpenStreetMap, and don't repeat a search that was just made
 * https://operations.osmfoundation.org/policies/nominatim/
 * If the site outgrows them, point SEARCH at another host that runs Nominatim.
 */
import { placeCoordinates } from '../data/placeCoordinates';
import { locate } from '../utils/weather';

const SEARCH = 'https://nominatim.openstreetmap.org/search';
const GAP_MS = 1100;
const TIMEOUT_MS = 10000;
const NEARBY = 0.5; // degrees around the destination's own places, about 50 km

/** "west,south,east,north" around everything the destination covers, or null if it can't be found */
async function areaAround(destination) {
  const points = destination.places.map(p => placeCoordinates[p.id]).filter(Boolean);
  try {
    const { latitude, longitude } = await locate(destination);
    points.push([latitude, longitude]);
  } catch { /* the places may still say where it is */ }
  if (!points.length) return null;
  const lats = points.map(p => p[0]);
  const lngs = points.map(p => p[1]);
  return [Math.min(...lngs) - NEARBY, Math.min(...lats) - NEARBY, Math.max(...lngs) + NEARBY, Math.max(...lats) + NEARBY].join(',');
}

let lastRequest = 0;
async function request(params) {
  const wait = lastRequest + GAP_MS - Date.now();
  lastRequest = Date.now() + Math.max(wait, 0);
  if (wait > 0) await new Promise(resolve => setTimeout(resolve, wait));

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const query = new URLSearchParams({ format: 'jsonv2', addressdetails: 1, limit: 6, 'accept-language': 'en', ...params });
    const res = await fetch(`${SEARCH}?${query}`, { signal: controller.signal });
    if (!res.ok) throw new Error(`Nominatim responded ${res.status}`);
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

function toPlace({ lat, lon, name, display_name: full, address = {} }) {
  const title = name || full.split(',')[0];
  // Addresses have no name, and would read as a bare house number
  const isAddress = !name && address.house_number && address.road;
  const town = address.city || address.town || address.village || address.county;
  const parts = [isAddress ? null : address.road, address.suburb || address.neighbourhood, town, address.state, address.country];
  return {
    name: isAddress ? `${address.house_number} ${address.road}` : title,
    address: [...new Set(parts)].filter(part => part && part !== title).join(', '),
    position: [Number(lat), Number(lon)],
  };
}

async function search(text, destination) {
  const area = await areaAround(destination);
  let isNearby = Boolean(area);
  let found = area ? await request({ q: text, viewbox: area, bounded: 1 }) : [];
  if (!found.length) {
    isNearby = false;
    found = await request({ q: text });
  }
  // One place is often mapped several times over: as a building, a museum, a ticket office
  const seen = new Set();
  const places = found.map(toPlace).filter(({ name, address }) => {
    const key = `${name}|${address}`;
    return !seen.has(key) && seen.add(key);
  });
  return { places, isNearby };
}

const cache = new Map();

/** Resolves to { places: [{ name, address, position }], isNearby } */
export function findPlaces(text, destination) {
  const key = `${destination.id}|${text.toLowerCase()}`;
  if (!cache.has(key)) {
    const promise = search(text, destination);
    cache.set(key, promise);
    promise.catch(() => cache.delete(key)); // let another try go through
  }
  return cache.get(key);
}
