import React from 'react';
import { convertAndFormat } from '../utils/currency';

export default function TravelSuggestions({ destination, selectedCurrency }) {
  return (
    <section id="getting-there" className="scroll-mt-20">
      <h2 className="title-aside mb-1">Getting there</h2>

      {(destination.travelModes || []).map((mode) => (
        <div key={mode.type} className="flex justify-between gap-4 border-b border-line py-4">
          <div className="min-w-0">
            <h3 className="text-lg font-bold leading-snug">{mode.type}</h3>
            <p className="text-[15px] text-muted">{mode.duration}, {mode.frequency}</p>
          </div>
          <div className="flex-none text-lg font-bold">{convertAndFormat(mode.price, selectedCurrency)}</div>
        </div>
      ))}
    </section>
  );
}
