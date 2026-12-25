import React from 'react';
import { Clock } from 'lucide-react';
import { MAX_DAYS } from '../utils/dates';
import { tightSpots } from '../utils/pacing';

const listOf = (items) => new Intl.ListFormat('en-GB').format(items);
const countDays = (n) => `${n} ${n === 1 ? 'day' : 'days'}`;

/** Says so when the chosen places need more time than the trip has. Nothing is left out quietly. */
export default function TightPlan({ itinerary, isEdited, destination, onChangeDays }) {
  const { days, daysNeeded } = itinerary;
  const { fullDays, shortStays } = tightSpots(days, destination);
  if (!fullDays.length && !shortStays.length) return null;

  const details = [
    fullDays.length > 0 && `${fullDays.length === 1 ? 'Day' : 'Days'} ${listOf(fullDays.map(String))} ${fullDays.length === 1 ? 'has' : 'have'} more to see than fits comfortably.`,
    ...shortStays.map(({ place, days: wanted, planned }) => `${place.name} needs ${countDays(wanted)} and has ${planned}.`),
  ].filter(Boolean).join(' ');

  const canExtend = !isEdited && daysNeeded <= MAX_DAYS;
  let advice = 'Everything you picked is still in the plan. ';
  if (isEdited) advice = 'Move or remove a stop, or make the trip longer.';
  else if (canExtend) advice += `Add ${countDays(daysNeeded - days.length)} to see it all properly, or leave out a place.`;
  else advice += `Seeing it all properly takes ${daysNeeded} days, and trips here can have up to ${MAX_DAYS}, so try leaving out a place.`;

  return (
    <section aria-label="This plan is tight" className="mb-5 rounded-2xl bg-blush p-5">
      <h3 className="flex items-center gap-2.5 text-lg font-bold">
        <Clock className="h-5 w-5 flex-none text-ember-dark" aria-hidden="true" />
        {isEdited ? 'This plan is a tight fit' : `Your places need more than ${countDays(days.length)}`}
      </h3>
      <p className="mt-1.5 max-w-[60ch] leading-relaxed">{details} {advice}</p>
      {!isEdited && (
        <div className="mt-4 flex flex-wrap gap-2.5 print:hidden">
          {canExtend && (
            <button onClick={() => onChangeDays(daysNeeded)} className="btn-primary">Make it {countDays(daysNeeded)}</button>
          )}
          <a href="#places" onClick={(e) => { e.preventDefault(); document.getElementById('places').scrollIntoView(); }} className="btn-secondary">Choose places</a>
        </div>
      )}
    </section>
  );
}
