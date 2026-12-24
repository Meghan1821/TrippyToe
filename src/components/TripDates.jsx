import React, { useEffect, useState } from 'react';
import { Calendar } from 'lucide-react';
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
    <div className="flex items-center gap-2 flex-wrap text-xs font-bold text-slate-700">
      <label className="flex items-center gap-2">
        <Calendar className="h-4 w-4 text-orange-500" />
        {start ? 'From' : 'Add your start date'}
        <input
          type="date"
          min={today}
          value={draft}
          onChange={(e) => handleChange(e.target.value)}
          onBlur={handleBlur}
          aria-label="Trip start date"
          className="bg-slate-50 border border-slate-200 rounded-lg py-1.5 px-2 focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
        />
      </label>
      {start && <span data-testid="trip-end">to {formatDay(addDays(start, days - 1))}</span>}
    </div>
  );
}
