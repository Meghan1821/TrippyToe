import React, { useEffect } from 'react';
import { Heart, X, Trash2, ArrowRight, Calendar } from 'lucide-react';
import { sizedImage } from '../utils/image';
import { formatRange } from '../utils/dates';

const TIER_LABEL = { budget: 'Eco', midRange: 'Mid-Range', luxury: 'Luxury' };

export default function SavedTripsModal({ trips, onOpen, onRemove, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="saved-title"
    >
      <div
        className="relative max-w-lg w-full max-h-[80vh] flex flex-col bg-white rounded-3xl border border-slate-200 shadow-2xl p-6 sm:p-8 animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close saved trips"
          className="absolute top-4 right-4 p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 transition-all"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-50 text-rose-500 border border-rose-200">
            <Heart className="h-5 w-5" />
          </div>
          <div>
            <h3 id="saved-title" className="text-xl font-extrabold font-heading text-[#1a1a2e]">Saved Trips</h3>
            <p className="text-xs text-slate-500 mt-0.5">Stored on this device</p>
          </div>
        </div>

        {trips.length === 0 ? (
          <div className="text-center py-10 text-slate-500 text-sm">
            No saved trips yet. Build a plan and tap the <Heart className="inline h-4 w-4 text-rose-500" /> to keep it here.
          </div>
        ) : (
          <ul className="flex flex-col gap-3 overflow-y-auto -mr-2 pr-2">
            {trips.map(trip => (
              <li key={trip.url} className="flex items-center gap-3 p-3 rounded-xl border border-slate-200 bg-slate-50 hover:border-orange-300 transition-colors">
                <img
                  src={sizedImage(trip.image, 160)}
                  alt=""
                  loading="lazy"
                  className="h-14 w-20 rounded-lg object-cover flex-shrink-0"
                />
                <button onClick={() => onOpen(trip)} className="flex-1 min-w-0 text-left">
                  <span className="block font-extrabold text-sm text-[#1a1a2e] font-heading truncate">{trip.name}</span>
                  <span className="text-xs text-slate-500 flex items-center gap-1.5">
                    <Calendar className="h-3 w-3" /> {trip.params.start && `${formatRange(trip.params.start, trip.params.days)} · `}
                    {trip.params.days} {trip.params.days === 1 ? 'day' : 'days'} · {TIER_LABEL[trip.params.tier]}
                  </span>
                </button>
                <button
                  onClick={() => onOpen(trip)}
                  aria-label={`Open ${trip.name}`}
                  className="p-2 rounded-lg text-orange-500 hover:bg-orange-50"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  onClick={() => onRemove(trip.url)}
                  aria-label={`Remove ${trip.name}`}
                  className="p-2 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-50"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
