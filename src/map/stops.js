import { placeCoordinates } from '../data/placeCoordinates';

/**
 * What one or more itinerary days visit, in order: the destination's places, and the stops
 * people add themselves. A place that comes up again (as a bonus stop) keeps its first visit.
 */
export function stopsFor(days, destination) {
  const seen = new Set();
  return days.flatMap(({ dayNumber, activities }) => activities.flatMap((a, index) => {
    const visit = { day: dayNumber, time: a.time };
    if (a.kind === 'custom') {
      return {
        ...visit,
        id: `own-${dayNumber}-${index}`,
        name: a.title,
        isOwn: true,
        position: a.where?.position ?? null,
        spot: a.where?.name === a.title ? undefined : a.where?.name,
      };
    }
    if (!a.placeId || seen.has(a.placeId)) return [];
    seen.add(a.placeId);
    const [lat, lng, spot] = placeCoordinates[a.placeId] || [];
    return {
      ...visit,
      id: a.placeId,
      name: destination.places.find(p => p.id === a.placeId)?.name || a.title,
      isOwn: false,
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
