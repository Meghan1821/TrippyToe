import React from 'react';
import { Heart } from 'lucide-react';

/** Sits on top of the page's hero photo, on the home page and on a trip */
export default function Navbar({ onHome, showNewTrip, onOpenSaved, savedCount, selectedCurrency, currencySymbol, onOpenSettings }) {
  const home = (e) => { e.preventDefault(); onHome(); };
  const item = 'inline-flex min-h-[44px] items-center gap-2 rounded-full font-semibold transition-colors hover:bg-white/15 focus-visible:outline-white';

  return (
    <header className="absolute inset-x-0 top-0 z-30 text-white print:hidden">
      <nav className="container flex min-h-[80px] items-center justify-between gap-2 sm:gap-3" aria-label="Main">
        <a href="/" onClick={home} className="font-display inline-flex min-h-[44px] items-center text-[30px] leading-none max-[359px]:text-[25px] focus-visible:outline-white">TrippyToe</a>

        <div className="flex items-center gap-1 sm:gap-2">
          {showNewTrip && (
            <a href="/" onClick={home} className={`${item} whitespace-nowrap px-2 sm:px-4`}>New trip</a>
          )}
          <button onClick={onOpenSaved} aria-label={`Saved trips (${savedCount})`} className={`${item} relative min-w-[44px] justify-center px-2 sm:px-4`}>
            <Heart className="h-5 w-5" />
            <span className="hidden sm:inline">Saved trips</span>
            {savedCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 min-w-[22px] rounded-full bg-ember px-1.5 text-center text-[13px] font-bold leading-[22px] sm:static">{savedCount}</span>
            )}
          </button>
          <button
            onClick={onOpenSettings}
            aria-label={`Currency and region, now ${selectedCurrency}`}
            className={`${item} whitespace-nowrap border border-white/55 min-w-[44px] justify-center bg-sea-dark/40 px-3 sm:px-4`}
          >
            {currencySymbol} <span className={showNewTrip ? 'max-[359px]:hidden' : ''}>{selectedCurrency}</span>
          </button>
        </div>
      </nav>
    </header>
  );
}
