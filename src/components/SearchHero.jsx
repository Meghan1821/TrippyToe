import React, { useMemo, useRef, useState } from 'react';
import { Search, Calendar, Wallet, Sparkles, MapPin, ArrowRight } from 'lucide-react';
import { allDestinations, featuredDestinations } from '../data';
import { findOrGenerateDestination } from '../utils/destinationGenerator';
import { conversionRates } from '../utils/currency';
import { sizedImage } from '../utils/image';
import { MAX_DAYS, addDays, daysBetween, isValidISODate, todayISO } from '../utils/dates';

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

  const datesAreValid = () => fromRef.current.reportValidity() && toRef.current.reportValidity();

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

  return (
    <section className="relative overflow-hidden">
      {/* Full-bleed hero photo */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1600&q=70"
          srcSet="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=800&q=70 800w, https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1600&q=70 1600w"
          sizes="100vw"
          fetchpriority="high"
          alt=""
          className="h-full w-full object-cover object-center"
        />
        {/* Warm overlay - lighter than before */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/40 to-[#f8f5f0]"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-black/30"></div>
      </div>

      <div className="container relative z-10 text-center pt-28 pb-24">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/20 border border-white/40 text-white text-sm font-semibold mb-6 backdrop-blur-sm">
          <Sparkles className="h-4 w-4 text-amber-300" /> World-Class Travel Planning
        </div>

        {/* Hero Heading */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white mb-5 leading-tight max-w-4xl mx-auto drop-shadow-lg">
          Craft Your Perfect Journey,{' '}<br className="hidden sm:inline" />
          <span className="text-gradient-orange">Every Step Planned</span>,{' '}
          <span style={{ background: 'linear-gradient(135deg,#38bdf8,#818cf8)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent' }}>
            Every Moment Remembered
          </span>
        </h1>

        <p className="text-white/85 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed drop-shadow">
          Search any destination worldwide — get a fully curated day-by-day itinerary with hotels, transport options, and local travel tips.
        </p>

        {/* Search Form Card */}
        <div className="max-w-4xl mx-auto bg-white/95 backdrop-blur-xl p-6 sm:p-8 rounded-3xl shadow-2xl border border-white/60 animate-slide-up">
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end text-left">

            {/* Destination Search */}
            <div className="md:col-span-4 relative">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2 flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-orange-500" /> Destination
              </label>
              <div className="relative">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search destination..."
                  value={searchQuery}
                  onChange={(e) => { setSearchQuery(e.target.value); setShowDropdown(true); }}
                  onFocus={() => setShowDropdown(true)}
                  onBlur={() => setShowDropdown(false)}
                  onKeyDown={(e) => e.key === 'Escape' && setShowDropdown(false)}
                  aria-label="Destination"
                  autoComplete="off"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-11 pr-4 text-[#1a1a2e] placeholder-slate-400 focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition-all font-medium text-sm"
                  required
                />
              </div>

              {/* Dropdown */}
              {showDropdown && searchQuery && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden z-30 max-h-60 overflow-y-auto">
                  {filteredDestinations.length > 0 ? (
                    filteredDestinations.map(dest => (
                      <button
                        key={dest.id}
                        type="button"
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => handleSelectDest(dest.name)}
                        className="w-full px-4 py-3 text-left text-[#1a1a2e] hover:bg-orange-50 flex items-center justify-between border-b border-slate-100 last:border-0 transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <img src={sizedImage(dest.image, 96)} alt="" loading="lazy" className="h-8 w-12 rounded-lg object-cover bg-slate-200" />
                          <div>
                            <span className="font-semibold block text-sm">{dest.name}</span>
                            <span className="text-xs text-slate-400">{dest.country}</span>
                          </div>
                        </div>
                        <ArrowRight className="h-4 w-4 text-slate-400" />
                      </button>
                    ))
                  ) : (
                    <div className="px-4 py-3 text-sm text-slate-500">
                      Not in our list yet — press <b>Plan My Trip</b> and we'll build a plan for “{searchQuery}”.
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Dates */}
            <div className="md:col-span-8">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2 flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-orange-500" /> Travel dates
                <span className="normal-case tracking-normal text-slate-400">({days} {days === 1 ? 'day' : 'days'}, up to {MAX_DAYS})</span>
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { label: 'From', ref: fromRef, value: from, onChange: handleFrom, min: today },
                  {
                    label: 'To', ref: toRef, value: to, onChange: handleTo,
                    min: fromOk ? from : today,
                    max: fromOk ? addDays(from, MAX_DAYS - 1) : undefined,
                  },
                ].map(({ label, onChange, ...field }) => (
                  <label key={label} className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl px-4 focus-within:border-orange-400 focus-within:ring-2 focus-within:ring-orange-100 transition-all">
                    <span className="text-xs font-bold text-slate-400 w-8">{label}</span>
                    <input
                      type="date"
                      {...field}
                      onChange={(e) => onChange(e.target.value)}
                      aria-label={label === 'From' ? 'Trip start date' : 'Trip end date'}
                      className="flex-1 min-w-0 bg-transparent py-3 text-[#1a1a2e] focus:outline-none font-medium text-sm"
                      required
                    />
                  </label>
                ))}
              </div>
            </div>

            {/* Budget */}
            <div className="md:col-span-12">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2 flex items-center gap-1.5">
                <Wallet className="h-3.5 w-3.5 text-orange-500" /> Budget Per Person
              </label>
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="grid grid-cols-3 bg-slate-100 rounded-xl p-1 border border-slate-200 w-full sm:w-auto flex-1">
                  {[
                    { key: 'budget', label: '$ Eco' },
                    { key: 'midRange', label: '$$ Mid' },
                    { key: 'luxury', label: '$$$ Luxe' }
                  ].map(tier => (
                    <button
                      key={tier.key}
                      type="button"
                      onClick={() => {
                        setBudgetTier(tier.key);
                        setCustomBudget(TIER_DEFAULT_BUDGET_USD[tier.key]);
                      }}
                      className={`py-2 px-3 text-xs font-bold rounded-lg transition-all ${
                        budgetTier === tier.key
                          ? 'bg-orange-500 text-white shadow-md'
                          : 'text-slate-500 hover:text-[#1a1a2e]'
                      }`}
                    >
                      {tier.label}
                    </button>
                  ))}
                </div>
                <div className="relative flex-1">
                  <input
                    type="number" min="1" value={budgetDisplay}
                    onChange={(e) => setCustomBudget((parseInt(e.target.value, 10) || 0) / currency.rate)}
                    aria-label={`Total budget per person in ${selectedCurrency}`}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-8 pr-4 text-[#1a1a2e] focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition-all font-medium text-sm"
                    required
                  />
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-sm">{currency.symbol}</span>
                </div>
              </div>
            </div>

            {/* Submit */}
            <div className="md:col-span-12 mt-2">
              <button type="submit" className="w-full btn-primary justify-center py-4 rounded-xl text-base font-bold shadow-lg">
                <ArrowRight className="h-5 w-5" /> Plan My Trip
              </button>
            </div>
          </form>
        </div>

        {/* Quick-pick destinations */}
        <div className="mt-10 max-w-4xl mx-auto">
          <p className="text-white/70 font-semibold text-xs uppercase tracking-widest mb-5">Popular Destinations</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {featuredDestinations.map(dest => (
              <button
                type="button"
                key={dest.id}
                onClick={() => {
                  if (!datesAreValid()) return;
                  setSearchQuery(dest.name);
                  onSearch({ destination: dest, start: from, days, budgetTier, customBudget });
                }}
                className="group relative h-28 rounded-2xl overflow-hidden cursor-pointer border-2 border-white/20 hover:border-orange-400 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1"
              >
                <img
                  src={sizedImage(dest.image, 400)}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex flex-col justify-end p-3 text-left">
                  <span className="text-white font-extrabold text-sm font-heading drop-shadow">{dest.name}</span>
                  <span className="text-white/75 text-[10px]">{dest.country}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
