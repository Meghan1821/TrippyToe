import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight, Baby, BatteryLow, Check, Glasses, Headphones, Pause, Play, SkipBack, SkipForward, TriangleAlert, Undo2, User, WandSparkles,
} from 'lucide-react';
import { useRehearsal } from '../hooks/useRehearsal';
import { toClock } from '../utils/clock';
import { minutesOf } from '../utils/chatTrip';
import { sizedImage } from '../utils/image';
import { prefersCalm } from '../utils/screenTransition';

const PEOPLE = [
  { id: 'adult', label: 'Adult', Icon: User },
  { id: 'teenager', label: 'Teenager', Icon: Headphones },
  { id: 'child', label: 'Young child', Icon: Baby },
  { id: 'grandparent', label: 'Grandparent', Icon: Glasses },
  { id: 'tires_easily', label: 'Tires easily', Icon: BatteryLow },
];
const person = (id) => PEOPLE.find(p => p.id === id);
const feeling = (energy) => (energy < 25 ? 'worn out' : energy < 50 ? 'tired' : energy < 80 ? 'fine' : 'fresh');
const verdict = (score) => (score >= 90 ? 'This plan holds up well' : score >= 70 ? 'Mostly fine, with a few weak spots' : 'This plan would fall apart');

const SECONDS = { quiet: 2.2, eventful: 4.5 }; // how long each stop stays on screen

