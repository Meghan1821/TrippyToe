import React, { useEffect, useState } from 'react';
import { accountErrorMessage } from '../account/errors';
import Modal from './Modal';

const MIN_PASSWORD = 8;

const VIEWS = {
  signIn: { title: 'Sign in',            subtitle: 'Your saved trips, on all your devices', submit: 'Sign in' },
  signUp: { title: 'Create an account',  subtitle: 'Free, and your saved trips come with you', submit: 'Create account' },
  reset:  { title: 'Reset your password', subtitle: 'We’ll email you a link to choose a new one', submit: 'Send the link' },
};

const linkClass = 'inline-flex min-h-[44px] items-center font-bold text-sea underline underline-offset-4 hover:text-ember';

function GoogleLogo() {
  return (
    <svg viewBox="0 0 48 48" className="h-5 w-5" aria-hidden="true">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  );
}

function PasswordField({ label, value, onChange, isNew }) {
  return (
    <label className="field-label block">
      {label}
      <input
        type="password"
        required
        minLength={isNew ? MIN_PASSWORD : undefined}
        autoComplete={isNew ? 'new-password' : 'current-password'}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="field text-lg"
      />
      {isNew && <span className="mt-1.5 block">At least {MIN_PASSWORD} characters</span>}
    </label>
  );
}

/** Runs one Firebase call at a time and keeps what to tell the person about it */
function useAction() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  const run = async (action, onSuccess, wrongPassword) => {
    setBusy(true);
    setError(null);
    try {
      await action();
      onSuccess?.();
    } catch (e) {
      const isWrongPassword = ['auth/wrong-password', 'auth/invalid-credential'].includes(e?.code);
      setError((isWrongPassword && wrongPassword) || accountErrorMessage(e));
    } finally {
      setBusy(false);
    }
  };
  return { busy, error, setError, run };
}

const ErrorText = ({ children }) => children
  ? <p role="alert" className="rounded-xl bg-blush px-4 py-3 font-semibold text-ember-dark">{children}</p>
  : null;

function SignInForm({ client, view, setView, onDone, onClose }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [sentTo, setSentTo] = useState(null);
  const { busy, error, setError, run } = useAction();

  const show = (next) => { setError(null); setSentTo(null); setPassword(''); setView(next); };
  const finish = (message) => () => { onClose(); onDone(message); };

  const submit = (e) => {
    e.preventDefault();
    const address = email.trim();
    if (view === 'signIn') run(() => client.signInWithEmail(address, password), finish('You’re signed in'));
    if (view === 'signUp') run(() => client.signUp(address, password), finish('Account created. Check your email to confirm it'));
    if (view === 'reset')  run(() => client.resetPassword(address), () => setSentTo(address));
  };

  if (sentTo) {
    return (
      <div role="status">
        <p className="leading-relaxed">
          If there is an account for <strong className="break-words">{sentTo}</strong>, a link is on its way. It can land in spam.
        </p>
        <button onClick={() => show('signIn')} className="btn-primary mt-6 w-full justify-center">Back to sign in</button>
      </div>
    );
  }

  const waiting = busy || !client;
  return (
    <>
      {view !== 'reset' && (
        <>
          <button
            onClick={() => run(client.signInWithGoogle, finish('You’re signed in'))}
            disabled={waiting}
            className="btn-secondary w-full justify-center disabled:opacity-60"
          >
            <GoogleLogo /> Continue with Google
          </button>
          <div className="my-5 flex items-center gap-3 text-[15px] text-muted before:h-px before:flex-1 before:bg-line after:h-px after:flex-1 after:bg-line">or use your email</div>
        </>
      )}

      <form onSubmit={submit} className="flex flex-col gap-5">
        <label className="field-label block">
          Email
          <input
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="field text-lg"
          />
        </label>
        {view !== 'reset' && (
          <PasswordField key={view} label="Password" value={password} onChange={setPassword} isNew={view === 'signUp'} />
        )}
        <ErrorText>{error}</ErrorText>
        <button disabled={waiting} className="btn-primary w-full justify-center disabled:opacity-60">
          {busy ? 'One moment…' : VIEWS[view].submit}
        </button>
      </form>

      <div className="mt-3 flex flex-wrap justify-between gap-x-6">
        {view === 'signIn' ? (
          <>
            <button onClick={() => show('signUp')} className={linkClass}>Create an account</button>
            <button onClick={() => show('reset')} className={linkClass}>Forgot password?</button>
          </>
        ) : (
          <button onClick={() => show('signIn')} className={linkClass}>
            {view === 'signUp' ? 'I already have an account' : 'Back to sign in'}
          </button>
        )}
      </div>
    </>
  );
}

