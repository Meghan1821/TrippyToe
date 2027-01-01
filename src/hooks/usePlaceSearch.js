import { useEffect, useRef, useState } from 'react';
import { findPlaces } from '../map/placeSearch';

const EMPTY = { status: 'idle', places: [], isNearby: true };

/** `firstText` fills in the search without running it. status is "idle" (not searched since the text last changed), "searching", "found", "none" or "failed" */
export function usePlaceSearch(destination, firstText = '') {
  const [text, setText] = useState(firstText);
  const [result, setResult] = useState(EMPTY);
  const latest = useRef(0); // answers to an earlier search are ignored
  useEffect(() => () => { latest.current = -1; }, []);

  const change = (value) => {
    latest.current += 1;
    setText(value);
    setResult(EMPTY);
  };

  const find = async () => {
    if (!text.trim() || result.status === 'searching') return;
    const id = ++latest.current;
    const finish = (next) => latest.current === id && setResult({ ...EMPTY, ...next });
    finish({ status: 'searching' });
    try {
      const { places, isNearby } = await findPlaces(text.trim(), destination);
      finish({ status: places.length ? 'found' : 'none', places, isNearby });
    } catch {
      finish({ status: 'failed' });
    }
  };

  return { text, setText: change, find, ...result };
}
