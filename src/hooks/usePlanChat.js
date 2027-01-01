import { useCallback, useRef, useState } from 'react';
import { todayISO } from '../utils/dates';

const TIMEOUT = 100000;
const REMEMBER = 19; // the backend takes 20 messages at most
const OFFLINE = 'Couldn’t reach the AI planner. Check your connection and try again.';

async function ask(body) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT);
  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
    const answer = await response.json();
    if (response.ok) return answer;
    // FastAPI puts a sentence here for errors we expect, and a list for a request it can't read
    throw new Error(typeof answer.detail === 'string' ? answer.detail : 'Something went wrong. Please try again.');
  } catch (error) {
    throw error instanceof TypeError || error instanceof SyntaxError || error.name === 'AbortError' ? new Error(OFFLINE) : error;
  } finally {
    clearTimeout(timer);
  }
}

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
      const { reply, trip } = await ask({ messages: next.slice(-REMEMBER), trip: draft, today: todayISO(), currency });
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
