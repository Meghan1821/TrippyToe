import React, { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import { findDestinationById } from '../data';
import { sizedImage } from '../utils/image';
import { prefersCalm } from '../utils/screenTransition';

const PLACES = ['paris', 'taj-mahal', 'egypt-cairo', 'uae-dubai', 'maldives', 'tokyo', 'new-york',
  'peru-machu-picchu', 'australia-sydney', 'brazil-rio', 'south-africa-cape-town'].map(findDestinationById);
const LABEL = { width: 176, height: 74 }; // room the widest label needs, in pixels

/**
 * 3D globe on a canvas that fills the hero, with flat photo labels on top of its landmarks.
 * `slot` is the empty element that marks where the globe goes and catches drags.
 * It loads after the page does, and without WebGL the hero is simply the sky.
 */
const HeroGlobe = forwardRef(function HeroGlobe({ slot, paused, onPick }, ref) {
  const canvasRef = useRef(null);
  const labels = useRef({});
  const globe = useRef(null);
  const pausedRef = useRef(paused);
  const updateActive = useRef(() => {});

  useImperativeHandle(ref, () => ({ flyTo: (id) => globe.current?.flyTo(id) ?? Promise.resolve() }), []);

  useEffect(() => {
    pausedRef.current = paused;
    updateActive.current();
  }, [paused]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const hero = canvas.parentElement;
    const target = slot.current;
    const cleanUp = [];
    const listen = (el, type, fn) => { el.addEventListener(type, fn); cleanUp.push(() => el.removeEventListener(type, fn)); };
    let cancelled = false;
    let shown = new Set();

    const layout = () => {
      const h = hero.getBoundingClientRect();
      const s = target.getBoundingClientRect();
      const wide = s.width < s.height * 1.3; // a square-ish slot fits the whole globe, a low one its top half
      const radius = wide ? Math.min(s.width, s.height) / 2.75 : Math.min(s.width * 0.42, s.height * 0.72);
      return {
        width: h.width,
        height: h.height,
        x: s.left - h.left + s.width / 2,
        y: s.top - h.top + (wide ? s.height / 2 : radius * 1.36),
        radius,
      };
    };

    const placeLabels = (spots) => {
      const box = target.getBoundingClientRect();
      const left = box.left - hero.getBoundingClientRect().left;
      const taken = [];
      const next = new Set();
      spots
        .filter(s => s.front > (shown.has(s.id) ? 0.5 : 0.62)
          && s.x > left + LABEL.width / 2 - 16 && s.x < left + box.width - LABEL.width / 2 + 16)
        .sort((a, b) => (b.front + (shown.has(b.id) ? 0.3 : 0)) - (a.front + (shown.has(a.id) ? 0.3 : 0)))
        .slice(0, box.width < 500 ? 2 : 4)
        .forEach((s) => {
          if (taken.some(t => Math.abs(t.x - s.x) < LABEL.width && Math.abs(t.y - s.y) < LABEL.height)) return;
          taken.push(s);
          next.add(s.id);
        });
      shown = next;
      spots.forEach((s) => {
        const el = labels.current[s.id];
        if (!el) return;
        el.style.transform = `translate(${s.x.toFixed(1)}px, ${s.y.toFixed(1)}px)`;
        const on = next.has(s.id);
        if ((el.dataset.on === 'true') !== on) {
          el.dataset.on = on;
          el.firstChild.tabIndex = on ? 0 : -1;
        }
      });
    };

    import('../globe/scene').then(async ({ createGlobe }) => {
      if (cancelled) return;
      const made = await createGlobe({ canvas, layout, onFrame: placeLabels, calm: prefersCalm() });
      if (cancelled) { made.dispose(); return; }
      globe.current = made;
      canvas.style.opacity = 1;

      // Draw only while the globe can be seen
      let inView = true;
      const update = () => made.setActive(inView && !document.hidden && !pausedRef.current);
      updateActive.current = update;
      const view = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; update(); });
      view.observe(canvas);
      const size = new ResizeObserver(() => made.resize());
      size.observe(hero);
      cleanUp.push(() => view.disconnect(), () => size.disconnect(), () => made.dispose());
      listen(document, 'visibilitychange', update);
      update();

      listen(target, 'pointerdown', (e) => { target.setPointerCapture(e.pointerId); made.dragStart(e.clientX, e.clientY); });
      listen(target, 'pointermove', (e) => made.dragMove(e.clientX, e.clientY));
      listen(target, 'pointerup', () => made.dragEnd());
      listen(target, 'pointercancel', () => made.dragEnd());
    }).catch((err) => console.warn('The 3D globe could not start, so the page shows without it.', err));

    return () => {
      cancelled = true;
      globe.current = null;
      updateActive.current = () => {};
      cleanUp.forEach(fn => fn());
    };
  }, [slot]);

  return (
    <>
      <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full opacity-0 transition-opacity duration-700" />
      {PLACES.map(place => (
        <div key={place.id} ref={(el) => { labels.current[place.id] = el; }} data-on="false" className="globe-label">
          <button type="button" tabIndex={-1} onClick={() => onPick(place)} aria-label={`Plan a trip to ${place.name}`}>
            {/* max-w-none: Safari leaves an image with a percentage max-width out of the label's width */}
            <img src={sizedImage(place.image, 120)} alt="" className="h-9 w-9 max-w-none flex-none rounded-full bg-sea-pale object-cover" />
            {place.name.replace(/ (\(|& ).*| City$/, '')}
          </button>
        </div>
      ))}
    </>
  );
});

export default HeroGlobe;
