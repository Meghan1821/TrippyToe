import React from 'react';
import { convertAndFormat } from '../utils/currency';
import { MIN_DAYS, MAX_DAYS } from '../utils/dates';
import { count, tripCosts } from '../utils/costs';
import OriginPicker from './OriginPicker';
import Stepper from './Stepper';
import TierPicker from './TierPicker';
import TravellersStepper from './TravellersStepper';
import TripDates from './TripDates';

/** What the total says about travel: its cost, or why it isn't in there */
function travelLine({ status, from, ways }, way, money) {
  if (status === 'idle') return ['Getting there', 'Add your starting city'];
  if (status === 'loading') return [`From ${from.name} and back`, 'Working it out…'];
  if (status === 'error') return [`From ${from.name} and back`, 'Not included'];
  if (!ways.length) return ['Getting there', 'You’re already there'];
  return [`From ${from.name} and back (${way.type.split(',')[0].toLowerCase()})`, money(way.groupUSD)];
}

/** The ticket under the trip photo: change the trip's details, and see what it costs */
export default function TripSummary({ destination, trip, route, onChange, selectedCurrency, budgetUSD }) {
  const { start, days, tier, origin, travellers } = trip;
  const money = (usd) => convertAndFormat(usd, selectedCurrency);

  const costs = tripCosts({
    destination, days, budgetTier: tier, travellers, ways: route.ways,
    // The place lookup knows the country of typed-in destinations
    country: route.to?.country || destination.country,
  });
  const lines = [
    travelLine(route, costs.way, money),
    [`Stay (${count(costs.rooms, 'room')}, ${count(costs.nights, 'night')})`, money(costs.stay)],
    ['Food, sights and getting around', money(costs.spend)],
  ];
  const hasBudget = typeof budgetUSD === 'number' && budgetUSD > 0;
  const spareUSD = budgetUSD - costs.perPerson;
  const each = travellers > 1 ? ' each' : '';

  return (
    <section className="container relative z-10 -mt-16 print:mt-6" aria-label="Trip summary">
      <div data-ticket className="ticket ticket-opens">
        <div className="grid min-w-0 flex-1 grid-cols-1 content-center gap-x-8 gap-y-5 p-6 sm:grid-cols-2 sm:p-7 print:hidden">
          <OriginPicker value={origin} onChange={(next) => onChange({ origin: next })} />
          <TripDates start={start} days={days} onChange={(next) => onChange({ start: next })} />
          <TravellersStepper value={travellers} onChange={(next) => onChange({ travellers: next })} />
          <Stepper
            label="Length"
            groupLabel="Trip length"
            value={days}
            min={MIN_DAYS}
            max={MAX_DAYS}
            text={count(days, 'day')}
            less="One day fewer"
            more="One day more"
            onChange={(next) => onChange({ days: next })}
          />
          <div className="sm:col-span-2">
            <div className="field-label mb-1.5">Travel style</div>
            <TierPicker value={tier} onChange={(next) => onChange({ tier: next })} />
          </div>
        </div>

        <div className="ticket-stub text-[15px] text-[#5a4a44] lg:w-[370px]">
          <div>Estimated total for {count(travellers, 'person', 'people')}</div>
          <div className="font-display text-[44px] leading-tight text-ink">{money(costs.total)}</div>
          {travellers > 1 && <p className="font-bold text-ink">{money(costs.perPerson)} per person</p>}
          <dl className="mt-3">
            {lines.map(([label, amount]) => (
              <div key={label} className="flex justify-between gap-4 border-t border-line-strong/60 py-2">
                <dt>{label}</dt>
                <dd className="text-right font-bold text-ink">{amount}</dd>
              </div>
            ))}
          </dl>
          {hasBudget && (
            <p className={`mt-2 font-bold ${spareUSD >= 0 ? 'text-ink' : 'text-ember-dark'}`}>
              {spareUSD >= 0
                ? `${money(spareUSD)}${each} left from your ${money(budgetUSD)} budget`
                : `${money(-spareUSD)}${each} over your ${money(budgetUSD)} budget. Try fewer days or a lower style.`}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
