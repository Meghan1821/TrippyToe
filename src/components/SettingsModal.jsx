import React, { useEffect } from 'react';
import { Globe, CreditCard, X, Settings as SettingsIcon } from 'lucide-react';
import { conversionRates, regionToCurrency } from '../utils/currency';

export default function SettingsModal({
  selectedRegion, setSelectedRegion, selectedCurrency, setSelectedCurrency, onClose,
}) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="settings-title"
    >
      <div
        className="relative max-w-md w-full bg-white rounded-3xl border border-slate-200 shadow-2xl p-6 sm:p-8 text-left animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close preferences"
          className="absolute top-4 right-4 p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 transition-all"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-100 text-orange-500 border border-orange-200">
            <SettingsIcon className="h-5 w-5" />
          </div>
          <div>
            <h3 id="settings-title" className="text-xl font-extrabold font-heading text-[#1a1a2e]">Preferences</h3>
            <p className="text-xs text-slate-500 mt-0.5">Saved on this device for your next visit</p>
          </div>
        </div>

        <div className="mb-5">
          <label htmlFor="region" className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2 flex items-center gap-1.5">
            <Globe className="h-3.5 w-3.5 text-orange-500" /> Travel Region
          </label>
          <select
            id="region"
            value={selectedRegion}
            onChange={(e) => {
              const r = e.target.value;
              setSelectedRegion(r);
              const cur = regionToCurrency[r];
              if (cur) setSelectedCurrency(cur);
            }}
            className="w-full bg-slate-50 border border-slate-300 rounded-xl py-3 px-4 text-[#1a1a2e] focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition-all font-semibold text-sm"
          >
            {Object.keys(regionToCurrency).map(reg => (
              <option key={reg} value={reg}>{reg}</option>
            ))}
          </select>
        </div>

        <div className="mb-6">
          <label htmlFor="currency" className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2 flex items-center gap-1.5">
            <CreditCard className="h-3.5 w-3.5 text-orange-500" /> Preferred Currency
          </label>
          <select
            id="currency"
            value={selectedCurrency}
            onChange={(e) => setSelectedCurrency(e.target.value)}
            className="w-full bg-slate-50 border border-slate-300 rounded-xl py-3 px-4 text-[#1a1a2e] focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition-all font-semibold text-sm"
          >
            {Object.entries(conversionRates).map(([code, details]) => (
              <option key={code} value={code}>
                {code} ({details.symbol}) — {details.name}
              </option>
            ))}
          </select>
        </div>

        <button onClick={onClose} className="w-full btn-primary justify-center py-3.5 rounded-xl font-bold">
          Save Preferences
        </button>
      </div>
    </div>
  );
}
