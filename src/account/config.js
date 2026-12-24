/**
 * The web app config from Firebase console > Project settings > Your apps.
 * These values are public by design; firestore.rules is what protects people's data.
 * Set this to null to switch accounts off: the site then works without a sign-in button.
 */
const firebaseConfig = {
  apiKey: 'AIzaSyBjuvBer2XLw3OAYdx5OSn-sIP-X3YgDMk',
  authDomain: 'trippy-toe.firebaseapp.com',
  projectId: 'trippy-toe',
  storageBucket: 'trippy-toe.firebasestorage.app',
  messagingSenderId: '929576548304',
  appId: '1:929576548304:web:3683a444f75b137eb4abd5',
};

/** `npm run dev` with VITE_FIREBASE_EMULATORS=1 talks to local emulators instead (see README) */
export const useEmulators = import.meta.env.DEV && Boolean(import.meta.env.VITE_FIREBASE_EMULATORS);

export const activeConfig = useEmulators
  ? { apiKey: 'demo', projectId: 'demo-trippytoe', authDomain: 'demo-trippytoe.firebaseapp.com' }
  : firebaseConfig;

export const accountsEnabled = Boolean(activeConfig);
