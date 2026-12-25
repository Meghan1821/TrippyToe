import React, { useState } from 'react';
import {
  DndContext, KeyboardSensor, PointerSensor, closestCenter, useSensor, useSensors,
} from '@dnd-kit/core';
import {
  SortableContext, arrayMove, sortableKeyboardCoordinates, useSortable, verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical, MapPin, Pencil, Plus, Trash2 } from 'lucide-react';
import { addStop, freeTime, moveStop, removeStop, updateStop } from '../utils/planEdits';
import { toClock } from '../utils/clock';
import { formatDay } from '../utils/dates';
import StopForm from './StopForm';

/**
 * Every day in one list, so a stop can be dragged anywhere in the trip. Day headings are part
 * of the sortable list but can't be picked up: a stop belongs to the heading above it.
 */
export default function PlanEditor({ plan, days, destination, onEdit }) {
  const [form, setForm] = useState(null); // { day, index }, with no index for a new stop
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );

  // Ids follow a stop when it moves, so it isn't redrawn from scratch
  const seen = {};
  const rows = days.flatMap((day, d) => [
    { id: `day-${d}`, isDay: true, day: d },
    ...day.activities.map((activity, index) => {
      const name = `${activity.kind}:${activity.placeId || activity.title}`;
      seen[name] = (seen[name] || 0) + 1;
      return { id: `${name}:${seen[name]}`, day: d, index, activity };
    }),
  ]);
  const ids = rows.map(r => r.id);

  /** Where a stop ends up when dropped on another row */
  const landing = (activeId, overId) => {
    const from = ids.indexOf(activeId);
    const to = Math.max(ids.indexOf(overId), 1); // nothing goes above the first day's heading
    const order = arrayMove(rows, from, to);
    const heading = order.slice(0, to).findLastIndex(r => r.isDay);
    return { from, to, day: order[heading].day, index: to - heading - 1 };
  };

  const handleDragEnd = ({ active, over }) => {
    if (!over) return;
    const { from, to, day, index } = landing(active.id, over.id);
    if (from === to) return;
    const next = moveStop(plan, rows[from], { day, index });
    onEdit(next, `${rows[from].activity.title} moved to day ${day + 1}, ${toClock(next[day][index].time)}`);
  };

  const nameOf = (id) => rows.find(r => r.id === id)?.activity?.title;
  const spot = (active, over) => {
    const { day, index } = landing(active.id, over.id);
    return `day ${day + 1}, position ${index + 1}`;
  };
  const announcements = {
    onDragStart: ({ active }) => `Picked up ${nameOf(active.id)}.`,
    onDragOver: ({ active, over }) => (over ? `${nameOf(active.id)} is over ${spot(active, over)}.` : undefined),
    onDragEnd: ({ active, over }) => (over ? `${nameOf(active.id)} dropped at ${spot(active, over)}.` : undefined),
    onDragCancel: ({ active }) => `${nameOf(active.id)} was put back.`,
  };

  const isNew = form && form.index === undefined;
  const editing = form && (isNew
    ? { kind: 'custom', time: freeTime(plan[form.day]), body: '', note: '', where: null }
    : plan[form.day][form.index]);

  const save = (day, stop) => {
    if (isNew) return onEdit(addStop(plan, day, stop), `${stop.body} added to day ${day + 1}`);
    return onEdit(updateStop(plan, form, day, stop), 'Stop changed');
  };

  return (
    <>
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
        accessibility={{
          announcements,
          screenReaderInstructions: {
            draggable: 'Press space to pick up this stop, the arrow keys to move it, space again to drop it, or escape to cancel.',
          },
        }}
      >
        <SortableContext items={ids} strategy={verticalListSortingStrategy}>
          <ul>
            {rows.map(row => (row.isDay
              ? <DayRow key={row.id} id={row.id} day={days[row.day]} onAdd={() => setForm({ day: row.day })} />
              : (
                <StopRow
                  key={row.id}
                  id={row.id}
                  activity={row.activity}
                  onChange={() => setForm({ day: row.day, index: row.index })}
                  onRemove={() => onEdit(removeStop(plan, row), `${row.activity.title} removed`)}
                />
              )))}
          </ul>
        </SortableContext>
      </DndContext>

      {form && (
        <StopForm
          stop={editing}
          title={isNew ? '' : days[form.day].activities[form.index].title}
          day={form.day}
          days={days}
          isNew={isNew}
          destination={destination}
          onSave={save}
          onClose={() => setForm(null)}
        />
      )}
    </>
  );
}

