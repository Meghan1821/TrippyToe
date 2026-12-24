const NO_MATCH = 'That email and password don’t match. If you joined with Google, use the Google button.';

const MESSAGES = {
  // Which of these three Firebase sends depends on the project's settings
  'auth/invalid-credential': NO_MATCH,
  'auth/user-not-found': NO_MATCH,
  'auth/wrong-password': NO_MATCH,
  'auth/invalid-email': 'That doesn’t look like an email address.',
  'auth/email-already-in-use': 'There is already an account with this email. Sign in instead.',
  'auth/weak-password': 'Choose a longer password.',
  'auth/password-does-not-meet-requirements': 'Choose a longer password.',
  'auth/too-many-requests': 'Too many tries. Wait a few minutes, then try again.',
  'auth/user-disabled': 'This account has been turned off.',
  'auth/network-request-failed': 'No connection. Check your internet and try again.',
  'auth/popup-blocked': 'Your browser blocked the Google window. Allow pop-ups for this site, then try again.',
  'auth/unauthorized-domain': 'Google sign-in isn’t switched on for this web address.',
  'auth/operation-not-allowed': 'This way of signing in isn’t switched on yet.',
  'auth/user-mismatch': 'That is a different Google account from the one you are signed in with.',
};

// Closing the Google window is a choice, not an error
const CANCELLED = ['auth/popup-closed-by-user', 'auth/cancelled-popup-request', 'auth/user-cancelled'];

/** A sentence to show the person, or null when there is nothing to say */
export function accountErrorMessage(error) {
  if (CANCELLED.includes(error?.code)) return null;
  return MESSAGES[error?.code] || 'Something went wrong. Please try again.';
}
