/**
 * The web app config from Firebase console > Project settings > Your apps.
 * These values are public by design; firestore.rules is what protects people's data.
 * While this is null the site works as before, with no sign-in button.
 */
const firebaseConfig = null;

/** `npm run dev` with VITE_FIREBASE_EMULATORS=1 talks to local emulators instead (see README) */
export const useEmulators = import.meta.env.DEV && Boolean(import.meta.env.VITE_FIREBASE_EMULATORS);

export const activeConfig = useEmulators
  ? { apiKey: 'demo', projectId: 'demo-trippytoe', authDomain: 'demo-trippytoe.firebaseapp.com' }
  : firebaseConfig;

export const accountsEnabled = Boolean(activeConfig);
