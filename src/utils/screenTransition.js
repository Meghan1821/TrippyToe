import { flushSync } from 'react-dom';

/**
 * Animated moves between screens, using the browser's View Transitions. Browsers without them
 * (and people who ask for less motion) just get the new screen. The looks are in index.css,
 * under html[data-nav=…]:
 *   trip     a tapped card, or the hero, grows into the trip's photo
 *   back     the page turns back in 3D
 *   ar       the AR view opens in a circle from the button; ar-close shrinks it again
 */
export const prefersCalm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let lastPress = null;
document.addEventListener('click', (e) => {
  const box = e.target.getBoundingClientRect?.();
  if (!box) return;
  lastPress = {
    card: e.target.closest('[data-card]')?.querySelector('[data-card-photo]') || null,
    // Pressing Enter on a button reports 0,0
    x: e.clientX || box.left + box.width / 2,
    y: e.clientY || box.top + box.height / 2,
    at: Date.now(),
  };
}, true);

export function changeScreen(kind, update) {
  if (!document.startViewTransition || prefersCalm() || document.hidden) { update(); return; }

  const root = document.documentElement;
  const press = lastPress && Date.now() - lastPress.at < 3000 ? lastPress : null;
  if (kind === 'ar') {
    root.style.setProperty('--nav-x', `${press?.x ?? window.innerWidth / 2}px`);
    root.style.setProperty('--nav-y', `${press?.y ?? window.innerHeight / 2}px`);
  }
  const card = kind === 'trip' && press?.card?.isConnected ? press.card : null;
  root.dataset.nav = kind;
  if (card) {
    root.dataset.navCard = '';
    card.style.viewTransitionName = 'stage';
  }

  const transition = document.startViewTransition(() => {
    flushSync(update);
    delete root.dataset.navCard;
    if (card) card.style.viewTransitionName = '';
  });
  const ignore = () => {}; // skipped by a newer one, or by a hidden tab: the screen still changed
  transition.ready.catch(ignore);
  transition.finished.catch(ignore).then(() => {
    if (current === transition) delete root.dataset.nav;
  });
  current = transition;
}
let current = null;
