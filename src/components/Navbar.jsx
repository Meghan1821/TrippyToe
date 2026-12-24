import React from 'react';
import { Heart, Search, UserRound } from 'lucide-react';

/** Sits on top of the page's hero photo, on the home page and on a trip */
export default function Navbar({ onHome, showNewTrip, onOpenSaved, savedCount, selectedCurrency, currencySymbol, onOpenSettings, showAccount, accountEmail, onOpenAccount }) {
  const home = (e) => { e.preventDefault(); onHome(); };
  const item = 'inline-flex min-h-[44px] items-center gap-2 rounded-full font-semibold transition-colors hover:bg-white/15 focus-visible:outline-white';

  return (
    <header data-nav-bar className="absolute inset-x-0 top-0 z-30 text-white print:hidden">
      <nav className="container flex min-h-[80px] items-center justify-between gap-2 sm:gap-3" aria-label="Main">
        <a href="/" onClick={home} className="font-display inline-flex min-h-[44px] items-center text-[30px] leading-none max-[359px]:text-[25px] focus-visible:outline-white">TrippyToe</a>

        <div className="flex items-center gap-1 sm:gap-2">
          {showNewTrip && (
            <a href="/" onClick={home} aria-label="New trip" className={`${item} min-w-[44px] justify-center whitespace-nowrap px-2 sm:px-4`}>
              {showAccount && <Search className="h-5 w-5 sm:hidden" />}
              <span className={showAccount ? 'hidden sm:inline' : ''}>New trip</span>
            </a>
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
            {currencySymbol} <span className={showNewTrip ? (showAccount ? 'max-[389px]:hidden' : 'max-[359px]:hidden') : ''}>{selectedCurrency}</span>
          </button>
          {showAccount && (
            <button
              onClick={onOpenAccount}
              aria-label={accountEmail ? `Your account, ${accountEmail}` : 'Sign in'}
              className={`${item} min-w-[44px] justify-center whitespace-nowrap px-2 ${accountEmail ? '' : 'sm:px-4'}`}
            >
              {accountEmail
                ? <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white font-bold uppercase text-sea">{accountEmail[0]}</span>
                : <><UserRound className="h-5 w-5" /><span className="hidden sm:inline">Sign in</span></>}
            </button>
          )}
        </div>
      </nav>
    </header>
  );
}
