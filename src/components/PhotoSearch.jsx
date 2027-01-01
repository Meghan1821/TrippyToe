import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Camera, Check, MapPin, Plus } from 'lucide-react';
import { postJSON } from '../utils/api';
import { isOnTrip, stopFor, tripNameFor } from '../utils/landmarkTrip';
import { sizedImage } from '../utils/image';
import { shrinkPhoto } from '../utils/photo';
import { prefersCalm } from '../utils/screenTransition';

// For people without a photo at hand. Pressing one sends it like any other
const SAMPLES = [
  { file: 'hagia-sophia', alt: 'A domed building with four towers', place: 'left-0 top-[16%] -rotate-[8deg]' },
  { file: 'easter-island', alt: 'A row of stone statues', place: 'left-[29%] top-0 rotate-[3deg]' },
  { file: 'kinkakuji', alt: 'A golden pavilion by a pond', place: 'right-0 top-[24%] rotate-[9deg]' },
];

const PRINT = 'block bg-white p-2 pb-7 shadow-ticket sm:p-2.5 sm:pb-9';

function Landmark({ landmark, trip, onAdd, onPlan }) {
  const { certain, name, city, country, about, clues, place_id: placeId } = landmark;
  const isHere = trip && isOnTrip(landmark, trip.destination);
  const isAdded = trip && (trip.placeIds.includes(placeId)
    || trip.plan.flat().some(stop => stop.kind === 'custom' && stop.body === name));
  const area = [city, country].filter(part => part && part !== name).join(', ');

  return (
    <div className="ticket ticket-opens animate-slide-up">
      <div className="min-w-0 flex-1 p-6 sm:p-8">
        <p className="font-bold text-ember-dark">{certain ? 'This is' : 'This could be'}</p>
        <h3 className="mt-1 break-words font-display text-[38px] leading-[1.05] sm:text-[52px]">{name}</h3>
        <p className="mt-2 flex items-center gap-1.5 font-semibold text-muted"><MapPin className="h-5 w-5 flex-none text-ember" aria-hidden="true" /> {area}</p>
        {about && <p className="mt-4 max-w-[60ch] break-words text-lg leading-relaxed">{about}</p>}
        {clues && <p className="mt-4 max-w-[60ch] break-words border-t border-line pt-4 leading-relaxed text-muted"><b className="text-ink">What gave it away:</b> {clues}</p>}
      </div>
      <div className="ticket-stub flex flex-col justify-end gap-3">
        {isAdded && <p className="flex min-h-[48px] items-center gap-2 text-lg font-bold"><Check className="h-6 w-6 text-ember" aria-hidden="true" /> In your plan</p>}
        {trip && !isHere && !isAdded && <p className="font-semibold">It isn’t part of your {trip.destination.name} trip.</p>}
        {!isHere && !isAdded && (
          <button onClick={() => onPlan(landmark)} className="btn-primary w-full justify-center py-2.5">
            <span>Plan a trip to {tripNameFor(landmark)}</span> <ArrowRight className="h-5 w-5 flex-none" aria-hidden="true" />
          </button>
        )}
        {trip && !isAdded && (
          <button onClick={onAdd} className={`w-full justify-center ${isHere ? 'btn-primary' : 'btn-secondary'}`}>
            <Plus className="h-5 w-5" aria-hidden="true" /> {isHere ? 'Add to this trip' : 'Add it here anyway'}
          </button>
        )}
        <p className="text-[15px] leading-snug text-[#5a4a44]">AI can mistake one place for another, so check before you book.</p>
      </div>
    </div>
  );
}

/**
 * Says which landmark a photo shows. On a trip page, `trip` is the open trip and how to add to it:
 * { destination, days, plan, placeIds, onAddPlace, onAddStop }
 */
