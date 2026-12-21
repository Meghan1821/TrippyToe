import React from 'react';
import { Plane, Compass, Heart, Sparkles, Globe2 } from 'lucide-react';

export default function Navbar({ onHome, onOpenSaved, savedCount, destinationCount, selectedCurrency, onOpenSettings }) {
  const home = (e) => { e.preventDefault(); onHome(); };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-black/8 bg-white/90 backdrop-blur-md shadow-sm print:hidden">
      <div className="container flex h-16 items-center justify-between">

        <a href="/" onClick={home} className="flex items-center gap-2.5 font-heading text-2xl font-extrabold text-[#1a1a2e]">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 text-white shadow-md">
            <Plane className="h-5 w-5 transform rotate-45" />
          </div>
          <span>Trippy<span className="text-orange-500">Toe</span></span>
        </a>

        <nav className="hidden md:flex items-center gap-6" aria-label="Main">
          <a href="/" onClick={home} className="flex items-center gap-1.5 text-sm font-semibold text-orange-500">
            <Compass className="h-4 w-4" /> Discover
          </a>
          <button
            onClick={onOpenSaved}
            className="flex items-center gap-1.5 text-sm font-semibold text-slate-500 hover:text-[#1a1a2e] transition-colors"
          >
            <Heart className="h-4 w-4" /> Saved Trips
            {savedCount > 0 && (
              <span className="ml-0.5 text-[10px] font-bold bg-rose-500 text-white rounded-full px-1.5 py-0.5 leading-none">{savedCount}</span>
            )}
          </button>
          <div className="h-4 w-[1px] bg-slate-200"></div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
            <Sparkles className="h-3.5 w-3.5" /> {destinationCount}+ Destinations
          </span>
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={onOpenSaved}
            aria-label={`Saved trips (${savedCount})`}
            className="md:hidden relative p-2 rounded-xl border border-slate-200 bg-white text-slate-600"
          >
            <Heart className="h-4 w-4" />
            {savedCount > 0 && <span className="absolute -top-1 -right-1 h-4 min-w-4 px-1 text-[9px] font-bold bg-rose-500 text-white rounded-full flex items-center justify-center">{savedCount}</span>}
          </button>

          <button
            onClick={onOpenSettings}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 bg-white hover:border-orange-300 hover:bg-orange-50 text-slate-600 hover:text-orange-600 text-sm font-semibold transition-all shadow-sm"
            title="Configure currency and region"
          >
            <Globe2 className="h-4 w-4" />
            <span className="font-bold text-orange-500">{selectedCurrency || 'INR'}</span>
          </button>

          <button
            onClick={onHome}
            className="hidden sm:inline-flex px-4 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-sm transition-all shadow-sm"
          >
            New Trip
          </button>
        </div>
      </div>
    </header>
  );
}
