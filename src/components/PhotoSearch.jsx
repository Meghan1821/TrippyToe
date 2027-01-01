import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Camera, Check, Plus } from 'lucide-react';
import { postJSON } from '../utils/api';
import { isOnTrip, stopFor, tripNameFor } from '../utils/landmarkTrip';
import { shrinkPhoto } from '../utils/photo';

function Landmark({ landmark, trip, onAdd, onPlan }) {
  const { certain, name, city, country, about, clues, place_id: placeId } = landmark;
  const isHere = trip && isOnTrip(landmark, trip.destination);
  const isAdded = trip && (trip.placeIds.includes(placeId)
    || trip.plan.flat().some(stop => stop.kind === 'custom' && stop.body === name));
  const area = [city, country].filter(part => part && part !== name).join(', ');

  return (
    <>
      <p className="font-bold text-ember-dark">{certain ? 'This is' : 'This could be'}</p>
      <h3 className="break-words font-display text-[32px] leading-tight sm:text-[38px]">{name}</h3>
      <p className="text-muted">{area}</p>
      {about && <p className="mt-3 max-w-[60ch] break-words text-lg leading-relaxed">{about}</p>}
      {clues && <p className="mt-3 max-w-[60ch] break-words leading-relaxed text-muted"><b>What gave it away:</b> {clues}</p>}
      {trip && !isHere && !isAdded && <p className="mt-3 font-semibold">It isn’t part of your {trip.destination.name} trip.</p>}
      <div className="mt-5 flex flex-wrap items-center gap-3">
        {isAdded && <p className="inline-flex min-h-[48px] items-center gap-2 font-bold"><Check className="h-5 w-5" aria-hidden="true" /> In your plan</p>}
        {!isHere && !isAdded && (
          <button onClick={() => onPlan(landmark)} className="btn-primary">
            Plan a trip to {tripNameFor(landmark)} <ArrowRight className="h-5 w-5 flex-none" aria-hidden="true" />
          </button>
        )}
        {trip && !isAdded && (
          <button onClick={onAdd} className={isHere ? 'btn-primary' : 'btn-secondary'}>
            <Plus className="h-5 w-5" aria-hidden="true" /> {isHere ? 'Add to this trip' : 'Add it here anyway'}
          </button>
        )}
      </div>
    </>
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
  const [form, setForm] = useState(null); // { StopForm, stop } while adding a place the destination doesn't list
  const isHere = useRef(true); // an answer that arrives after leaving the page is ignored
  useEffect(() => {
    isHere.current = true;
    return () => { isHere.current = false; };
  }, []);

  const identify = async (file) => {
    setError(null);
    setLandmark(null);
    setPhoto(null);
    setIsWaiting(true);
    try {
      const small = await shrinkPhoto(file);
      if (!isHere.current) return;
      setPhoto(small);
      const answer = await postJSON('/api/landmark', { image: small.split(',')[1] });
      if (isHere.current) setLandmark(answer);
    } catch (e) {
      if (isHere.current) setError(e.message);
    }
    if (isHere.current) setIsWaiting(false);
  };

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
      <div className="rounded-[22px] border border-line p-6 sm:p-10">
        <h2 id="photo-title" className="title-section">What’s this place?</h2>
        <p className="mt-2 max-w-[60ch] leading-relaxed text-muted">
          Seen a landmark you’d like to visit? Add a photo or screenshot of it and find out what it is.
        </p>
        <p className="mt-3 max-w-[75ch] text-[15px] leading-relaxed text-muted">
          Your photo goes to Google’s Gemini, which may use it to improve its products and may have people look at it. Choose one without faces or anything private. TrippyToe removes its location data first and doesn’t keep it. For ages 18 and over.
        </p>

        <label className={`btn-primary mt-5 w-fit cursor-pointer focus-within:ring-4 focus-within:ring-apricot ${isWaiting ? 'opacity-60' : ''}`}>
          <Camera className="h-5 w-5" aria-hidden="true" /> {photo ? 'Try another photo' : 'Choose a photo'}
          <input
            type="file"
            accept="image/*"
            disabled={isWaiting}
            className="sr-only"
            onChange={(e) => {
              const [file] = e.target.files;
              e.target.value = ''; // so the same photo can be chosen again
              if (file) identify(file);
            }}
          />
        </label>

        <div className={photo ? 'mt-7 grid items-start gap-6 border-t border-line pt-7 md:grid-cols-[minmax(0,320px)_minmax(0,1fr)] md:gap-9' : ''}>
          {photo && <img src={photo} alt="The one you chose" className="max-h-[320px] w-full rounded-2xl bg-sea-pale object-contain" />}
          {/* Always there, so screen readers announce the answer */}
          <div aria-live="polite" className="min-w-0">
            {isWaiting && <p className="animate-pulse text-muted">Looking at your photo…</p>}
            {landmark?.found && <Landmark landmark={landmark} trip={trip} onAdd={add} onPlan={onPlan} />}
            {landmark && !landmark.found && (
              <>
                <h3 className="text-xl font-bold">Not sure where this is</h3>
                <p className="mt-2 max-w-[60ch] leading-relaxed text-muted">Nothing in the photo points to one place. A wider shot with the whole building or view in it may work better.</p>
              </>
            )}
          </div>
        </div>
        {error && <p role="alert" className="mt-6 rounded-xl bg-blush px-4 py-3 font-semibold">{error}</p>}
        {landmark?.found && <p className="mt-6 text-[15px] text-muted">AI can mistake one place for another, so check before you book anything.</p>}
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
