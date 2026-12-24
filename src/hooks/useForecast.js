import { useEffect, useState } from 'react';
import { fetchForecast, FORECAST_DAYS } from '../utils/weather';
import { addDays, todayISO } from '../utils/dates';

const IDLE = { status: 'idle', place: null, byDate: {} };

/**
 * Forecast for a dated trip. status is "idle" (no dates, or none of them within
 * forecast range, so nothing is requested), "loading", "ready" or "error".
 */
export function useForecast(destination, start, days) {
  const [forecast, setForecast] = useState(IDLE);

  // One day of slack each side: it can already be tomorrow, or still yesterday, over there
  const today = todayISO();
  const inRange = Boolean(destination && start)
    && start <= addDays(today, FORECAST_DAYS)
    && addDays(start, days - 1) >= addDays(today, -1);

  useEffect(() => {
    if (!inRange) {
      setForecast(IDLE);
      return undefined;
    }
    let current = true;
    setForecast({ ...IDLE, status: 'loading' });
    fetchForecast(destination).then(
      (data) => current && setForecast({ status: 'ready', ...data }),
      () => current && setForecast({ ...IDLE, status: 'error' }),
    );
    return () => { current = false; };
  }, [destination, inRange]);

  return forecast;
}
