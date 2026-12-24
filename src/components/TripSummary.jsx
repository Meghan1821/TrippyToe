import React from 'react';
import { Minus, Plus } from 'lucide-react';
import { convertAndFormat } from '../utils/currency';
import { MIN_DAYS, MAX_DAYS, clampDays } from '../utils/dates';
import TierPicker from './TierPicker';
import TripDates from './TripDates';

/** The ticket under the trip photo: change dates, length and style, and see what it costs */
export default function TripSummary({ destination, itinerary, trip, onChange, selectedCurrency, budgetUSD }) {
  const { start, days, tier } = trip;
  const money = (usd) => convertAndFormat(usd, selectedCurrency);

  // Rough per-person trip total: daily spend from the planner + cheapest stay in the chosen tier
  const tierHotels = destination.hotels?.[tier] || destination.hotels?.midRange || [];
  const nightly = tierHotels.length ? Math.min(...tierHotels.map(h => h.pricePerNight)) : 0;
  const nights = Math.max(days - 1, 1);
  const totalUSD = itinerary.estimatedCost + nightly * nights;
  const hasBudget = typeof budgetUSD === 'number' && budgetUSD > 0;
  const spareUSD = budgetUSD - totalUSD;

  return (
    <section className="container relative z-10 -mt-16 print:mt-6" aria-label="Trip summary">
      <div data-ticket className="ticket ticket-opens">
        <div className="grid min-w-0 flex-1 grid-cols-1 content-center gap-x-8 gap-y-5 p-6 sm:grid-cols-2 sm:p-7 print:hidden">
          <div className="sm:col-span-2">
            <TripDates start={start} days={days} onChange={(next) => onChange({ start: next })} />
          </div>
          <div>
            <div className="field-label mb-1.5">Length</div>
            <div className="flex items-center justify-between rounded-xl border border-line-strong" role="group" aria-label="Trip length">
              <button
                onClick={() => onChange({ days: clampDays(days - 1) })}
                disabled={days <= MIN_DAYS}
                aria-label="One day fewer"
                className="btn-icon hover:text-ember disabled:opacity-30"
              ><Minus className="h-5 w-5" /></button>
              <span className="font-semibold" aria-live="polite">{days} {days === 1 ? 'day' : 'days'}</span>
              <button
                onClick={() => onChange({ days: clampDays(days + 1) })}
                disabled={days >= MAX_DAYS}
                aria-label="One day more"
                className="btn-icon hover:text-ember disabled:opacity-30"
              ><Plus className="h-5 w-5" /></button>
            </div>
          </div>
          <div>
            <div className="field-label mb-1.5">Travel style</div>
            <TierPicker value={tier} onChange={(next) => onChange({ tier: next })} />
          </div>
        </div>

        <div className="ticket-stub text-[15px] text-[#5a4a44] lg:w-[330px]">
          <div>Estimated total per person</div>
          <div className="font-display text-[44px] leading-tight text-ink">{money(totalUSD)}</div>
          <p className="mt-1">
            {nights} {nights === 1 ? 'night' : 'nights'} from {money(nightly)} each, plus {money(itinerary.estimatedCost)} daily spend. Getting there is extra.
          </p>
          {hasBudget && (
            <p className={`mt-2 font-bold ${spareUSD >= 0 ? 'text-ink' : 'text-ember-dark'}`}>
              {spareUSD >= 0
                ? `${money(spareUSD)} left from your ${money(budgetUSD)} budget`
                : `${money(-spareUSD)} over your ${money(budgetUSD)} budget. Try fewer days or a lower style.`}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