function DayRow({ id, day, onAdd }) {
  const { setNodeRef, transform, transition } = useSortable({ id, disabled: { draggable: true } });
  return (
    <li
      ref={setNodeRef}
      style={{ transform: CSS.Translate.toString(transform), transition }}
      className="flex flex-wrap items-center justify-between gap-x-4 border-b border-line-strong pb-2 pt-7"
    >
      <h3 className="text-xl font-bold">
        Day {day.dayNumber}
        {day.date && <span className="ml-2.5 text-base font-normal text-muted">{formatDay(day.date)}</span>}
      </h3>
      <button onClick={onAdd} aria-label={`Add a stop to day ${day.dayNumber}`} className="-mr-2 inline-flex min-h-[44px] items-center gap-1.5 px-2 font-bold text-ember hover:text-ember-dark print:hidden">
        <Plus className="h-5 w-5" /> Add a stop
      </button>
      {day.activities.length === 0 && <p className="w-full py-2 text-muted">Nothing planned. Drag a stop here or add one.</p>}
    </li>
  );
}

function StopRow({ id, activity, onChange, onRemove }) {
  const {
    attributes, listeners, setNodeRef, setActivatorNodeRef, transform, transition, isDragging,
  } = useSortable({ id });
  const { title, time, note, kind, where } = activity;
  const isVisit = kind === 'place' || kind === 'custom';

  return (
    <li
      ref={setNodeRef}
      style={{ transform: CSS.Translate.toString(transform), transition }}
      className={`relative flex items-center gap-1 border-b border-line bg-white ${isDragging ? 'z-10 rounded-xl shadow-ticket' : ''}`}
    >
      <button
        ref={setActivatorNodeRef}
        {...attributes}
        {...listeners}
        aria-label={`Move ${title}`}
        className="btn-icon -ml-2.5 cursor-grab touch-none text-muted hover:text-ember active:cursor-grabbing print:hidden"
      >
        <GripVertical className="h-6 w-6" />
      </button>
      <button onClick={onChange} aria-label={`Change ${title}, ${time}`} className="group flex min-h-[64px] min-w-0 flex-1 items-center gap-3 py-2.5 text-left">
        <span className="grid min-w-0 flex-1 gap-x-4 sm:grid-cols-[76px_minmax(0,1fr)]">
          <span className="whitespace-nowrap text-[15px] font-bold leading-6 text-ember-dark">{time}</span>
          <span className="min-w-0">
            <span className={`block break-words leading-6 group-hover:text-ember ${isVisit ? 'text-lg font-bold' : ''}`}>{title}</span>
            {where && (
              <span className="flex items-center gap-1 text-[15px] text-muted">
                <MapPin className="h-4 w-4 flex-none" aria-hidden="true" /><span className="min-w-0 truncate">{where.name}</span>
              </span>
            )}
            {note && <span className="line-clamp-2 break-words text-[15px] text-muted">{note}</span>}
          </span>
        </span>
        <Pencil className="h-[18px] w-[18px] flex-none text-muted group-hover:text-ember print:hidden" aria-hidden="true" />
      </button>
      <button onClick={onRemove} aria-label={`Remove ${title}, ${time}`} className="btn-icon -mr-2.5 text-muted hover:bg-blush hover:text-ember print:hidden">
        <Trash2 className="h-5 w-5" />
      </button>
    </li>
  );
}
