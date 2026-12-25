import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { prefersCalm } from '../utils/screenTransition';

/**
 * The Leaflet side of the trip map, loaded on demand by components/TripMap.jsx.
 * Tiles come from OpenStreetMap's own free servers. Their rules: keep the credit visible,
 * let browsers cache tiles, and never download areas in advance.
 * https://operations.osmfoundation.org/policies/tiles/
 */
const TILES = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
const CREDIT = '© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap</a> contributors';

const text = (tag, content, className = '') => {
  const el = document.createElement(tag);
  el.textContent = content;
  el.className = className;
  return el;
};

export function createTripMap(container) {
  const map = L.map(container, {
    scrollWheelZoom: false, // the page scrolls past the map instead of getting stuck in it
    dragging: !window.matchMedia('(pointer: coarse)').matches, // on touch, two fingers move it
    zoomControl: false,
  });
  map.attributionControl.setPrefix('<a href="https://leafletjs.com" target="_blank" rel="noreferrer">Leaflet</a>');
  L.control.zoom({ position: 'topright' }).addTo(map);
  L.tileLayer(TILES, { maxZoom: 19, attribution: CREDIT }).addTo(map);

  const layer = L.layerGroup().addTo(map);
  let markers = new Map();
  let framed = false;

  return {
    /** stops: [{ id, name, detail, badge, position }]. `centre` is used when there are none. */
    show(stops, centre) {
      map.invalidateSize({ animate: false }); // it may have been hidden until now
      layer.clearLayers();
      markers = new Map();
      const points = stops.map(s => s.position);

      // Framed first: Leaflet only draws pins once the map has a view
      const animate = framed && !prefersCalm();
      if (points.length) {
        map.fitBounds(points, { paddingTopLeft: [44, 64], paddingBottomRight: [60, 40], maxZoom: 15, animate });
      } else if (centre) {
        map.setView(centre, 11, { animate });
      }
      framed = framed || points.length > 0 || Boolean(centre);

      if (points.length > 1) {
        L.polyline(points, { className: 'trip-route', interactive: false }).addTo(layer);
      }
      stops.forEach((stop) => {
        const popup = document.createElement('div');
        popup.append(text('strong', stop.name), text('span', stop.detail));
        const marker = L.marker(stop.position, {
          icon: L.divIcon({ className: 'trip-pin', html: text('span', stop.badge), iconSize: [44, 48], iconAnchor: [22, 46], popupAnchor: [0, -40] }),
          riseOnHover: true,
        }).bindPopup(popup, { closeButton: false, autoPanPaddingTopLeft: [12, 72], autoPanPaddingBottomRight: [64, 12] }).addTo(layer);
        marker.getElement().setAttribute('aria-label', `${stop.badge}: ${stop.name}`);
        markers.set(stop.id, marker);
      });
    },
    open: (id) => markers.get(id)?.openPopup(),
    destroy: () => map.remove(),
  };
}
