import React, { useRef } from 'react';
import { MapPin, Search, X } from 'lucide-react';

const MESSAGES = {
  searching: 'Looking…',
  none: 'No place found. Check the spelling, or add the town. You can also save without a pin.',
  failed: 'The search didn’t work. Try again, or save without a pin.',
};

/** Search for the place of a stop, and pick the right one. usePlaceSearch holds the state. */
export default function PlaceFinder({ search, where, onPick }) {
  const { text, setText, status, places, isNearby, find } = search;
  const input = useRef(null);

  if (where) {
    return (
      <div>
        <span className="field-label">On the map</span>
        <div className="flex min-h-[48px] items-center gap-2.5 border-b border-line-strong">
          <MapPin className="h-5 w-5 flex-none text-ember" aria-hidden="true" />
          <span className="min-w-0 flex-1 break-words py-2 font-semibold">{where.name}</span>
          <button type="button" onClick={() => onPick(null)} aria-label={`Take ${where.name} off the map`} className="btn-icon -mr-2.5 text-muted hover:text-ember">
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <label className="field-label" htmlFor="stop-place">Place (optional, puts it on the map)</label>
      <div className="flex items-center border-b border-line-strong focus-within:border-ember">
        <input
          id="stop-place"
          ref={input}
          className="field flex-1 !border-b-0"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key !== 'Enter' || e.nativeEvent.isComposing) return;
            e.preventDefault(); // search instead of saving the stop
            find();
          }}
          maxLength={100}
          enterKeyHint="search"
          autoComplete="off"
          placeholder="Name of a café, hotel or street"
        />
        <button
          type="button"
          onClick={() => (text.trim() ? find() : input.current.focus())}
          disabled={status === 'searching'}
          className="inline-flex min-h-[48px] flex-none items-center gap-1.5 pl-3 font-bold text-ember hover:text-ember-dark"
        >
          <Search className="h-5 w-5" aria-hidden="true" /> Find
        </button>
      </div>

      <div role="status" className="text-[15px] text-muted">
        {MESSAGES[status] && <p className="mt-2">{MESSAGES[status]}</p>}
        {status === 'found' && <p className="mt-2">{isNearby ? 'Choose the right one:' : 'Nothing nearby. These are further away:'}</p>}
      </div>
      {status === 'found' && (
        <ul className="mt-1">
          {places.map(place => (
            <li key={`${place.name}|${place.address}`} className="border-b border-line">
              <button type="button" onClick={() => onPick(place)} className="flex min-h-[52px] w-full items-start gap-2.5 py-2.5 text-left hover:text-ember">
                <MapPin className="mt-0.5 h-5 w-5 flex-none text-ember" aria-hidden="true" />
                <span className="min-w-0 break-words">
                  <span className="block font-bold">{place.name}</span>
                  <span className="block text-[15px] text-muted">{place.address}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
      <p className="mt-1.5 text-[15px] text-muted">
        Searches <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer" className="underline hover:text-ember">OpenStreetMap</a>.
      </p>
    </div>
  );
}
