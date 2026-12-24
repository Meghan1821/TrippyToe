import React, { useEffect, useState } from 'react';
import { addDays, formatDay, isValidISODate, todayISO } from '../utils/dates';

/** Start date of the open trip. The end follows from its length (see the days stepper). */
export default function TripDates({ start, days, onChange }) {
  // Typing a date passes through half-finished values, so only finished ones reach the trip
  const [draft, setDraft] = useState(start || '');
  useEffect(() => setDraft(start || ''), [start]);

  const today = todayISO();
  const handleChange = (value) => {
    setDraft(value);
    if (isValidISODate(value) && value >= today) onChange(value);
  };
  const handleBlur = () => {
    if (!draft) onChange(null);
    else setDraft(start || '');
  };

  return (
    <div>
      <label className="field-label block">
        {start ? 'Dates' : 'Add your start date'}
        <span className="flex items-center gap-3 border-b border-line-strong text-base font-semibold text-ink focus-within:border-ember">
          <input
            type="date"
            min={today}
            value={draft}
            onChange={(e) => handleChange(e.target.value)}
            onBlur={handleBlur}
            aria-label="Trip start date"
            className="field w-auto flex-1 border-b-0"
          />
          {start && <span data-testid="trip-end" className="whitespace-nowrap">to {formatDay(addDays(start, days - 1))}</span>}
        </span>
      </label>
    </div>
  );
}
