import React, { useState } from 'react';
import { Box } from 'lucide-react';
import { sizedImage } from '../utils/image';
import { formatDay } from '../utils/dates';
import DayWeather from './DayWeather';
import TripMap from './TripMap';
import DirectionsLink from './DirectionsLink';
import { placeDirections } from '../utils/directions';
import { findArModel } from '../data/arModels';

export default function ItineraryDisplay({ itinerary, destination, forecast, arUrlFor, onViewAR, actions }) {
  const [selectedDay, setSelectedDay] = useState(1);
  const [turn, setTurn] = useState(''); // which way the day's plan swings in
  const chooseDay = (day) => {
    if (day !== activeDay) setTurn(day > activeDay ? 'animate-day-next' : 'animate-day-prev');
    setSelectedDay(day);
  };

  // If the trip gets shorter (or a new trip loads), never point at a day that no longer exists
  const activeDay = Math.min(selectedDay, itinerary.days.length);
  const currentDay = itinerary.days.find((d) => d.dayNumber === activeDay);

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
        <h2 className="title-section">Day by day</h2>
        {actions}
      </div>

      {/* Day picker */}
      <div className="rail -mx-5 flex gap-2.5 px-5 py-1 print:hidden" role="group" aria-label="Choose a day">
        {itinerary.days.map((day) => (
          <button
            key={day.dayNumber}
            onClick={() => chooseDay(day.dayNumber)}
            aria-pressed={activeDay === day.dayNumber}
            className={`min-h-[52px] min-w-[112px] flex-1 whitespace-nowrap rounded-[14px] border px-3 py-2.5 leading-snug transition-colors ${
              activeDay === day.dayNumber
                ? 'border-sea bg-sea text-white'
                : 'border-line-strong bg-white hover:border-sea'
            }`}
          >
            <span className="block text-lg font-bold">Day {day.dayNumber}</span>
            {day.date && <span className="text-[15px]">{formatDay(day.date)}</span>}
          </button>
        ))}
      </div>

      <TripMap key={destination.id} destination={destination} days={itinerary.days} activeDay={activeDay} />

      <div key={activeDay} className={turn}>
      <div className="hidden pt-4 text-xl font-bold print:block">Day {activeDay}</div>
      <div className="mt-3">
        {currentDay.date && (
          <DayWeather day={currentDay} forecast={forecast} bestTime={destination.bestTime} />
        )}
      </div>

      {/* Timeline */}
      {currentDay.activities.map((activity) => {
        const place = activity.placeId
          ? destination.places.find(p => p.id === activity.placeId)
          : null;
        const directions = place && placeDirections(place.id);

        return (
          <article key={activity.time} className="grid gap-x-5 gap-y-1 border-b border-line py-6 md:grid-cols-[96px_minmax(0,1fr)]">
            <div className="whitespace-nowrap text-[17px] font-bold leading-8 text-ember-dark">{activity.time}</div>
            <div className="min-w-0">
              <h3 className={place ? 'font-display text-[30px] leading-tight' : 'text-xl font-bold leading-8'}>{activity.title}</h3>
              <p className="mt-1.5 max-w-[60ch] leading-relaxed text-muted">{activity.description}</p>

              {place && (
                <>
                  <div className="rise-in relative mt-4 aspect-[16/9] overflow-hidden rounded-2xl bg-sea-pale">
                    <img
                      src={sizedImage(place.image, 1000)}
                      alt={place.name}
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                    {findArModel(place.id) && (
                      <a
                        href={arUrlFor(place)}
                        onClick={(e) => {
                          if (e.ctrlKey || e.metaKey || e.shiftKey) return; // let the browser open a new tab
                          e.preventDefault();
                          onViewAR(place);
                        }}
                        aria-label={`View ${place.name} in AR`}
                        className="absolute bottom-3.5 right-3.5 flex min-h-[48px] items-center gap-2 rounded-full bg-white px-5 font-bold shadow-lg transition-colors hover:bg-ember hover:text-white print:hidden"
                      >
                        <Box className="h-5 w-5" /> View in AR
                      </a>
                    )}
                  </div>
                  <p className="mt-3 text-[15px] text-muted">
                    {place.category} · {place.duration}{activity.isBonus && ' · Bonus stop, if you have time'}
                  </p>
                  {directions && (
                    <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 print:hidden">
                      <DirectionsLink url={directions.url} to={directions.spot || place.name} className="px-5">Directions</DirectionsLink>
                      {directions.spot && <span className="text-[15px] text-muted">Takes you to {directions.spot}</span>}
                    </div>
                  )}
                </>
              )}
            </div>
          </article>
        );
      })}
      </div>
    </div>
  );
}
