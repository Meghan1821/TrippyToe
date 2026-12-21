import React, { useState, useEffect } from 'react';
import { Plane, Compass, Globe, Sparkles } from 'lucide-react';

const travelQuotes = [
  "Building your perfect travel plan...",
  "Sourcing top-rated local experiences...",
  "Curating the best local experiences...",
  "Matching hotels to your budget...",
  "Optimising routes and transit options...",
  "Scouting the best local delicacies..."
];

export default function SplashLoader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [quoteIndex, setQuoteIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((old) => {
        if (old >= 100) {
          clearInterval(interval);
          setTimeout(() => onComplete(), 500);
          return 100;
        }
        return Math.min(old + Math.random() * 15 + 5, 100);
      });
    }, 250);

    const quoteInterval = setInterval(() => {
      setQuoteIndex((prev) => (prev + 1) % travelQuotes.length);
    }, 1500);

    return () => { clearInterval(interval); clearInterval(quoteInterval); };
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#f8f5f0]">
      {/* Subtle background blobs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-orange-300 rounded-full mix-blend-multiply filter blur-[120px] opacity-20 animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-sky-300 rounded-full mix-blend-multiply filter blur-[150px] opacity-20 animate-pulse" style={{ animationDelay: '1.5s' }}></div>

      <div className="relative flex flex-col items-center max-w-sm w-full px-6 text-center">
        {/* Logo ring */}
        <div className="relative mb-8 p-6 rounded-full bg-white border border-slate-200 shadow-xl">
          <Globe className="w-16 h-16 text-orange-400 animate-spin-slow" />
          <div className="absolute inset-0 flex items-center justify-center">
            <Compass className="w-8 h-8 text-orange-500 animate-pulse" />
          </div>
        </div>

        {/* Brand */}
        <h1 className="text-4xl font-extrabold tracking-tight mb-1 font-heading text-[#1a1a2e]">
          Trippy<span className="text-orange-500">Toe</span>
        </h1>
        <p className="text-slate-500 text-sm font-medium tracking-widest uppercase mb-10 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-orange-400" /> Your World. Your Journey.
        </p>

        {/* Progress track */}
        <div className="relative w-full h-2 bg-slate-200 rounded-full overflow-visible mb-6 border border-slate-300">
          <div
            className="absolute -top-3 transition-all duration-300 ease-out"
            style={{ left: `calc(${progress}% - 14px)` }}
          >
            <Plane className="w-7 h-7 text-orange-500 transform rotate-45 animate-bounce" />
          </div>
          <div
            className="h-full bg-gradient-to-r from-orange-500 to-amber-400 rounded-full transition-all duration-300 ease-out shadow-sm"
            style={{ width: `${progress}%` }}
          ></div>
        </div>

        <div className="text-2xl font-bold font-heading text-orange-500 mb-5">
          {Math.round(progress)}%
        </div>

        <div className="h-6 overflow-hidden">
          <p className="text-slate-500 text-sm font-medium animate-pulse">
            {travelQuotes[quoteIndex]}
          </p>
        </div>
      </div>
    </div>
  );
}
