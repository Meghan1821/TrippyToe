import React, { useEffect, useRef, useState } from 'react';
import { Box, Pencil, RotateCcw, WandSparkles } from 'lucide-react';
import { sizedImage } from '../utils/image';
import { formatDay } from '../utils/dates';
import DayWeather from './DayWeather';
import TripMap from './TripMap';
import TightPlan from './TightPlan';
import TripAssistant from './TripAssistant';
import TripRehearsal from './TripRehearsal';
import DirectionsLink from './DirectionsLink';
import { placeDirections, spotDirections } from '../utils/directions';
import { visitLength } from '../utils/pacing';
import { useTripAssistant } from '../hooks/useTripAssistant';
import { findArModel } from '../data/arModels';

export default function ItineraryDisplay({ trip, itinerary, plan, isEdited, onEdit, onAssistantPlan, onReset, onChangeDays, destination, forecast, arUrlFor, onViewAR, actions }) {
  const [selectedDay, setSelectedDay] = useState(1);
  const [turn, setTurn] = useState(''); // which way the day's plan swings in
  const chooseDay = (day) => {
    if (day !== activeDay) setTurn(day > activeDay ? 'animate-day-next' : 'animate-day-prev');
    setSelectedDay(day);
  };

  // The editor (and its drag and drop library) downloads when someone first asks for it
  const [Editor, setEditor] = useState(null);
  const [editorStatus, setEditorStatus] = useState('closed'); // closed, loading, open or failed
  const top = useRef(null);
  const isEditing = editorStatus === 'open';
  const startEditing = () => {
    setEditorStatus('loading');
    import('./PlanEditor').then(
      (module) => { setEditor(() => module.default); setEditorStatus('open'); },
      () => setEditorStatus('failed'),
    );
  };
  // The plan and the editor differ in length, so start each from its heading
  const wasEditing = useRef(false);
  useEffect(() => {
    if (wasEditing.current !== isEditing) top.current.scrollIntoView();
    wasEditing.current = isEditing;
  }, [isEditing]);

  // If the trip gets shorter (or a new trip loads), never point at a day that no longer exists
  const activeDay = Math.min(selectedDay, itinerary.days.length);
  const currentDay = itinerary.days.find((d) => d.dayNumber === activeDay);

  const assistant = useTripAssistant({
    trip, plan, itinerary, destination, forecast, onApply: onAssistantPlan, onShowDay: chooseDay,
  });
  const [isAssistantOpen, setIsAssistantOpen] = useState(false);

  /** "Day 2 of 3" for a place that takes several days */
  const partOfStay = (place) => {
    if (visitLength(place).days === 1) return '';
    const stay = itinerary.days.filter(d => d.activities.some(a => a.placeId === place.id && !a.isBonus));
    return stay.length > 1 && stay.includes(currentDay) ? ` · Day ${stay.indexOf(currentDay) + 1} of ${stay.length} here` : '';
  };

  const heading = (
    <div ref={top} className="mb-5 flex scroll-mt-20 flex-wrap items-center justify-between gap-x-4 gap-y-3">
      <h2 className="title-section">{isEditing ? 'Edit your plan' : 'Day by day'}</h2>
      {isEditing
        ? isEdited && (
          <button onClick={onReset} className="inline-flex min-h-[48px] items-center gap-2 font-bold hover:text-ember print:hidden">
            <RotateCcw className="h-5 w-5" /> Start over
          </button>
        )
        : actions}
    </div>
  );

  if (isEditing) {
    return (
      <div>
        {heading}
        <p className="max-w-[60ch] leading-relaxed text-muted print:hidden">
          Drag a stop by its handle to move it, even to another day. Tap a stop to change its time or add a note.
        </p>
        <Editor plan={plan} days={itinerary.days} destination={destination} onEdit={onEdit} />
        <div className="sticky bottom-0 z-10 -mx-5 flex items-center justify-between gap-4 border-t border-line bg-white px-5 py-3 print:hidden">
          <span className="text-[15px] text-muted">Changes are kept as you go.</span>
          <button onClick={() => setEditorStatus('closed')} className="btn-primary">Done</button>
        </div>
      </div>
    );
  }

  return (
    <div>
      {heading}

      <TightPlan itinerary={itinerary} isEdited={isEdited} destination={destination} onChangeDays={onChangeDays} />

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

      {/* Outside the day below, which starts afresh when another day is chosen */}
      <div className="mt-5 flex flex-wrap items-center gap-2.5 print:hidden">
        <button onClick={() => setIsAssistantOpen(open => !open)} aria-expanded={isAssistantOpen} className="btn-primary">
          <WandSparkles className="h-[18px] w-[18px]" /> Ask AI to change it
        </button>
        <button onClick={startEditing} disabled={editorStatus === 'loading'} className="btn-secondary">
          <Pencil className="h-[18px] w-[18px]" /> Edit it yourself
        </button>
        {editorStatus === 'failed' && <p role="alert" className="text-muted">The editor couldn’t load. Check your connection and try again.</p>}
      </div>
      {isAssistantOpen && (
        <TripAssistant
          assistant={assistant}
          dayCount={itinerary.days.length}
          hasDates={Boolean(trip.start)}
          onClose={() => setIsAssistantOpen(false)}
        />
      )}

      <TripRehearsal open={{ trip, plan, itineraryDays: itinerary.days, destination, forecast }} onApply={onAssistantPlan} />

      <div key={activeDay} className={turn}>
      <div className="hidden pt-4 text-xl font-bold print:block">Day {activeDay}</div>
      <div className="mt-3">
        {currentDay.date && (
          <DayWeather day={currentDay} forecast={forecast} bestTime={destination.bestTime} />
        )}
      </div>

      {/* Timeline */}
      {currentDay.activities.length === 0 && <p className="py-8 text-muted">Nothing planned for this day yet.</p>}
      {currentDay.activities.map((activity, i) => {
        const place = activity.placeId
          ? destination.places.find(p => p.id === activity.placeId)
          : null;
        const directions = place ? placeDirections(place.id) : activity.where && spotDirections(activity.where);

        return (
          <article key={`${activity.time}-${i}`} className="grid gap-x-5 gap-y-1 border-b border-line py-6 md:grid-cols-[96px_minmax(0,1fr)]">
            <div className="whitespace-nowrap text-[17px] font-bold leading-8 text-ember-dark">{activity.time}</div>
            <div className="min-w-0">
              <h3 className={place || activity.kind === 'custom' ? 'break-words font-display text-[30px] leading-tight' : 'text-xl font-bold leading-8'}>{activity.title}</h3>
              {activity.description && <p className="mt-1.5 max-w-[60ch] leading-relaxed text-muted">{activity.description}</p>}
              {activity.note && (
                <p className="mt-3 max-w-[60ch] whitespace-pre-line break-words rounded-xl bg-blush px-4 py-3 leading-relaxed">
                  <span className="sr-only">Note: </span>{activity.note}
                </p>
              )}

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
                    {place.category} · {place.duration}{partOfStay(place)}{activity.isBonus && ' · Bonus stop, if you have time'}
                  </p>
                </>
              )}
              {directions && (
                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 print:hidden">
                  <DirectionsLink url={directions.url} to={directions.spot || place.name} className="px-5">Directions</DirectionsLink>
                  {directions.spot && <span className="min-w-0 break-words text-[15px] text-muted">Takes you to {directions.spot}</span>}
                </div>
              )}
            </div>
          </article>
        );
      })}
      </div>
    </div>
  );
}
