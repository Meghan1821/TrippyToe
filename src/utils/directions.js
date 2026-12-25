import { destinationCoordinates } from '../data/coordinates';
import { placeCoordinates } from '../data/placeCoordinates';

/**
 * Plain links into Google Maps: free, no key, and on phones they open the Maps app if it is
 * there. With no origin given, Google starts from wherever the person is.
 * https://developers.google.com/maps/documentation/urls/get-started#directions-action
 */
const directionsUrl = (to) => `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(to)}`;

/** The town to head for. Entries that cover a whole country or region use their main town. */
export function destinationDirections({ id, name, country }) {
  const town = destinationCoordinates[id]?.[2] || name;
  // "Global Region" stands in when a typed-in destination came without a country
  const area = country === 'Global Region' || country === town ? null : country;
  return { to: town, url: directionsUrl([town, area].filter(Boolean).join(', ')) };
}

/** For the places people pick for their own stops: { name, position } */
export const spotDirections = ({ name, position }) => ({ spot: name, url: directionsUrl(position.join(',')) });

/**
 * Attractions go by position, since many names ("City Palace") exist in several cities.
 * null for places with no fixed spot, and for the generic ones of typed-in destinations.
 */
export function placeDirections(placeId) {
  const [lat, lng, spot] = placeCoordinates[placeId] || [];
  return lat === undefined ? null : { spot, url: directionsUrl(`${lat},${lng}`) };
}
