import React, { useEffect, useMemo, useRef, useState } from 'react';
import { destinationCoordinates } from '../data/coordinates';
import { findDestinationById } from '../data';
import { locate } from '../utils/weather';
import { stopsFor, routeLength } from '../map/stops';

const listNames = (names) => names.length > 1
  ? `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`
  : names[0];

/** The chosen day's stops, or the whole trip's, as pins joined in the order they are visited */
export default function TripMap({ destination, days, activeDay }) {
  const [wholeTrip, setWholeTrip] = useState(false);
  const [mapStatus, setMapStatus] = useState('loading'); // loading, ready or failed
  const [town, setTown] = useState(null); // where a typed-in destination is, or "unknown"
  const box = useRef(null);
  const map = useRef(null);

  // The attractions of typed-in places are generic suggestions, so there is only the town to
  // show, until someone adds stops of their own
  const isCatalogue = Boolean(findDestinationById(destination.id));
  const showTrip = wholeTrip && days.length > 1;

  const stops = useMemo(() =>
    stopsFor(showTrip ? days : days.filter(d => d.dayNumber === activeDay), destination)
      .filter(s => isCatalogue || s.isOwn),
  [isCatalogue, showTrip, days, activeDay, destination]);

  const pins = useMemo(() => {
    const placed = stops.filter(s => s.position);
    if (!isCatalogue && !placed.length) {
      return town?.label ? [{ id: 'town', name: destination.name, detail: town.label, badge: '★', position: [town.latitude, town.longitude] }] : [];
    }
    return placed.map((s, i) => ({
      ...s,
      badge: showTrip ? `Day ${s.day}` : String(i + 1),
      detail: `Day ${s.day}, ${s.time}${s.spot ? `. The pin is at ${s.spot}.` : ''}`,
    }));
  }, [isCatalogue, town, destination, stops, showTrip]);
  const hasStopPins = pins.some(p => p.id !== 'town');
  const hasOwnPins = days.some(d => d.activities.some(a => a.where));
  const unplaced = stops.filter(s => !s.position && !s.isOwn).map(s => s.name);
  const ownUnplaced = stops.filter(s => !s.position && s.isOwn).map(s => s.name);
  const status = town === 'unknown' && !pins.length ? 'failed' : mapStatus;

  useEffect(() => {
    if (isCatalogue) return undefined;
    let current = true;
    setTown(null);
    locate(destination).then(
      (found) => current && setTown(found),
      () => current && setTown('unknown'),
    );
    return () => { current = false; };
  }, [isCatalogue, destination]);

  useEffect(() => {
    let current = true;
    import('../map/tripMap').then(({ createTripMap }) => {
      if (!current) return;
      map.current = createTripMap(box.current);
      setMapStatus('ready');
    }).catch(() => current && setMapStatus('failed'));
    return () => {
      current = false;
      map.current?.destroy();
      map.current = null;
    };
  }, []);

  useEffect(() => {
    if (status !== 'ready') return;
    try {
      map.current.show(pins, destinationCoordinates[destination.id]?.slice(0, 2));
    } catch (e) {
      console.error(e); // the plan matters more than the map, so never take the page down
      setMapStatus('failed');
    }
  }, [status, pins, destination]);

  return (
    <section aria-label="Trip map" className="mt-5 print:hidden">
      <div className={`relative isolate h-[300px] overflow-hidden rounded-2xl bg-sea-pale sm:h-[380px] ${status === 'failed' ? 'hidden' : ''}`}>
        <div ref={box} className="trip-map h-full w-full" />
        {(isCatalogue || hasOwnPins) && days.length > 1 && (
          <div className="absolute left-3 top-3 z-[1000] flex rounded-full bg-white p-1 shadow-lg" role="group" aria-label="Show on the map">
            {[[false, `Day ${activeDay}`], [true, 'Whole trip']].map(([value, label]) => (
              <button
                key={label}
                onClick={() => setWholeTrip(value)}
                aria-pressed={showTrip === value}
                className={`min-h-[44px] rounded-full px-4 font-bold transition-colors ${showTrip === value ? 'bg-sea text-white' : 'hover:text-ember'}`}
              >
                {label}
              </button>
            ))}
          </div>
        )}
      </div>
      {status === 'failed' && <p className="text-[15px] text-muted">The map couldn’t load right now. The plan below still works.</p>}

      {status !== 'failed' && (
        <>
          {hasStopPins && (
            <div className="rail -mx-5 mt-2 flex gap-1 px-5">
              {pins.map(pin => (
                <button key={pin.id} onClick={() => map.current?.open(pin.id)} className="flex min-h-[44px] flex-none items-center gap-2 pr-3 font-semibold hover:text-ember">
                  <span className="rounded-full bg-ember px-2.5 py-0.5 text-[15px] font-bold text-white">{pin.badge}</span>
                  {pin.name}
                </button>
              ))}
            </div>
          )}
          <p className="mt-1 text-[15px] leading-relaxed text-muted">
            {!isCatalogue && !hasStopPins && 'Exact stops are only mapped for destinations in our list, so this shows the area. '}
            {pins.length > 1 && `Lines show the order of stops, ${routeLength(pins.map(p => p.position))} in a straight line. The real journey will be longer. `}
            {unplaced.length > 0 && `${listNames(unplaced)} ${unplaced.length > 1 ? 'have' : 'has'} no single spot to pin. `}
            {ownUnplaced.length > 0 && `${listNames(ownUnplaced)} ${ownUnplaced.length > 1 ? 'aren’t' : 'isn’t'} on the map. You can add a place under Edit plan. `}
            <span className="hidden [@media(pointer:coarse)]:inline">Use two fingers to move the map.</span>
          </p>
        </>
      )}
    </section>
  );
}
