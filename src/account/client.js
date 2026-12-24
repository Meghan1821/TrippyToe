/**
 * Everything that talks to Firebase. Imported on demand (see useAccount), so visitors
 * who never sign in don't download it.
 */
import { initializeApp } from 'firebase/app';
import {
  getAuth, connectAuthEmulator, onIdTokenChanged, GoogleAuthProvider, EmailAuthProvider,
  signInWithPopup, signInWithEmailAndPassword, createUserWithEmailAndPassword,
  sendEmailVerification, sendPasswordResetEmail, signOut as firebaseSignOut,
  reauthenticateWithPopup, reauthenticateWithCredential, deleteUser,
} from 'firebase/auth';
import {
  getFirestore, connectFirestoreEmulator, collection, doc, onSnapshot, getDocs, setDoc, deleteDoc,
} from 'firebase/firestore';
import { activeConfig, useEmulators } from './config';

const app = initializeApp(activeConfig);
const auth = getAuth(app);
const db = getFirestore(app);
auth.useDeviceLanguage();

if (useEmulators) {
  connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true });
  connectFirestoreEmulator(db, '127.0.0.1', 8080);
}

/* ── Account ── */

const toUser = (u) => u && {
  uid: u.uid,
  email: u.email,
  name: u.displayName,
  verified: u.emailVerified,
  hasPassword: u.providerData.some(p => p.providerId === 'password'),
};

export const watchUser = (onUser) => onIdTokenChanged(auth, (u) => onUser(toUser(u)));

// A popup, not a redirect: redirects need the sign-in pages on our own domain in Safari and Firefox
export const signInWithGoogle = () => signInWithPopup(auth, new GoogleAuthProvider());

export const signInWithEmail = (email, password) => signInWithEmailAndPassword(auth, email, password);

export async function signUp(email, password) {
  const { user } = await createUserWithEmailAndPassword(auth, email, password);
  // The account exists either way, and the account window can send this again
  await sendEmailVerification(user).catch(() => {});
}

export const resetPassword = (email) => sendPasswordResetEmail(auth, email);
export const resendVerification = () => sendEmailVerification(auth.currentUser);
export const signOut = () => firebaseSignOut(auth);

/** Picks up an email address confirmed in another tab or on another device */
export async function refreshUser() {
  const u = auth.currentUser;
  if (!u || u.emailVerified) return;
  await u.reload();
  if (u.emailVerified) await u.getIdToken(true);
}

/** Firebase wants a fresh sign-in first, so confirm who it is before removing anything */
export async function deleteAccount(password) {
  const u = auth.currentUser;
  if (toUser(u).hasPassword) {
    await reauthenticateWithCredential(u, EmailAuthProvider.credential(u.email, password));
  } else {
    await reauthenticateWithPopup(u, new GoogleAuthProvider());
  }
  const trips = await getDocs(tripsOf(u.uid));
  await Promise.all(trips.docs.map(d => deleteDoc(d.ref)));
  await deleteUser(u);
}

/* ── Saved trips, at users/{uid}/trips/{hash of the trip's link} ── */

const tripsOf = (uid) => collection(db, 'users', uid, 'trips');

async function tripRef(uid, url) {
  const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(url));
  const id = Array.from(new Uint8Array(hash), b => b.toString(16).padStart(2, '0')).join('');
  return doc(tripsOf(uid), id);
}

export const watchTrips = (uid, onTrips, onError) => onSnapshot(
  tripsOf(uid),
  { includeMetadataChanges: true },
  // Offline, the first snapshot is an empty cache. It says nothing about the account.
  (snap) => (snap.empty && snap.metadata.fromCache) || onTrips(snap.docs.map(d => d.data())),
  onError,
);

export async function saveTrip(uid, { url, name, image, params, savedAt }) {
  await setDoc(await tripRef(uid, url), { url, name, image: image || '', params, savedAt });
}

export async function removeTrip(uid, url) {
  await deleteDoc(await tripRef(uid, url));
}
