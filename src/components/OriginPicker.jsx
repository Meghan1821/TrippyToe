import React from 'react';
import { ChevronDown } from 'lucide-react';
import { originCities } from '../data/cities';

const GROUPS = [
  { label: 'India', cities: originCities.filter(c => c.country === 'India') },
  { label: 'Other countries', cities: originCities.filter(c => c.country !== 'India') },
];

/** Where the trip starts. A plain select, so phones show their own full-size list. */
export default function OriginPicker({ value, onChange }) {
  return (
    <label className="field-label block min-w-0">
      Starting city
      <span className="relative block">
        <select
          value={value || ''}
          onChange={(e) => onChange(e.target.value || null)}
          className={`field cursor-pointer appearance-none truncate pr-8 text-lg ${value ? '' : 'text-muted'}`}
        >
          <option value="">Choose the nearest city</option>
          {GROUPS.map(({ label, cities }) => (
            <optgroup key={label} label={label}>
              {cities.map(city => <option key={city.id} value={city.id}>{city.name}</option>)}
            </optgroup>
          ))}
        </select>
        <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-1 top-1/2 h-5 w-5 -translate-y-1/2 text-ink" />
      </span>
    </label>
  );
}
