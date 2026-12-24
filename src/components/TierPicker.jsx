import React from 'react';
import { TIERS } from '../utils/tiers';

export default function TierPicker({ value, onChange }) {
  return (
    <div role="group" aria-label="Travel style" className="grid grid-cols-3 overflow-hidden rounded-xl border border-line-strong">
      {TIERS.map(t => (
        <button
          key={t.key}
          type="button"
          aria-pressed={value === t.key}
          onClick={() => onChange(t.key)}
          className={`min-h-[46px] font-semibold transition-colors focus-visible:-outline-offset-4 ${
            value === t.key ? 'bg-sea text-white' : 'bg-white text-ink hover:bg-sea-pale/50'
          }`}
        >{t.label}</button>
      ))}
    </div>
  );
}
