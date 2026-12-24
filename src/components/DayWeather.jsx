import React from 'react';
import { CalendarDays, Droplets } from 'lucide-react';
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
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div>
        <span className="block text-slate-400 font-bold uppercase tracking-wider text-[10px] mb-0.5">Day {day.dayNumber}</span>
        <h3 className="text-base font-extrabold font-heading text-[#1a1a2e] flex items-center gap-2">
          <CalendarDays className="h-4 w-4 text-orange-500" /> {formatLongDay(day.date)}
        </h3>
      </div>

      <div className="text-xs text-slate-500 sm:text-right" aria-live="polite">
        {weather ? (
          <>
            <div className="flex items-center sm:justify-end gap-2 text-sm text-[#1a1a2e]">
              <span className="text-xl leading-none" aria-hidden="true">{weather.icon}</span>
              <span className="font-bold">{weather.label}</span>
              <span className="font-extrabold font-heading whitespace-nowrap">{weather.max}° / {weather.min}°C</span>
              {weather.rainChance !== null && (
                <span className="flex items-center gap-1 text-sky-600 font-semibold whitespace-nowrap" title="Chance of rain or snow">
                  <Droplets className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="sr-only">Chance of rain or snow:</span>{weather.rainChance}%
                </span>
              )}
            </div>
            <span className="block mt-1">
              {forecast.place} ·{' '}
              <a href="https://open-meteo.com/" target="_blank" rel="noreferrer" className="underline hover:text-orange-600">
                Weather data by Open-Meteo.com
              </a>
            </span>
          </>
        ) : forecast.status === 'loading' ? (
          <span>Checking the forecast…</span>
        ) : (
          <>
            {bestTime && (
              <span className="block text-sm text-[#1a1a2e]">Best time to visit: <b>{bestTime}</b></span>
            )}
            <span className="block mt-1">{reason}</span>
          </>
        )}
      </div>
    </div>
  );
}
