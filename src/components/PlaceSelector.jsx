import React from 'react';
import { Check, Compass, Clock } from 'lucide-react';
import { sizedImage } from '../utils/image';

export default function PlaceSelector({ destination, selectedIds, onToggle }) {
  const places = destination.places;

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-md p-6 animate-slide-up">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="text-lg font-extrabold font-heading text-[#1a1a2e] flex items-center gap-2">
            <Compass className="h-5 w-5 text-orange-500 flex-shrink-0" />
            Customize Attractions
          </h3>
          <p className="text-slate-500 text-xs mt-1">
            Toggle places to update your itinerary in real-time.
          </p>
        </div>
        <span className="badge-ai">{selectedIds.length} Selected</span>
      </div>

      {/* Attractions List — vertical stacked for full name display */}
      <div className="flex flex-col gap-3">
        {places.map((place) => {
          const isChecked = selectedIds.includes(place.id);
          return (
            <div
              key={place.id}
              onClick={() => onToggle(place.id)}
              className={`group flex items-start gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all duration-200 ${
                isChecked
                  ? 'bg-orange-50 border-orange-400 shadow-sm'
                  : 'bg-slate-50 border-slate-200 hover:border-orange-200 hover:bg-orange-50/40'
              }`}
            >
              {/* Image with check overlay */}
              <div className="relative h-[72px] w-[88px] rounded-lg overflow-hidden flex-shrink-0 bg-slate-200">
                <img
                  src={sizedImage(place.image, 200)}
                  alt={place.name}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                {isChecked && (
                  <div className="absolute inset-0 bg-orange-500/75 flex items-center justify-center">
                    <Check className="h-6 w-6 text-white stroke-[3px]" />
                  </div>
                )}
              </div>

              {/* Text content — no truncation */}
              <div className="flex-1 min-w-0">
                {/* Name row */}
                <div className="flex items-start justify-between gap-2 mb-1">
                  <h4 className={`font-extrabold text-sm font-heading leading-snug ${isChecked ? 'text-orange-600' : 'text-[#1a1a2e] group-hover:text-orange-500'} transition-colors`}>
                    {place.name}
                  </h4>
                  <span className="flex-shrink-0 text-[10px] px-2.5 py-0.5 rounded-full bg-slate-100 border border-slate-300 text-slate-500 font-semibold whitespace-nowrap">
                    {place.category}
                  </span>
                </div>

                {/* Description */}
                <p className="text-[11px] text-slate-500 line-clamp-2 leading-relaxed mb-2">
                  {place.description}
                </p>

                {/* Meta row */}
                <div className="flex items-center justify-between">
                  <span className="text-[11px] text-slate-400 font-medium flex items-center gap-1">
                    <Clock className="h-3 w-3" /> {place.duration}
                  </span>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    isChecked ? 'bg-orange-100 text-orange-600' : 'bg-slate-100 text-slate-500'
                  }`}>
                    {isChecked ? '✓ Added' : '+ Add'}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
