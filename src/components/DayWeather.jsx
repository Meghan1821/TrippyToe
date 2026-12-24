import React from 'react';
import { Droplets } from 'lucide-react';
import { RELIABLE_DAYS } from '../utils/weather';
import { addDays, formatDay, formatLongDay, todayISO } from '../utils/dates';

/** Date heading for one itinerary day, with its forecast or the destination's best season */
export default function DayWeather({ day, forecast, bestTime }) {
  const weather = forecast.byDate[day.date];
  const forecastOpens = addDays(day.date, 1 - RELIABLE_DAYS);

  let reason = 'Forecast unavailable right now.';
  if (day.date < todayISO()) reason = 'This day has passed.';
  else if (forecastOpens > todayISO()) reason = `Forecast opens around ${formatDay(forecastOpens)}.`;

  return (
    <div className="flex flex-col justify-between gap-x-6 gap-y-1 border-b border-line pb-5 pt-3 sm:flex-row sm:items-baseline">
      <h3 className="text-xl font-bold">{formatLongDay(day.date)}</h3>

      <div className="text-[15px] text-muted sm:text-right" aria-live="polite">
        {weather ? (
          <>
            <div className="flex items-center gap-2 text-base text-ink sm:justify-end">
              <span className="text-xl leading-none" aria-hidden="true">{weather.icon}</span>
              <span className="font-semibold">{weather.label}</span>
              <span className="whitespace-nowrap font-bold">{weather.max}° / {weather.min}°C</span>
              {weather.rainChance !== null && (
                <span className="flex items-center gap-1 whitespace-nowrap font-semibold" title="Chance of rain or snow">
                  <Droplets className="h-4 w-4" aria-hidden="true" />
                  <span className="sr-only">Chance of rain or snow:</span>{weather.rainChance}%
                </span>
              )}
            </div>
            <span className="mt-1 block">
              {forecast.place} ·{' '}
              <a href="https://open-meteo.com/" target="_blank" rel="noreferrer" className="underline hover:text-ember">
                Weather data by Open-Meteo.com
              </a>
            </span>
          </>
        ) : forecast.status === 'loading' ? (
          <span>Checking the forecast…</span>
        ) : (
          <>
            {bestTime && <span className="block">Best time to visit: <b className="text-ink">{bestTime}</b></span>}
            <span className="block">{reason}</span>
          </>
        )}
      </div>
    </div>
  );
}
