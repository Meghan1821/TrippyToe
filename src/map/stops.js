import { placeCoordinates } from '../data/placeCoordinates';

/**
 * The places one or more itinerary days visit, in order. A place that comes up again
 * (as a bonus stop) keeps its first visit.
 */
export function stopsFor(days, destination) {
  const seen = new Set();
  return days.flatMap(day => day.activities
    .filter(a => a.placeId && !seen.has(a.placeId) && seen.add(a.placeId))
    .map(a => {
      const [lat, lng, spot] = placeCoordinates[a.placeId] || [];
      return {
        id: a.placeId,
        name: destination.places.find(p => p.id === a.placeId)?.name || a.title,
        day: day.dayNumber,
        time: a.time,
        position: lat === undefined ? null : [lat, lng],
        spot,
      };
    }));
}

const rad = Math.PI / 180;
function kmBetween([lat1, lng1], [lat2, lng2]) {
  const h = Math.sin((lat2 - lat1) * rad / 2) ** 2
    + Math.cos(lat1 * rad) * Math.cos(lat2 * rad) * Math.sin((lng2 - lng1) * rad / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(h));
}

/** "about 3.2 km", as the crow flies through every point in turn */
export function routeLength(points) {
  const km = points.slice(1).reduce((sum, point, i) => sum + kmBetween(points[i], point), 0);
  if (km < 1) return `about ${Math.max(Math.round(km * 10) * 100, 100)} m`;
  return `about ${km < 10 ? Math.round(km * 10) / 10 : Math.round(km).toLocaleString('en')} km`;
}