function AccountDetails({ client, user, onDone, onClose }) {
  const [isDeleting, setIsDeleting] = useState(false);
  const [password, setPassword] = useState('');
  const [resent, setResent] = useState(false);
  const { busy, error, setError, run } = useAction();

  // They may have just confirmed their email in another tab
  useEffect(() => {
    const check = () => client.refreshUser().catch(() => {});
    check();
    window.addEventListener('focus', check);
    return () => window.removeEventListener('focus', check);
  }, [client]);

  const finish = (message) => () => { onClose(); onDone(message); };

  if (isDeleting) {
    const remove = (e) => {
      e.preventDefault();
      run(() => client.deleteAccount(password), finish('Your account is deleted'), 'That password isn’t right.');
    };
    return (
      <form onSubmit={remove} className="flex flex-col gap-5">
        <p className="leading-relaxed">
          This deletes your account and every trip saved in it. It can’t be undone.
          {!user.hasPassword && ' Google will ask you to confirm it’s you.'}
        </p>
        {user.hasPassword && <PasswordField label="Your password" value={password} onChange={setPassword} />}
        <ErrorText>{error}</ErrorText>
        <button disabled={busy} className="btn-primary w-full justify-center disabled:opacity-60">
          {busy ? 'One moment…' : 'Delete my account'}
        </button>
        <button type="button" onClick={() => { setError(null); setIsDeleting(false); }} className="btn-secondary w-full justify-center">
          Keep my account
        </button>
      </form>
    );
  }

  return (
    <div className="flex flex-col gap-5">
      {!user.verified && (
        <div className="rounded-2xl bg-blush p-5">
          <p className="leading-relaxed">Confirm your email with the link we sent you. It can land in spam.</p>
          <button
            onClick={() => run(client.resendVerification, () => setResent(true))}
            disabled={busy || resent}
            className={`${linkClass} disabled:no-underline disabled:opacity-70`}
          >
            {resent ? 'Sent again' : 'Send it again'}
          </button>
        </div>
      )}
      <ErrorText>{error}</ErrorText>
      <button onClick={() => run(client.signOut, finish('You’re signed out'))} disabled={busy} className="btn-primary w-full justify-center">
        Sign out
      </button>
      <button onClick={() => { setError(null); setIsDeleting(true); }} className={`${linkClass} self-center`}>Delete account</button>
    </div>
  );
}

export default function AccountModal({ account, onDone, onClose }) {
  const { client, user, ready, failed } = account;
  const [view, setView] = useState('signIn');

  if (user) {
    return (
      <Modal title="Your account" subtitle={<span className="break-all">{user.email}</span>} onClose={onClose}>
        <AccountDetails client={client} user={user} onDone={onDone} onClose={onClose} />
      </Modal>
    );
  }

  return (
    <Modal title={VIEWS[view].title} subtitle={VIEWS[view].subtitle} onClose={onClose}>
      {failed
        ? <ErrorText>Sign-in couldn’t load. Check your connection, then reload the page.</ErrorText>
        : <SignInForm client={ready ? client : null} view={view} setView={setView} onDone={onDone} onClose={onClose} />}
    </Modal>
  );
}
