import React, { useCallback, useEffect, useRef, useState } from 'react';

const SHOW_MS = 2600;       // from the shade starting to open until we fly through the window
const LEAVE_MS = 650;
const PHOTO_WAIT_MS = 1000; // on a slow connection, open the shade onto a plain sunset sky instead

const WINDOWS = [
  { sky: '0% 50%',  shade: 30 },
  { sky: '22% 50%', shade: 62 },
  { sky: '72% 50%', shade: 88, opens: true },
  { sky: '60% 20%', shade: 48 },
  { sky: '40% 40%', shade: 20 },
];

export default function SplashLoader({ onComplete }) {
  const [ready, setReady] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const calm = useRef(window.matchMedia('(prefers-reduced-motion: reduce)').matches).current;

  useEffect(() => {
    const sky = new Image();
    sky.onload = () => setReady(true);
    sky.src = '/splash-sky.jpg';
    const timer = setTimeout(() => setReady(true), PHOTO_WAIT_MS);
    return () => { sky.onload = null; clearTimeout(timer); };
  }, []);

  const leave = useCallback(() => setLeaving(true), []);

  useEffect(() => {
    if (!ready) return undefined;
    const timer = setTimeout(leave, SHOW_MS);
    return () => clearTimeout(timer);
  }, [ready, leave]);

  useEffect(() => {
    if (!leaving) return undefined;
    const timer = setTimeout(onComplete, calm ? 0 : LEAVE_MS);
    return () => clearTimeout(timer);
  }, [leaving, calm, onComplete]);

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center gap-8 overflow-hidden bg-gradient-to-b from-[#0a2f43] via-sea to-[#0a2c3f] text-white transition-opacity duration-500 ${
        leaving ? 'opacity-0 delay-150' : ''
      }`}
    >
      {/* Row of cabin windows; the middle one opens, then we move through it */}
      <div
        aria-hidden="true"
        className={`flex justify-center gap-[clamp(28px,5vw,72px)] transition-transform duration-700 ease-in ${leaving ? 'scale-[5]' : ''}`}
      >
        {WINDOWS.map((w, i) => (
          <div
            key={i}
            className="w-[clamp(180px,min(24vw,36vh),290px)] flex-none rounded-[44%/32%] bg-gradient-to-br from-[#2a627d] via-[#154a64] to-[#0b3247] p-[17px] shadow-[0_22px_40px_rgba(3,20,30,0.45),inset_0_1px_0_rgba(255,255,255,0.28)]"
            style={{ aspectRatio: 0.7 }}
          >
            <div className="relative h-full w-full overflow-hidden rounded-[42%/30%] bg-gradient-to-b from-[#a9c3d6] to-[#f3c9a8] shadow-[0_0_0_5px_#0a2b3d]">
              <div
                className={`absolute inset-0 bg-cover ${ready ? 'animate-splash-drift' : ''}`}
                style={{ backgroundImage: 'url(/splash-sky.jpg)', backgroundPosition: w.sky }}
              />
              <div
                className={`absolute inset-0 bg-gradient-to-b from-[#dfe6e8] via-[#c3cfd4] to-[#94a6ae] ${ready && w.opens ? 'animate-splash-shade' : ''}`}
                style={{ transform: `translateY(-${w.opens && !ready ? 0 : w.shade}%)` }}
              >
                <div className="absolute bottom-3 left-1/2 h-1.5 w-14 -translate-x-1/2 rounded-full bg-[#7f939c]" />
              </div>
              <div className="absolute inset-0 rounded-[42%/30%] shadow-[inset_0_10px_22px_rgba(6,30,44,0.55)]" />
            </div>
          </div>
        ))}
      </div>

      <div className={`flex flex-col items-center px-6 text-center transition-opacity duration-200 ${leaving ? 'opacity-0' : ''}`}>
        <svg width="260" height="38" viewBox="0 0 260 38" fill="none" aria-hidden="true">
          <path className={ready ? 'animate-splash-route' : ''} d="M6 32 C 70 2, 150 2, 226 18" stroke="#f7b48f" strokeWidth="1.6" strokeDasharray="260" />
          <circle cx="6" cy="32" r="4" fill="#f7b48f" />
          <path d="M228 10l22 9.5-21 6.5 5-7.5z" fill="#fff" />
        </svg>
        <p className="mt-3 font-display text-[clamp(52px,6vw,76px)] leading-none">TrippyToe</p>
        <p className="mt-3 text-lg text-sea-pale">Your world. Your journey.</p>
        <button
          onClick={leave}
          className="mt-6 min-h-[48px] rounded-full border border-[#6f97aa] px-6 font-semibold transition-colors hover:bg-white hover:text-sea focus-visible:outline-apricot"
        >
          Start exploring
        </button>
      </div>
    </div>
  );
}
