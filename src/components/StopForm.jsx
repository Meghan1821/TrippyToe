import React, { useState } from 'react';
import Modal from './Modal';
import PlaceFinder from './PlaceFinder';
import { usePlaceSearch } from '../hooks/usePlaceSearch';
import { MAX_NOTE, MAX_TITLE } from '../utils/planEdits';
import { formatDay } from '../utils/dates';

const toField = (minutes) => new Date(minutes * 60000).toISOString().slice(11, 16);
const fromField = (value) => {
  const [h, m] = value.split(':').map(Number);
  return h * 60 + m;
};

/** Add a stop (stop.body and searchFor may suggest its name and place), or change the time, day and note of one. Only your own stops have a name and place to set. */
export default function StopForm({ stop, title, day, days, isNew, searchFor, destination, onSave, onClose }) {
  const [name, setName] = useState(isNew ? stop.body : title);
  const [chosenDay, setChosenDay] = useState(day);
  const [time, setTime] = useState(toField(stop.time));
  const [note, setNote] = useState(stop.note);
  const [where, setWhere] = useState(stop.where);
  const search = usePlaceSearch(destination, searchFor);
  const isOwn = stop.kind === 'custom';

  return (
    <Modal title={isNew ? 'Add a stop' : 'Change this stop'} subtitle={isOwn ? undefined : title} onClose={onClose}>
      {(close) => (
        <form
          className="grid gap-5"
          onSubmit={(e) => {
            e.preventDefault();
            const body = isOwn ? name.trim() : stop.body;
            if (isOwn && !body) { setName(''); return; }
            // They typed a place but never looked it up, so show what there is to pick first
            if (isOwn && !where && search.text.trim() && ['idle', 'searching'].includes(search.status)) {
              search.find();
              return;
            }
            if (onSave(chosenDay, { ...stop, body, where, time: fromField(time), note: note.trim() })) close();
          }}
        >
          {isOwn && (
            <label className="block">
              <span className="field-label">What are you doing?</span>
              <input
                className="field"
                value={name}
                onChange={(e) => setName(e.target.value)}
                maxLength={MAX_TITLE}
                placeholder="Dinner with Priya"
                autoFocus={isNew && !stop.body}
                required
              />
            </label>
          )}
          {isOwn && <PlaceFinder search={search} where={where} onPick={setWhere} />}
          <div className="grid grid-cols-2 gap-5">
            <label className="block min-w-0">
              <span className="field-label">Day</span>
              <select className="field" value={chosenDay} onChange={(e) => setChosenDay(Number(e.target.value))}>
                {days.map((d, i) => (
                  <option key={d.dayNumber} value={i}>Day {d.dayNumber}{d.date ? `, ${formatDay(d.date)}` : ''}</option>
                ))}
              </select>
            </label>
            <label className="block min-w-0">
              <span className="field-label">Time</span>
              <input type="time" className="field" value={time} onChange={(e) => setTime(e.target.value)} required />
            </label>
          </div>
          <label className="block">
            <span className="field-label">Note (optional)</span>
            <textarea
              className="field mt-1.5 resize-y py-2.5 leading-relaxed"
              rows={3}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              maxLength={MAX_NOTE}
            />
            <span className="mt-1.5 block text-[15px] text-muted">Anyone you share this trip with can read it.</span>
          </label>
          <button className="btn-primary justify-center">{isNew ? 'Add stop' : 'Save changes'}</button>
        </form>
      )}
    </Modal>
  );
}
