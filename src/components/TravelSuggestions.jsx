import React from 'react';
import { Plane, Train, Car, Navigation } from 'lucide-react';
import { convertAndFormat } from '../utils/currency';

export default function TravelSuggestions({ destination, selectedCurrency }) {
  const travelModes = destination.travelModes || [];

  const getIcon = (type) => {
    if (type.toLowerCase().includes('flight')) return <Plane className="h-5 w-5" />;
    if (type.toLowerCase().includes('train')) return <Train className="h-5 w-5" />;
    return <Car className="h-5 w-5" />;
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-md p-6 animate-slide-up">
      <div className="flex items-center gap-3 mb-5">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-50 text-cyan-600 border border-cyan-200">
          <Navigation className="h-5 w-5" />
        </div>
        <div>
          <h3 className="text-lg font-bold font-heading text-[#1a1a2e]">Transit & Routes</h3>
          <p className="text-xs text-cyan-600 font-semibold uppercase tracking-wider">
            How to reach {destination.name}
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        {travelModes.map((mode, idx) => (
          <div
            key={idx}
            className="flex items-center justify-between p-4 bg-slate-50 border border-slate-200 rounded-xl hover-card"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white border border-slate-200 text-orange-500 shadow-sm">
                {getIcon(mode.type)}
              </div>
              <div>
                <h4 className="font-extrabold text-sm text-[#1a1a2e] font-heading">{mode.type}</h4>
                <div className="flex flex-col sm:flex-row sm:items-center gap-x-2 gap-y-0.5 text-[11px] text-slate-500 mt-0.5">
                  <span>⏱ {mode.duration}</span>
                  <span className="hidden sm:inline text-slate-300">•</span>
                  <span>🗓 {mode.frequency}</span>
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm font-extrabold font-heading text-[#1a1a2e]">
                {convertAndFormat(mode.price, selectedCurrency)}
              </div>
              <div className="text-[10px] text-slate-400 font-semibold mt-0.5">Est. ticket</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
