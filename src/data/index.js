import { destinations } from './destinations';
import { allWorldDestinations } from './allDestinations';

// Single merged catalogue. Curated entries win over world-database duplicates,
// matched by id or by name+country (e.g. "paris" vs "france-paris").
const key = (d) => `${d.name}|${d.country}`.toLowerCase();
const curatedIds  = new Set(destinations.map(d => d.id));
const curatedKeys = new Map(destinations.map(d => [key(d), d]));

export const allDestinations = [
  ...destinations,
  ...allWorldDestinations.filter(d => !curatedIds.has(d.id) && !curatedKeys.has(key(d))),
];

// Every id stays resolvable (old links / carousel ids), duplicates resolve to the curated entry
const byId = new Map(allDestinations.map(d => [d.id, d]));
for (const d of allWorldDestinations) {
  if (!byId.has(d.id)) byId.set(d.id, curatedKeys.get(key(d)) || d);
}

export const findDestinationById = (id) => byId.get(id) || null;

const placeById = new Map(allDestinations.flatMap(d => d.places).map(p => [p.id, p]));
export const findPlaceById = (id) => placeById.get(id) || null;

// Places that straddle two are listed as "Asia/Europe" and appear under both
const continentsOf = (d) => (d.continent || '').split('/').filter(Boolean);
export const isInContinent = (d, continent) => continent === 'All' || continentsOf(d).includes(continent);

export const CONTINENTS = ['All', ...[...new Set(allDestinations.flatMap(continentsOf))].sort()];