export default function PhotoSearch({ trip = null, onPlan }) {
  const [photo, setPhoto] = useState(null);
  const [landmark, setLandmark] = useState(null);
  const [isWaiting, setIsWaiting] = useState(false);
  const [error, setError] = useState(null);
  const [isOver, setIsOver] = useState(false); // a file is being dragged over the section
  const [form, setForm] = useState(null); // { StopForm, stop } while adding a place the destination doesn't list
  const isHere = useRef(true); // an answer that arrives after leaving the page is ignored
  useEffect(() => {
    isHere.current = true;
    return () => { isHere.current = false; };
  }, []);

  // On a phone the photo, and then the answer, would land below the screen
  const news = useRef(null);
  useEffect(() => {
    if (photo) news.current.scrollIntoView({ block: 'nearest', behavior: prefersCalm() ? 'auto' : 'smooth' });
  }, [photo, landmark]);

  /** `getFile` returns the photo, or a promise of it */
  const identify = async (getFile) => {
    if (isWaiting) return;
    setError(null);
    setLandmark(null);
    setPhoto(null);
    setIsWaiting(true);
    try {
      const small = await shrinkPhoto(await getFile());
      if (!isHere.current) return;
      setPhoto(small);
      const answer = await postJSON('/api/landmark', { image: small.split(',')[1] });
      if (isHere.current) setLandmark(answer);
    } catch (e) {
      if (isHere.current) setError(e.message);
    }
    if (isHere.current) setIsWaiting(false);
  };

  const trySample = (file) => identify(async () => {
    const response = await fetch(`/photos/${file}.jpg`).catch(() => null);
    if (!response?.ok) throw new Error('Couldn’t load that photo. Check your connection and try again.');
    return response.blob();
  });

  const add = async () => {
    setError(null);
    if (trip.destination.places.some(p => p.id === landmark.place_id)) {
      trip.onAddPlace(landmark.place_id);
      return;
    }
    try {
      const { default: StopForm } = await import('./StopForm');
      if (isHere.current) setForm({ StopForm, stop: stopFor(landmark, trip.plan[0]) });
    } catch {
      if (isHere.current) setError('Couldn’t open the form. Check your connection and try again.');
    }
  };

  return (
    <section id="photo" className={`container scroll-mt-20 print:hidden ${trip ? 'pb-12' : 'pt-16 sm:pt-24'}`} aria-labelledby="photo-title">
      <div
        onDragOver={(e) => { e.preventDefault(); setIsOver(true); }}
        onDragLeave={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setIsOver(false); }}
        onDrop={(e) => {
          e.preventDefault();
          setIsOver(false);
          const [file] = e.dataTransfer.files;
          if (file) identify(() => file);
        }}
        className={`overflow-hidden rounded-[22px] bg-sea-pale/60 p-6 sm:p-10 lg:p-14 ${isOver ? 'ring-4 ring-ember' : ''}`}
      >
        <div className="grid items-center gap-x-14 gap-y-9 lg:grid-cols-2">
          <div>
            <h2 id="photo-title" className="title-section">What’s this place?</h2>
            <p className="mt-3 max-w-[46ch] text-lg leading-relaxed">
              Seen a landmark you’d like to visit? Add a photo or screenshot of it, find out what it is, and put it in your trip.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
              <label className={`btn-primary min-h-[56px] cursor-pointer text-lg focus-within:ring-4 focus-within:ring-apricot ${isWaiting ? 'opacity-60' : ''}`}>
                <Camera className="h-6 w-6" aria-hidden="true" /> {photo ? 'Try another photo' : 'Choose a photo'}
                <input
                  type="file"
                  accept="image/*"
                  disabled={isWaiting}
                  className="sr-only"
                  onChange={(e) => {
                    const [file] = e.target.files;
                    e.target.value = ''; // so the same photo can be chosen again
                    if (file) identify(() => file);
                  }}
                />
              </label>
              <span className="hidden text-muted [@media(pointer:fine)]:inline">or drop one here</span>
            </div>
            <p className="mt-6 max-w-[62ch] text-[15px] leading-relaxed text-muted">
              Your photo goes to Google’s Gemini, which may use it to improve its products and may have people look at it. Choose one without faces or anything private. TrippyToe removes its location data first and doesn’t keep it. For ages 18 and over.
            </p>
          </div>

          {photo ? (
            <div className={`${PRINT} relative mx-auto w-fit max-w-full -rotate-2 animate-card-in`}>
              <span className="relative block overflow-hidden">
                <img src={photo} alt="The one you chose" className="max-h-[360px] max-w-full" />
                {isWaiting && <span className="absolute inset-x-0 h-1 animate-scan bg-apricot shadow-[0_0_24px_8px_rgba(247,180,143,0.7)]" />}
              </span>
            </div>
          ) : (
            <div>
              <div className="relative mx-auto aspect-[3/2] max-w-[500px]">
                {SAMPLES.map(({ file, alt, place }) => (
                  <button
                    key={file}
                    onClick={() => trySample(file)}
                    disabled={isWaiting}
                    aria-label={`Try this photo: ${alt}`}
                    className={`${PRINT} absolute w-[44%] transition-transform duration-300 hover:z-10 hover:rotate-0 hover:scale-110 focus-visible:z-10 focus-visible:rotate-0 ${place}`}
                  >
                    <img src={sizedImage(`/photos/${file}.jpg`, 400)} alt="" loading="lazy" className="aspect-square w-full object-cover" />
                  </button>
                ))}
              </div>
              <p className="mt-6 text-center font-semibold sm:mt-4">No photo handy? Press one of these.</p>
            </div>
          )}
        </div>

        {/* Always there, so screen readers announce the answer */}
        <div ref={news} aria-live="polite" className={photo ? 'mt-9' : ''}>
          {isWaiting && photo && <p className="animate-pulse text-center text-lg font-semibold">Looking at your photo…</p>}
          {landmark?.found && <Landmark landmark={landmark} trip={trip} onAdd={add} onPlan={onPlan} />}
          {landmark && !landmark.found && (
            <div className="animate-slide-up rounded-[22px] bg-white p-6 shadow-ticket sm:p-8">
              <h3 className="font-display text-[32px] leading-tight">Not sure where this is</h3>
              <p className="mt-2 max-w-[60ch] leading-relaxed text-muted">Nothing in the photo points to one place. A wider shot with the whole building or view in it may work better.</p>
            </div>
          )}
        </div>
        {error && <p role="alert" className="mt-6 rounded-xl bg-blush px-4 py-3 font-semibold">{error}</p>}
      </div>

      {form && (
        <form.StopForm
          stop={form.stop}
          title=""
          day={0}
          days={trip.days}
          isNew
          searchFor={landmark.map_name || landmark.name}
          destination={trip.destination}
          onSave={trip.onAddStop}
          onClose={() => setForm(null)}
        />
      )}
    </section>
  );
}
