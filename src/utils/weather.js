/**
 * Daily forecasts from Open-Meteo (free for non-commercial use, no API key).
 * Docs: https://open-meteo.com/en/docs
 */
import { destinationCoordinates } from '../data/coordinates';

export const FORECAST_DAYS = 16; // the API's maximum, counting today
export const RELIABLE_DAYS = 14; // the last day or two often come back empty
const TIMEOUT_MS = 10000;
const CACHE_MS = 60 * 60 * 1000;

// WMO weather codes, as grouped in the Open-Meteo docs
const CONDITIONS = [
  { codes: [0], icon: '☀️', label: 'Clear sky' },
  { codes: [1], icon: '🌤️', label: 'Mostly clear' },
  { codes: [2], icon: '⛅', label: 'Partly cloudy' },
  { codes: [3], icon: '☁️', label: 'Overcast' },
  { codes: [45, 48], icon: '🌫️', label: 'Fog' },
  { codes: [51, 53, 55], icon: '🌦️', label: 'Drizzle' },
  { codes: [56, 57, 66, 67], icon: '🌧️', label: 'Freezing rain' },
  { codes: [61, 63, 65], icon: '🌧️', label: 'Rain' },
  { codes: [71, 73, 75, 77], icon: '🌨️', label: 'Snow' },
  { codes: [80, 81, 82], icon: '🌦️', label: 'Rain showers' },
  { codes: [85, 86], icon: '🌨️', label: 'Snow showers' },
  { codes: [95, 96, 99], icon: '⛈️', label: 'Thunderstorm' },
];

const describe = (code) =>
  CONDITIONS.find(c => c.codes.includes(code)) || { icon: '🌡️', label: 'Forecast' };

async function getJSON(base, params) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(`${base}?${new URLSearchParams(params)}`, { signal: controller.signal });
    if (!res.ok) throw new Error(`Open-Meteo responded ${res.status}`);
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

/** Where a catalogue destination is: { latitude, longitude, label, country }. null for typed-in ones */
export function knownLocation({ id, country }) {
  const known = destinationCoordinates[id];
  return known ? { latitude: known[0], longitude: known[1], label: known[2], country } : null;
}

/** The same for any destination. Rejects when a typed-in one can't be found */
export async function locate(destination) {
  const known = knownLocation(destination);
  if (known) return known;

  const { name, country } = destination;
  // Typed-in places: "Hampi" or "Hampi, India". The generator fills in "Global Region"
  // when no country was typed, which the geocoder would treat as a (failing) filter.
  const query = country && country !== 'Global Region' ? `${name}, ${country}` : name;
  const { results } = await getJSON('https://geocoding-api.open-meteo.com/v1/search', { name: query, count: 1 });
  const hit = results?.[0];
  if (!hit) throw new Error(`No location found for ${query}`);
  return {
    latitude: hit.latitude,
    longitude: hit.longitude,
    label: [...new Set([hit.name, hit.admin1, hit.country])].filter(Boolean).join(', '),
    country: hit.country,
  };
}

async function load(destination) {
  const { latitude, longitude, label } = await locate(destination);
  const { daily } = await getJSON('https://api.open-meteo.com/v1/forecast', {
    latitude,
    longitude,
    daily: 'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max',
    timezone: 'auto', // days run midnight to midnight at the destination
    forecast_days: FORECAST_DAYS,
  });

  const byDate = {};
  daily.time.forEach((date, i) => {
    const max = daily.temperature_2m_max[i];
    const min = daily.temperature_2m_min[i];
    if (max == null || min == null) return; // the furthest day can be incomplete
    byDate[date] = {
      ...describe(daily.weather_code[i]),
      max: Math.round(max),
      min: Math.round(min),
      rainChance: daily.precipitation_probability_max?.[i] ?? null,
    };
  });
  return { place: label, byDate };
}

const cache = new Map();

/** Resolves to { place, byDate: { "YYYY-MM-DD": { icon, label, max, min, rainChance } } } */
export function fetchForecast(destination) {
  const key = `${destination.id}|${destination.country}`;
  const cached = cache.get(key);
  if (cached && Date.now() - cached.at < CACHE_MS) return cached.promise;

  const promise = load(destination);
  cache.set(key, { at: Date.now(), promise });
  promise.catch(() => cache.delete(key)); // let a later view retry
  return promise;
}
