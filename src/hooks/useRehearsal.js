import { useEffect, useRef, useState } from 'react';
import { postJSON } from '../utils/api';
import { planFromAssistant, tripForRehearsal } from '../utils/assistantTrip';
import { writePlan } from '../utils/planEdits';

// Everything that changes how a rehearsal goes
const keyOf = ({ trip, plan, forecast }, company) =>
  JSON.stringify([writePlan(plan), trip.start, forecast.status, company]);

/**
 * Rehearses the open trip (backend/rehearsal.py), and fixes what went wrong (backend/repair.py).
 * `open` is { trip, plan, itineraryDays, destination, forecast }. `onApply(plan)` puts a plan on the
 * page and returns a function that undoes that, or null if the plan doesn't fit in its link.
 * status is "idle", "playing" (the backend is at work) or "fixing".
 */
export function useRehearsal(open, onApply) {
  const [company, setCompany] = useState(['adult']);
  const [status, setStatus] = useState('idle');
  const [result, setResult] = useState(null); // the answer, with { key }, and after a fix { before, steps, undo }
  const [message, setMessage] = useState(null);

  // What the page shows by the time an answer arrives
  const now = useRef(null);
  now.current = { open, onApply, company };
  const isHere = useRef(true);
  useEffect(() => {
    isHere.current = true;
    return () => { isHere.current = false; };
  }, []);

  /** The same stops get the same ratings each time, so scores can be compared */
  const request = (current, group) => ({ ...tripForRehearsal(current), company: group, ratings: result?.ratings ?? {} });

  const during = async (name, work) => {
    if (status !== 'idle') return;
    setStatus(name);
    setMessage(null);
    try {
      await work();
    } catch (e) {
      if (isHere.current) setMessage(e.message);
    }
    if (isHere.current) setStatus('idle');
  };

  const run = () => during('playing', async () => {
    const { open: current, company: group } = now.current;
    const answer = await postJSON('/api/rehearsal', request(current, group));
    if (isHere.current) setResult({ ...answer, key: keyOf(current, group) });
  });

  const fix = () => during('fixing', async () => {
    const { open: current, company: group } = now.current;
    const before = keyOf(current, group);
    const { days, steps, rehearsal } = await postJSON('/api/rehearsal/fix', request(current, group));
    if (!isHere.current) return;
    if (!steps.length) throw new Error('No better order was found for these days. Adding a day at the top of the page would give everyone more time.');
    if (keyOf(now.current.open, now.current.company) !== before) throw new Error('The trip changed in the meantime, so the fix wasn’t used. Please try again.');
    const nextPlan = planFromAssistant(days, current.plan);
    const undo = now.current.onApply(nextPlan);
    if (!undo) throw new Error('The fixed plan is too long to keep in its link. Shorten a note or remove a stop first.');
    setResult({ ...rehearsal, key: keyOf({ ...current, plan: nextPlan }, group), before: result.score, steps, undo });
  });

  const undoFix = () => {
    result.undo();
    setResult(null);
  };

  return {
    company, setCompany, status, result, message, run, fix, undoFix,
    isOutdated: Boolean(result && result.key !== keyOf(open, company)),
  };
}
