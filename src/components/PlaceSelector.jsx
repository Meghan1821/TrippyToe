import React from 'react';
import { Check } from 'lucide-react';

export default function PlaceSelector({ destination, selectedIds, onToggle }) {
  return (
    <section id="places" className="scroll-mt-20 print:hidden">
      <h2 className="title-aside">Places to see</h2>
      <p className="mb-2 mt-1 text-muted">Tap a place to add it or leave it out.</p>

      {destination.places.map((place) => {
        const isChecked = selectedIds.includes(place.id);
        return (
          <button
            key={place.id}
            onClick={() => onToggle(place.id)}
            aria-pressed={isChecked}
            className="group flex w-full items-center gap-4 border-b border-line py-3.5 text-left"
          >
            <span className="min-w-0 flex-1">
              <span className={`block text-lg font-bold leading-snug group-hover:text-ember ${isChecked ? '' : 'text-muted'}`}>{place.name}</span>
              <span className="text-[15px] text-muted">{place.category} · {place.duration}</span>
            </span>
            <span
              aria-hidden="true"
              className={`grid h-[30px] w-[30px] flex-none place-items-center rounded-full border-[1.5px] text-white transition-colors ${
                isChecked ? 'border-ember bg-ember' : 'border-[#7d97a3] bg-white'
              }`}
            >
              {isChecked && <Check className="h-4 w-4 stroke-[3]" />}
            </span>
          </button>
        );
      })}
    </section>
  );
}
