import React, { useMemo, useState } from 'react';
import { allDestinations, CONTINENTS, isInContinent } from '../data';
import { sizedImage } from '../utils/image';
import { tilt } from '../utils/tilt';
import { destinationDirections } from '../utils/directions';
import DirectionsLink from './DirectionsLink';

const PAGE_SIZE = 12;

export default function DestinationGrid({ onSelect }) {
  const [activeContinent, setActiveContinent] = useState('All');
  const [visible, setVisible] = useState(PAGE_SIZE);

  const filtered = useMemo(
    () => allDestinations.filter(d => isInContinent(d, activeContinent)),
    [activeContinent],
  );

  return (
    <section className="container py-16 sm:py-24">
      <h2 className="title-section">All {allDestinations.length} destinations</h2>

      <div className="rail -mx-5 mb-7 mt-2 px-5" role="group" aria-label="Filter by continent">
        <div className="flex min-w-max gap-6 border-b border-line">
          {CONTINENTS.map(c => (
            <button
              key={c}
              aria-pressed={activeContinent === c}
              onClick={() => { setActiveContinent(c); setVisible(PAGE_SIZE); }}
              className={`min-h-[52px] flex-none border-b-[3px] font-semibold transition-colors focus-visible:-outline-offset-4 ${
                activeContinent === c ? 'border-ember text-ink' : 'border-transparent text-muted hover:text-ink'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-x-3.5 gap-y-7 md:gap-x-6 md:gap-y-9 lg:grid-cols-3">
        {filtered.slice(0, visible).map((dest) => (
          <div key={dest.id} className="rise-in relative min-w-0">
          <button data-card {...tilt} onClick={() => onSelect(dest)} className="group flex w-full min-w-0 flex-col text-left">
            <span data-card-photo className="tilt relative block aspect-[4/3] w-full overflow-hidden rounded-2xl bg-sea-pale">
              <img
                src={sizedImage(dest.image, 700)}
                alt=""
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="tilt-shine" />
            </span>
            <span className="mt-3 flex w-full flex-wrap items-baseline justify-between gap-x-3">
              <span className="text-lg font-bold leading-snug group-hover:text-ember md:text-xl">{dest.name}</span>
              <span className="text-[15px] text-muted">{dest.country}</span>
            </span>
          </button>
          <DirectionsLink {...destinationDirections(dest)} className="absolute right-2.5 top-2.5" />
          </div>
        ))}
      </div>

      {visible < filtered.length && (
        <div className="mt-10 text-center">
          <button onClick={() => setVisible(v => v + PAGE_SIZE)} className="btn-secondary">
            Show more ({filtered.length - visible} left)
          </button>
        </div>
      )}
    </section>
  );
}
