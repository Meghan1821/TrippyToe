import { useCallback, useEffect, useRef, useState } from 'react';
import { accountsEnabled } from '../account/config';

// Remembers that this browser was signed in, so only those visits load Firebase up front
const HINT = 'tt_signed_in';
const hint = {
  get: () => { try { return localStorage.getItem(HINT) === '1'; } catch { return false; } },
  set: (on) => { try { on ? localStorage.setItem(HINT, '1') : localStorage.removeItem(HINT); } catch { /* blocked */ } },
};

/**
 * Who is signed in. `client` holds the Firebase calls and is null until load() has
 * finished; `ready` turns true once Firebase has said whether someone is signed in.
 */
export function useAccount() {
  const [client, setClient] = useState(null);
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const loading = useRef(false);

  const load = useCallback(() => {
    if (!accountsEnabled || loading.current) return;
    loading.current = true;
    setFailed(false);
    import('../account/client').then(setClient, () => {
      loading.current = false;
      setFailed(true);
    });
  }, []);

  useEffect(() => { if (hint.get()) load(); }, [load]);

  useEffect(() => client?.watchUser((next) => {
    hint.set(Boolean(next));
    setUser(next);
    setReady(true);
  }), [client]);

  return { enabled: accountsEnabled, client, user, ready, failed, load };
}
