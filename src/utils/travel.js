import { conversionRates } from './currency';

/**
 * Rough travel costs between two places, worked out from the distance: no fare service, no key.
 * A place is { latitude, longitude, country }.
 *
 * Checked in December 2026 against Air India's "from" fares out of Delhi and Indian Railways'
 * fare table (which excludes the booking charges and GST added here).
 */
const inr = (rupees) => rupees / conversionRates.INR.rate;

const NEARBY_KM = 50;           // closer than this, getting there costs nothing worth counting
const MIN_FLIGHT_KM = 250;
const MAX_CAB_KM = 310;         // as the crow flies, so about 400 km of road
const MAX_TRAIN_KM = 1600;      // about 2,000 km of track, a day and a half
const TRAIN_FIRST_KM = 600;     // up to here a mid-range trip goes by train
const TRACK = 1.25;             // track or road length for each km as the crow flies
const CAB_SEATS = 4;

// Kilometres of track, then the full fare in rupees: sleeper, AC 3-tier, AC 2-tier
const INDIAN_RAIL = [
  [0, 120, 550, 780],
  [300, 220, 600, 850],
  [500, 320, 830, 1170],
  [1000, 510, 1350, 1910],
  [1500, 650, 1700, 2440],
  [2000, 780, 2050, 2960],
];

const RAIL_LINKED_EUROPE = new Set([
  'Austria', 'Belgium', 'Croatia', 'Czechia', 'France', 'Germany', 'Hungary', 'Italy', 'Netherlands',
  'Portugal', 'Spain', 'Switzerland', 'United Kingdom',
]);

export function distanceKm(a, b) {
  const rad = (deg) => deg * Math.PI / 180;
  const h = Math.sin(rad(b.latitude - a.latitude) / 2) ** 2
    + Math.cos(rad(a.latitude)) * Math.cos(rad(b.latitude)) * Math.sin(rad(b.longitude - a.longitude) / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.sqrt(h));
}

function railFare(track, column) {
  const next = Math.max(1, INDIAN_RAIL.findIndex(([km]) => km >= track));
  const [from, to] = [INDIAN_RAIL[next - 1], INDIAN_RAIL[next]];
  return inr(from[column] + (to[column] - from[column]) * (track - from[0]) / (to[0] - from[0]));
}

// The islands, Kashmir and Ladakh have no through trains from the rest of India
const offTheRails = ({ latitude, longitude }) =>
  latitude > 33.2 || (longitude > 92 && latitude < 15) || (longitude < 74 && latitude < 13);

function trains(from, to, km) {
  const track = km * TRACK;
  if (from.country === 'India' && to.country === 'India') {
    if (km > MAX_TRAIN_KM || offTheRails(from) || offTheRails(to)) return [];
    const hours = track / 60;
    const sleeper = { type: 'Train, sleeper class', tier: 'budget', hours, fare: railFare(track, 1) };
    if (track < 400) {
      return [sleeper, { type: 'Train, AC chair car', tier: 'midRange', hours, fare: inr(150 + 1.9 * track) }];
    }
    return [
      sleeper,
      { type: 'Train, AC 3-tier', tier: 'midRange', hours, fare: railFare(track, 2) },
      { type: 'Train, AC 2-tier', hours, fare: railFare(track, 3) },
    ];
  }
  const linked = from.country === to.country
    || (RAIL_LINKED_EUROPE.has(from.country) && RAIL_LINKED_EUROPE.has(to.country));
  if (!linked || km > TRAIN_FIRST_KM) return [];
  return [
    { type: 'Bus', tier: 'budget', hours: track / 70, fare: 8 + 0.08 * km },
    { type: 'Train', tier: 'midRange', hours: track / 110, fare: 15 + 0.2 * km },
    { type: 'Train, first class', tier: 'luxury', hours: track / 110, fare: 1.7 * (15 + 0.2 * km) },
  ];
}

function cabs(from, to, km) {
  if (km > MAX_CAB_KM || from.country !== 'India' || to.country !== 'India') return [];
  const road = km * TRACK;
  return [{ type: 'Private cab', tier: 'luxury', hours: road / 50, fare: inr(14 * road), seats: CAB_SEATS }];
}

function flights(km, budgetTier) {
  if (km < MIN_FLIGHT_KM) return [];
  const hours = 0.75 + km / 780;
  const economy = inr(3500 + 4.2 * km);
  return [
    { type: 'Flight, economy', hours, fare: economy },
    ...(budgetTier === 'luxury' ? [{ type: 'Flight, business class', tier: 'luxury', hours, fare: economy * 3 }] : []),
  ];
}

/**
 * Ways to get there, cheapest first, each with its cost for everyone there and back:
 *   { type, hours, groupUSD, isCounted }
 * One is counted in the trip's total: the usual choice for the travel style.
 * Empty when the trip starts where it is going.
 */
export function waysThere({ from, to, budgetTier, travellers }) {
  const km = distanceKm(from, to);
  if (km < NEARBY_KM) return [];

  const overland = trains(from, to, km);
  const air = flights(km, budgetTier);
  const all = [...overland, ...cabs(from, to, km), ...air];

  const flyInstead = budgetTier === 'midRange' && km > TRAIN_FIRST_KM;
  const counted = (!flyInstead && all.find(way => way.tier === budgetTier)) || air[0] || all[0];

  return all
    .map(way => ({
      type: way.type,
      hours: way.hours,
      groupUSD: 2 * way.fare * (way.seats ? Math.ceil(travellers / way.seats) : travellers),
      isCounted: way === counted,
    }))
    .sort((a, b) => a.groupUSD - b.groupUSD);
}

export const formatHours = (hours) => {
  const rounded = hours < 10 ? Math.max(0.5, Math.round(hours * 2) / 2) : Math.round(hours);
  return `About ${rounded} ${rounded === 1 ? 'hour' : 'hours'}`;
};
