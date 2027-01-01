import { useEffect, useRef, useState } from 'react';
import { postJSON } from '../utils/api';
import { firstChangedDay, planFromAssistant, tripForAssistant } from '../utils/assistantTrip';
import { todayISO } from '../utils/dates';
import { writePlan } from '../utils/planEdits';
import { buildTripUrl } from './useTripUrl';

const REMEMBER = 19; // the backend takes 20 messages at most
const TOO_LONG = 'That made the plan too long to keep in its link, so nothing changed. Shorten a note or remove a stop first.';
const CHANGED = 'The trip changed while the assistant was working, so its changes weren’t used. Please ask again.';

/**
 * The conversation with the trip assistant. `onApply(plan)` puts its plan on the page and returns
 * a function that undoes that, or null if the plan doesn't fit. `onShowDay(day)` opens a day.
 * A message is { role, text, steps, undo, planText, isUndone }.
 */
export function useTripAssistant({ trip, plan, itinerary, destination, forecast, onApply, onShowDay }) {
  const [messages, setMessages] = useState([]);
  const [isWaiting, setIsWaiting] = useState(false);
  const [error, setError] = useState(null);

  // What the page shows by the time the answer arrives
  const now = useRef(null);
  now.current = { url: buildTripUrl(trip), onApply, onShowDay };
  const isHere = useRef(true);
  useEffect(() => {
    isHere.current = true;
    return () => { isHere.current = false; };
  }, []);

  /** Resolves to whether it worked, so the text can stay in the box if it didn't */
  const send = async (text) => {
    const sentUrl = now.current.url;
    const next = [...messages, { role: 'user', text }];
    setMessages(next);
    setError(null);
    setIsWaiting(true);
    try {
      const { reply, steps, days } = await postJSON('/api/assistant', {
        messages: next.slice(-REMEMBER).map(m => ({
          role: m.role,
          text: m.isUndone ? `${m.text} (The traveller undid this.)` : m.text,
        })),
        trip: tripForAssistant({ plan, itineraryDays: itinerary.days, destination, trip, forecast }),
        today: todayISO(),
      });
      if (!isHere.current) return true;

      const answer = { role: 'assistant', text: reply, steps };
      if (days) {
        if (now.current.url !== sentUrl) throw new Error(CHANGED);
        const nextPlan = planFromAssistant(days, plan);
        answer.undo = now.current.onApply(nextPlan);
        if (!answer.undo) throw new Error(TOO_LONG);
        answer.planText = writePlan(nextPlan);
        const day = firstChangedDay(nextPlan, plan);
        if (day) now.current.onShowDay(day);
      }
      setMessages([...next, answer]);
      setIsWaiting(false);
      return true;
    } catch (e) {
      if (!isHere.current) return true;
      setMessages(messages);
      setError(e.message);
      setIsWaiting(false);
      return false;
    }
  };

  const undo = () => {
    const last = messages[messages.length - 1];
    last.undo();
    setMessages([...messages.slice(0, -1), { ...last, isUndone: true }]);
  };

  // Only for the latest change, and only until the plan is changed in some other way
  const last = messages[messages.length - 1];
  const canUndo = Boolean(last?.undo && !last.isUndone && !isWaiting && trip.plan === last.planText);

  return { messages, isWaiting, error, send, undo, canUndo };
}