/** One stop of the rehearsal at a time, like a film of the trip */
function Player({ result, destination, at, setAt }) {
  const { moments, problems, voices } = result;
  const [isPlaying, setIsPlaying] = useState(() => !prefersCalm());
  const moment = moments[at];
  const here = problems.filter(p => p.stop_id === moment.stop_id);
  const voice = voices.find(v => v.stop_id === moment.stop_id);
  const place = destination.places.find(p => p.name === moment.title);
  const isLast = at === moments.length - 1;

  useEffect(() => {
    if (!isPlaying) return undefined;
    if (isLast) { setIsPlaying(false); return undefined; }
    const timer = setTimeout(() => setAt(at + 1), 1000 * (voice || here.length ? SECONDS.eventful : SECONDS.quiet));
    return () => clearTimeout(timer);
  }, [isPlaying, at, isLast]);

  const show = (i) => { setIsPlaying(false); setAt(Math.max(0, Math.min(moments.length - 1, i))); };
  const press = () => {
    if (!isPlaying && isLast) setAt(0);
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="overflow-hidden rounded-[22px] bg-sea-dark text-white">
      <div className="relative flex min-h-[460px] flex-col justify-between gap-6 p-5 sm:p-8">
        <img key={place?.id} src={sizedImage(place?.image || destination.image, 1000)} alt="" className="absolute inset-0 h-full w-full animate-fade-in object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-sea-dark via-sea-dark/70 to-sea-dark/50" />

        <div key={`where-${at}`} className="relative animate-fade-in">
          <p className="font-bold text-apricot">Day {moment.day}{moment.weather && ` · ${moment.weather}`}</p>
          <p className="font-display text-[56px] leading-none sm:text-[72px]">{toClock(minutesOf(moment.time))}</p>
          <p className="mt-1 break-words text-xl font-bold">{moment.title}</p>
          {moment.walked_km > 0 && <p className="text-sea-pale">About {moment.walked_km} km walked so far today</p>}
        </div>

        <div className="relative">
          {voice && (
            <p key={`voice-${at}`} className="mb-4 w-fit max-w-[46ch] animate-slide-up rounded-2xl rounded-bl-sm bg-blush px-4 py-3 text-lg font-semibold leading-snug text-ink">
              <span className="block text-[15px] font-bold text-ember-dark">{person(voice.who).label}</span>“{voice.says}”
            </p>
          )}
          {here.map(p => (
            <p key={p.text} className="mb-2 flex animate-slide-up items-start gap-2 font-semibold">
              <TriangleAlert className="mt-0.5 h-5 w-5 flex-none text-apricot" aria-hidden="true" /> {p.text}
            </p>
          ))}
          <ul className="mt-4 grid gap-x-6 gap-y-3 sm:grid-cols-2" aria-label="How everyone is doing">
            {Object.entries(moment.energy).map(([who, energy]) => {
              const { label, Icon } = person(who);
              return (
                <li key={who} className="flex items-center gap-3">
                  <Icon className="h-6 w-6 flex-none" aria-hidden="true" />
                  <span className="min-w-0 flex-1">
                    <span className="flex justify-between gap-3 text-[15px] font-semibold"><span>{label}</span><span>{feeling(energy)}</span></span>
                    <span className="mt-1 block h-2.5 overflow-hidden rounded-full bg-white/25">
                      <span
                        className={`block h-full rounded-full transition-[width] duration-700 ${energy < 25 ? 'bg-[#ff7a4d]' : energy < 50 ? 'bg-apricot' : 'bg-white'}`}
                        style={{ width: `${Math.max(energy, 3)}%` }}
                      />
                    </span>
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <div className="flex items-center gap-1 px-3 py-2 sm:px-6">
        <button onClick={() => show(at - 1)} disabled={at === 0} aria-label="Previous stop" className="btn-icon hover:bg-white/15 focus-visible:outline-white disabled:opacity-40"><SkipBack className="h-5 w-5" /></button>
        <button onClick={press} aria-label={isPlaying ? 'Pause' : 'Play'} className="btn-icon bg-white text-sea hover:text-ember focus-visible:outline-white">
          {isPlaying ? <Pause className="h-5 w-5 fill-current" /> : <Play className="h-5 w-5 fill-current" />}
        </button>
        <button onClick={() => show(at + 1)} disabled={isLast} aria-label="Next stop" className="btn-icon hover:bg-white/15 focus-visible:outline-white disabled:opacity-40"><SkipForward className="h-5 w-5" /></button>
        <input
          type="range"
          min={0}
          max={moments.length - 1}
          value={at}
          onChange={(e) => show(Number(e.target.value))}
          aria-label="Stop of the trip"
          aria-valuetext={`Day ${moment.day}, ${moment.title}`}
          className="ml-2 h-11 min-w-0 flex-1 accent-[#f7b48f]"
        />
      </div>
    </div>
  );
}

/** Play the open trip for the people who are going, see where it breaks, and fix it with one press */
export default function TripRehearsal({ open, onApply }) {
  const { company, setCompany, status, result, message, run, fix, undoFix, isOutdated } = useRehearsal(open, onApply);
  const [at, setAt] = useState(0);
  const isBusy = status !== 'idle';
  const stage = useRef(null);
  const hasStops = open.plan.some(stops => stops.length > 0);

  useEffect(() => {
    setAt(0);
    if (result) stage.current.scrollIntoView({ block: 'start', behavior: prefersCalm() ? 'auto' : 'smooth' });
  }, [result]);

  const toggle = (id) => {
    const next = PEOPLE.map(p => p.id).filter(p => (p === id ? !company.includes(p) : company.includes(p)));
    if (next.length) setCompany(next);
  };
  const goTo = (stopId) => {
    setAt(result.moments.findIndex(m => m.stop_id === stopId));
    stage.current.scrollIntoView({ block: 'start', behavior: prefersCalm() ? 'auto' : 'smooth' });
  };

  return (
    <section aria-labelledby="rehearsal-title" className="my-6 rounded-[22px] bg-blush p-5 sm:p-8 print:hidden">
      <h3 id="rehearsal-title" className="font-display text-[34px] leading-tight sm:text-[40px]">Live it before you go</h3>
      <p className="mt-2 max-w-[58ch] leading-relaxed">
        Play your trip hour by hour for the people who are coming. See who gets tired, where the rain catches you, and fix it while it’s still only a plan.
      </p>

      <fieldset className="mt-5" disabled={isBusy}>
        <legend className="font-bold">Who’s coming?</legend>
        <div className="mt-2.5 flex flex-wrap gap-2.5">
          {PEOPLE.map(({ id, label, Icon }) => {
            const isComing = company.includes(id);
            return (
              <button key={id} type="button" onClick={() => toggle(id)} aria-pressed={isComing} className={`inline-flex min-h-[48px] items-center gap-2 rounded-full border px-4 font-bold transition-colors ${isComing ? 'border-sea bg-sea text-white' : 'border-sea/40 bg-white hover:border-sea'}`}>
                <Icon className="h-5 w-5" aria-hidden="true" /> {label}
              </button>
            );
          })}
        </div>
      </fieldset>

      {(!result || isOutdated) && (
        <div className="mt-5">
          {isOutdated && !isBusy && <p className="mb-3 font-semibold">Something changed since this rehearsal. Play it again to see the difference.</p>}
          <button onClick={run} disabled={isBusy || !hasStops} className="btn-primary min-h-[56px] text-lg disabled:opacity-60">
            <Play className="h-5 w-5 fill-current" aria-hidden="true" /> {result ? 'Rehearse again' : 'Rehearse this trip'}
          </button>
        </div>
      )}
      <div role="status">
        {status === 'playing' && <p className="mt-4 animate-pulse font-semibold">Walking through your days…</p>}
        {status === 'fixing' && <p className="mt-4 animate-pulse font-semibold">Trying out better plans…</p>}
      </div>
      {message && <p role="alert" className="mt-4 rounded-xl bg-white px-4 py-3 font-semibold">{message}</p>}

      <div ref={stage} className="scroll-mt-16">
        {result && (
          <div className={`pt-7 ${isOutdated ? 'opacity-60' : ''}`}>
            <div className="mb-5 flex flex-wrap items-end gap-x-5 gap-y-1">
              <p className="font-display text-[64px] leading-none">
                {result.before !== undefined && <><span className="text-muted line-through decoration-2">{result.before}</span><ArrowRight className="mx-2 inline h-9 w-9 text-ember" aria-label="to" /></>}
                {result.score}<span className="text-[28px] text-muted"> / 100</span>
              </p>
              <p className="pb-1.5 text-lg font-bold">{verdict(result.score)}</p>
            </div>

            {result.steps && (
              <div className="mb-5 rounded-2xl bg-white p-5">
                <h4 className="font-bold">What changed in your plan</h4>
                <ul className="mt-1.5">
                  {result.steps.map(step => (
                    <li key={step} className="flex gap-2 py-1 leading-snug"><Check className="mt-0.5 h-5 w-5 flex-none text-ember" aria-hidden="true" /> {step}</li>
                  ))}
                </ul>
                <p className="mt-2 text-[15px] text-muted">Check the opening times of anything that moved.</p>
                {!isOutdated && <button onClick={undoFix} disabled={isBusy} className="btn-secondary mt-3"><Undo2 className="h-5 w-5" aria-hidden="true" /> Undo</button>}
              </div>
            )}

            <Player key={result.key} result={result} destination={open.destination} at={Math.min(at, result.moments.length - 1)} setAt={setAt} />
            {!result.knows_weather && <p className="mt-3 text-[15px]">No forecast for these days yet, so this rehearsal had no weather in it. {open.trip.start ? '' : 'Pick dates at the top of the page to add it.'}</p>}

            {result.problems.length > 0 ? (
              <>
                <h4 className="mt-7 text-xl font-bold">{result.steps ? 'What’s left' : 'What went wrong'}</h4>
                <ul className="mt-1">
                  {result.problems.map((p, i) => (
                    <li key={i} className="border-b border-sea/15">
                      <button onClick={() => goTo(p.stop_id)} className="flex min-h-[48px] w-full items-start gap-3 py-3 text-left leading-snug hover:text-ember-dark">
                        <b className="w-12 flex-none">Day {p.day}</b><span>{p.text}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <p className="mt-6 flex items-center gap-2 text-lg font-bold"><Check className="h-6 w-6 text-ember" aria-hidden="true" /> Nothing went wrong.</p>
            )}

            {result.problems.length > 0 && !result.steps && !isOutdated && (
              <button onClick={fix} disabled={isBusy} className="btn-primary mt-5 min-h-[56px] text-lg disabled:opacity-60">
                <WandSparkles className="h-5 w-5" aria-hidden="true" /> Fix it for me
              </button>
            )}
          </div>
        )}
      </div>
      <p className="mt-5 max-w-[75ch] text-[15px] leading-relaxed text-[#5a4a44]">
        A rehearsal is an estimate, not health advice. AI judges how tiring each stop is and writes what people say. Your stops and who’s coming go to Google’s Gemini, which may use them to improve its products. For ages 18 and over.
      </p>
    </section>
  );
}
