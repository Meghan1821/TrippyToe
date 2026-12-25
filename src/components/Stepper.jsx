import React from 'react';
import { Minus, Plus } from 'lucide-react';

/** A number changed one step at a time, with its field label above */
export default function Stepper({ label, groupLabel, value, min, max, text, less, more, onChange }) {
  return (
    <div>
      <div className="field-label mb-1.5">{label}</div>
      <div className="flex items-center justify-between rounded-xl border border-line-strong" role="group" aria-label={groupLabel}>
        <button
          type="button"
          onClick={() => onChange(value - 1)}
          disabled={value <= min}
          aria-label={less}
          className="btn-icon hover:text-ember disabled:opacity-30"
        ><Minus className="h-5 w-5" /></button>
        <span className="font-semibold" aria-live="polite">{text}</span>
        <button
          type="button"
          onClick={() => onChange(value + 1)}
          disabled={value >= max}
          aria-label={more}
          className="btn-icon hover:text-ember disabled:opacity-30"
        ><Plus className="h-5 w-5" /></button>
      </div>
    </div>
  );
}
