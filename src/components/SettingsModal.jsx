import React from 'react';
import { conversionRates, regionToCurrency } from '../utils/currency';
import Modal from './Modal';

export default function SettingsModal({
  selectedRegion, setSelectedRegion, selectedCurrency, setSelectedCurrency, onClose,
}) {
  return (
    <Modal title="Preferences" subtitle="Saved on this device for your next visit" onClose={onClose}>
      {(close) => (
        <>
          <label className="field-label mb-5 block">
            Travel region
            <select
              id="region"
              value={selectedRegion}
              onChange={(e) => {
                const r = e.target.value;
                setSelectedRegion(r);
                const cur = regionToCurrency[r];
                if (cur) setSelectedCurrency(cur);
              }}
              className="field text-lg"
            >
              {Object.keys(regionToCurrency).map(reg => (
                <option key={reg} value={reg}>{reg}</option>
              ))}
            </select>
          </label>

          <label className="field-label mb-7 block">
            Currency
            <select
              id="currency"
              value={selectedCurrency}
              onChange={(e) => setSelectedCurrency(e.target.value)}
              className="field text-lg"
            >
              {Object.entries(conversionRates).map(([code, details]) => (
                <option key={code} value={code}>{details.name} ({details.symbol} {code})</option>
              ))}
            </select>
          </label>

          <button onClick={close} className="btn-primary w-full justify-center">Done</button>
        </>
      )}
    </Modal>
  );
}
