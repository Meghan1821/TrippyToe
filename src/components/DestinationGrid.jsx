import React, { useMemo, useState } from 'react';
import { Map, ArrowRight } from 'lucide-react';
import { allDestinations, CONTINENTS } from '../data';
import { sizedImage } from '../utils/image';

const PAGE_SIZE = 12;

export default function DestinationGrid({ onSelect }) {
  const [activeContinent, setActiveContinent] = useState('All');
  const [visible, setVisible] = useState(PAGE_SIZE);

  const filtered = useMemo(
    () => activeContinent === 'All'
      ? allDestinations
      : allDestinations.filter(d => d.continent === activeContinent),
    [activeContinent],
  );

  return (
    <div className="w-full max-w-5xl mx-auto animate-slide-up">
      <div className="flex items-center gap-3 mb-6">
        <div className="h-10 w-10 rounded-xl bg-orange-100 border border-orange-200 flex items-center justify-center text-orange-500">
          <Map className="h-5 w-5" />
        </div>
        <div>
          <h3 className="text-2xl font-extrabold font-heading text-[#1a1a2e]">Explore All Destinations</h3>
          <p className="text-xs text-slate-500 mt-0.5">{allDestinations.length} destinations across 7 continents — click any to build your personalised plan</p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-8" role="tablist" aria-label="Filter by continent">
        {CONTINENTS.map(c => (
          <button
            key={c}
            role="tab"
            aria-selected={activeContinent === c}
            onClick={() => { setActiveContinent(c); setVisible(PAGE_SIZE); }}
            className={`text-xs font-bold px-4 py-2 rounded-full border transition-all duration-200 ${
              activeContinent === c
                ? 'bg-orange-500 text-white border-orange-500 shadow-md'
                : 'bg-white text-slate-500 border-slate-200 hover:border-orange-300 hover:text-orange-500'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.slice(0, visible).map((dest) => {
          const primary = dest.places[0] || {};
          return (
            <button
              type="button"
              key={dest.id}
              onClick={() => onSelect(dest)}
              className="group relative h-80 rounded-2xl overflow-hidden border border-slate-200 bg-white text-left shadow-md transition-all duration-300 hover:border-orange-400 hover:-translate-y-2 hover:shadow-xl focus:outline-none focus-visible:ring-4 focus-visible:ring-orange-300"
            >
              <img
                src={sizedImage(primary.image || dest.image, 600)}
                alt={dest.name}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover bg-slate-200 transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent"></div>

              <div className="absolute inset-0 p-5 flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] font-extrabold uppercase bg-orange-500 text-white px-2.5 py-1 rounded-lg tracking-wider shadow">
                    {dest.country}
                  </span>
                  <span className="text-[9px] font-bold text-amber-300 bg-black/50 border border-amber-500/30 px-2 py-0.5 rounded-lg flex items-center gap-1 backdrop-blur-sm">
                    {dest.continent || 'World'}
                  </span>
                </div>

                <div>
                  <span className="text-[10px] text-amber-300 font-bold uppercase tracking-widest block mb-0.5">
                    {primary.name ? `Featured: ${primary.name}` : dest.tagline}
                  </span>
                  <h4 className="text-xl font-extrabold font-heading text-white group-hover:text-orange-300 transition-colors leading-tight">
                    {dest.name}
                  </h4>
                  <p className="text-white/70 text-xs line-clamp-2 mt-1.5 leading-relaxed">
                    {dest.description}
                  </p>
                  <div className="mt-3 flex items-center gap-1.5 text-orange-300 text-xs font-semibold opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity">
                    <ArrowRight className="h-3.5 w-3.5" /> Build Itinerary
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {visible < filtered.length && (
        <div className="flex justify-center mt-10">
          <button onClick={() => setVisible(v => v + PAGE_SIZE)} className="btn-secondary">
            Show more destinations ({filtered.length - visible} left)
          </button>
        </div>
      )}
    </div>
  );
}
