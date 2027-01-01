import { useCallback, useRef, useState } from 'react';
import { postJSON } from '../utils/api';
import { todayISO } from '../utils/dates';

const REMEMBER = 19; // the backend takes 20 messages at most

/** The conversation with the AI planner. `draft` is the latest trip it came up with. */
export function usePlanChat(currency) {
  const [messages, setMessages] = useState([]);
  const [draft, setDraft] = useState(null);
  const [isWaiting, setIsWaiting] = useState(false);
  const [error, setError] = useState(null);
  const latest = useRef(0); // answers to a conversation that was cleared are ignored

  /** Resolves to whether it worked, so the text can stay in the box if it didn't */
  const send = useCallback(async (text) => {
    const turn = ++latest.current;
    const next = [...messages, { role: 'user', text }];
    setMessages(next);
    setError(null);
    setIsWaiting(true);
    try {
      const { reply, trip } = await postJSON('/api/chat', { messages: next.slice(-REMEMBER), trip: draft, today: todayISO(), currency });
      if (turn !== latest.current) return true;
      setMessages([...next, { role: 'assistant', text: reply }]);
      if (trip) setDraft(trip);
      setIsWaiting(false);
      return true;
    } catch (e) {
      if (turn !== latest.current) return true;
      setMessages(messages);
      setError(e.message);
      setIsWaiting(false);
      return false;
    }
  }, [messages, draft, currency]);

  const clear = useCallback(() => {
    latest.current += 1;
    setMessages([]);
    setDraft(null);
    setError(null);
    setIsWaiting(false);
  }, []);

  return { messages, draft, isWaiting, error, send, clear };
}
