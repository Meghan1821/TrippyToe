import { useEffect, useRef, useState } from 'react';
import { getJSON, postJSON } from '../utils/api';

export const MAX_LINES = 6; // as in backend/schemas.py

/**
 * A practice talk with the AI actor, and the coach's review of it (backend/practice.py).
 * A line is { role: "you" or "them", text }. The opening is part of the scene, not of the lines.
 * status is "idle", "listening" (the actor answers) or "reviewing".
 */
export function useScamPractice(destinationId) {
  const [scenes, setScenes] = useState([]); // empty while loading, and for places without any
  const [at, setAt] = useState(0);
  const [lines, setLines] = useState([]);
  const [ending, setEnding] = useState(null); // null, "over", or "serious" if someone seems to need real help
  const [review, setReview] = useState(null);
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState(null);
  const scene = scenes[at];

  // Goes up when a talk is dropped, so that a late answer isn't added to the next one
  const talk = useRef(0);
  useEffect(() => {
    let isHere = true;
    // An extra on this page: without an answer the section just stays away
    getJSON(`/api/practice/${encodeURIComponent(destinationId)}`).then((found) => { if (isHere) setScenes(found); }, () => {});
    return () => { isHere = false; talk.current += 1; };
  }, [destinationId]);

  const start = (index) => {
    talk.current += 1;
    setAt(index);
    setLines([]);
    setEnding(null);
    setReview(null);
    setStatus('idle');
    setError(null);
  };

  const askCoach = async (said) => {
    const mine = talk.current;
    setEnding('over');
    setStatus('reviewing');
    setError(null);
    try {
      const answer = await postJSON('/api/practice/review', { scene_id: scene.id, lines: said });
      if (mine !== talk.current) return;
      setReview(answer);
    } catch (e) {
      if (mine !== talk.current) return;
      setError(e.message);
    }
    setStatus('idle');
  };

  /** Resolves to whether it worked, so the text can go back in the box if it didn't */
  const say = async (text) => {
    const mine = talk.current;
    const next = [...lines, { role: 'you', text }];
    setLines(next);
    setStatus('listening');
    setError(null);
    try {
      const answer = await postJSON('/api/practice', { scene_id: scene.id, lines: next });
      if (mine !== talk.current) return true;
      const all = [...next, { role: 'them', text: answer.says }];
      setStatus('idle');
      setLines(answer.is_serious ? next : all);
      if (answer.is_serious) setEnding('serious');
      else if (answer.is_over) askCoach(all);
      return true;
    } catch (e) {
      if (mine !== talk.current) return true;
      setLines(lines);
      setStatus('idle');
      setError(e.message);
      return false;
    }
  };

  return { scenes, scene, at, lines, ending, review, status, error, start, say, finish: () => askCoach(lines) };
}
