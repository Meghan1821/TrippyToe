import React, { useMemo, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { allDestinations } from '../data';
import { findOrGenerateDestination } from '../utils/destinationGenerator';
import { conversionRates } from '../utils/currency';
import { sizedImage } from '../utils/image';
import { MAX_DAYS, addDays, daysBetween, formatRange, isValidISODate, todayISO } from '../utils/dates';
import TierPicker from './TierPicker';

const HERO_PHOTO = 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&q=72';

const MAX_SUGGESTIONS = 8;
const DEFAULT_DAYS = 4;
const DEFAULT_LEAD_DAYS = 7; // the form opens on a trip starting a week from today
const TIER_DEFAULT_BUDGET_USD = { budget: 700, midRange: 1800, luxury: 4000 };

export default function SearchHero({ onSearch, selectedCurrency = 'USD' }) {
  const [searchQuery, setSearchQuery] = useState('');
  const today = todayISO();
  const [from, setFrom] = useState(() => addDays(today, DEFAULT_LEAD_DAYS));
  const [to, setTo] = useState(() => addDays(today, DEFAULT_LEAD_DAYS + DEFAULT_DAYS - 1));
  const [days, setDays] = useState(DEFAULT_DAYS); // last valid length, kept when the start moves
  const fromRef = useRef(null);
  const toRef = useRef(null);
  const [budgetTier, setBudgetTier] = useState('midRange');
  // Budget is stored in USD internally and shown in the user's chosen currency
  const [customBudget, setCustomBudget] = useState(TIER_DEFAULT_BUDGET_USD.midRange);
  const [showDropdown, setShowDropdown] = useState(false);

  const currency = conversionRates[selectedCurrency] || conversionRates.USD;
  const budgetDisplay = Math.round(customBudget * currency.rate);

  const filteredDestinations = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return allDestinations.filter(dest =>
      dest.name.toLowerCase().includes(q) ||
      dest.country.toLowerCase().includes(q) ||
      (dest.continent || '').toLowerCase().includes(q)
    ).slice(0, MAX_SUGGESTIONS);
  }, [searchQuery]);

  const fromOk = isValidISODate(from) && from >= today;

  // Typing a date passes through half-finished values. They are kept as typed, and the
  // browser's own min/max messages explain any that are still wrong on submit.
  const handleFrom = (value) => {
    setFrom(value);
    if (isValidISODate(value) && value >= today) setTo(addDays(value, days - 1));
  };

  const handleTo = (value) => {
    setTo(value);
    if (!fromOk || !isValidISODate(value)) return;
    const length = daysBetween(from, value) + 1;
    if (length >= 1 && length <= MAX_DAYS) setDays(length);
  };

  const handleSelectDest = (destName) => {
    setSearchQuery(destName);
    setShowDropdown(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowDropdown(false);
    const matched = findOrGenerateDestination(searchQuery);
    onSearch({ destination: matched, start: from, days, budgetTier, customBudget });
  };

  const dateFields = [
    { label: 'From', ref: fromRef, value: from, onChange: handleFrom, min: today },
    {
      label: 'To', ref: toRef, value: to, onChange: handleTo,
      min: fromOk ? from : today,
      max: fromOk ? addDays(from, MAX_DAYS - 1) : undefined,
    },
  ];

  return (
    <section>
      <div className="relative bg-sea text-white">
        <img
          src={`${HERO_PHOTO}&w=1800`}
          srcSet={[800, 1200, 1800, 2400].map(w => `${HERO_PHOTO}&w=${w} ${w}w`).join(', ')}
          sizes="(max-width: 700px) 200vw, 100vw"
          fetchpriority="high"
          alt=""
          className="absolute inset-0 h-full w-full object-cover object-[60%_60%]"
        />
        {/* Darkens the left for the headline and the top for the menu */}
        <div className="absolute inset-0 bg-gradient-to-r from-sea-dark/90 via-sea-dark/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-sea-dark/60 to-transparent to-45%" />

        <div className="container relative pb-[150px] pt-[140px] sm:pb-[210px] sm:pt-[190px]">
          <h1 className="max-w-[820px] text-balance font-display text-[clamp(46px,7vw,88px)] leading-[1.02]">
            Your perfect journey, every step planned
          </h1>
          <p className="mt-5 max-w-[540px] text-lg leading-relaxed sm:text-[19px]">
            Pick a place and your dates. Get a day-by-day itinerary with hotels, transport and local tips.
          </p>
        </div>
      </div>

      <div className="container relative z-10 -mt-[112px]">
        <form onSubmit={handleSubmit} className="ticket">
          <div className="grid min-w-0 flex-1 grid-cols-2 gap-x-6 gap-y-5 p-6 sm:p-7 md:grid-cols-4">

            {/* Destination */}
            <div className="relative col-span-2">
              <label htmlFor="destination" className="field-label">Destination</label>
              <input
                id="destination"
                type="text"
                placeholder="Where to?"
                value={searchQuery}
                onChange={(e) => { setSearchQuery(e.target.value); setShowDropdown(true); }}
                onFocus={() => setShowDropdown(true)}
                onBlur={() => setShowDropdown(false)}
                onKeyDown={(e) => e.key === 'Escape' && setShowDropdown(false)}
                autoComplete="off"
                className="field text-xl placeholder:font-normal placeholder:text-muted"
                required
              />

              {showDropdown && searchQuery && (
                <div className="absolute inset-x-0 top-full z-30 mt-2 max-h-72 overflow-y-auto rounded-xl border border-line bg-white shadow-ticket">
                  {filteredDestinations.length > 0 ? (
                    filteredDestinations.map(dest => (
                      <button
                        key={dest.id}
                        type="button"
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => handleSelectDest(dest.name)}
                        className="flex w-full items-center gap-3 border-b border-line px-4 py-3 text-left last:border-0 hover:bg-blush"
                      >
                        <img src={sizedImage(dest.image, 120)} alt="" loading="lazy" className="h-11 w-14 rounded-lg bg-sea-pale object-cover" />
                        <span className="min-w-0">
                          <span className="block font-semibold">{dest.name}</span>
                          <span className="text-[15px] text-muted">{dest.country}</span>
                        </span>
                      </button>
                    ))
                  ) : (
                    <p className="px-4 py-3 text-muted">
                      Not in our list yet. Press <b className="text-ink">Plan my trip</b> and we’ll build a plan for “{searchQuery}”.
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Dates */}
            {dateFields.map(({ label, onChange, ...field }) => (
              <label key={label} className="field-label block min-w-0 max-[359px]:col-span-2">
                {label}
                <input
                  type="date"
                  {...field}
                  onChange={(e) => onChange(e.target.value)}
                  aria-label={label === 'From' ? 'Trip start date' : 'Trip end date'}
                  className="field text-base"
                  required
                />
              </label>
            ))}

            {/* Budget */}
            <div className="col-span-2">
              <div className="field-label mb-2">Travel style</div>
              <TierPicker
                value={budgetTier}
                onChange={(tier) => { setBudgetTier(tier); setCustomBudget(TIER_DEFAULT_BUDGET_USD[tier]); }}
              />
            </div>
            <label className="field-label col-span-2 block">
              Budget per person
              <span className="flex items-center gap-1.5 border-b border-line-strong text-xl font-semibold text-ink focus-within:border-ember">
                <span aria-hidden="true">{currency.symbol}</span>
                <input
                  type="number" min="1" value={budgetDisplay} inputMode="numeric"
                  onChange={(e) => setCustomBudget((parseInt(e.target.value, 10) || 0) / currency.rate)}
                  aria-label={`Total budget per person in ${selectedCurrency}`}
                  className="field border-b-0 text-xl"
                  required
                />
              </span>
            </label>
          </div>

          <div className="ticket-stub flex flex-col justify-between gap-5">
            <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 lg:block">
              <div className="font-display text-[38px] leading-tight">{days} {days === 1 ? 'day' : 'days'}</div>
              {fromOk && <div className="text-[15px] text-[#5a4a44]">{formatRange(from, days)}</div>}
            </div>
            <button type="submit" className="btn-primary min-h-[56px] w-full justify-center text-lg">
              Plan my trip <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
