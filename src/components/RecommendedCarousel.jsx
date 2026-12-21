import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ChevronLeft, ChevronRight, MapPin, Star, Package, Pause, Play } from 'lucide-react';
import { sizedImage } from '../utils/image';

/* ── 7 hand-picked world-famous destinations ── */
const FEATURED = [
  {
    id: 'france-paris',
    name: 'Paris',
    country: 'France',
    continent: 'Europe',
    tagline: 'City of Light & Love',
    highlight: 'Eiffel Tower · Louvre · Versailles',
    rating: '4.9',
    price: 'From $480',
    tag: 'City of Love',
    tagColor: '#e11d48',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1400&q=85',
    emoji: '🇫🇷',
    bestFor: 'Romance & Culture',
  },
  {
    id: 'egypt-cairo',
    name: 'Egypt',
    country: 'Egypt',
    continent: 'Africa',
    tagline: 'Unravel Ancient Mysteries',
    highlight: 'Pyramids · Sphinx · Nile Cruise',
    rating: '4.8',
    price: 'From $370',
    tag: 'Ancient Wonder',
    tagColor: '#d97706',
    image: 'https://images.unsplash.com/photo-1568322445389-f64ac2515020?auto=format&fit=crop&w=1400&q=85',
    emoji: '🇪🇬',
    bestFor: 'History & Adventure',
  },
  {
    id: 'india-jaipur',
    name: 'Jaipur',
    country: 'India',
    continent: 'Asia',
    tagline: 'The Jewel of Rajasthan',
    highlight: 'Amber Fort · Hawa Mahal · Palace of Winds',
    rating: '4.7',
    price: 'From $95',
    tag: 'Pink City',
    tagColor: '#ea580c',
    image: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1400&q=85',
    emoji: '🇮🇳',
    bestFor: 'Heritage & Royal Culture',
  },
  {
    id: 'maldives',
    name: 'Maldives',
    country: 'Maldives',
    continent: 'Asia',
    tagline: 'The Last Paradise on Earth',
    highlight: 'Overwater Villas · Coral Reefs · Whale Sharks',
    rating: '4.9',
    price: 'From $650',
    tag: 'Island Paradise',
    tagColor: '#0d9488',
    image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1400&q=85',
    emoji: '🇲🇻',
    bestFor: 'Luxury & Relaxation',
  },
  {
    id: 'greece-santorini',
    name: 'Santorini',
    country: 'Greece',
    continent: 'Europe',
    tagline: 'Most Dramatic Sunset in Europe',
    highlight: 'Oia · Blue Domes · Caldera Views',
    rating: '4.9',
    price: 'From $380',
    tag: 'Volcanic Island',
    tagColor: '#7c3aed',
    image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1400&q=85',
    emoji: '🇬🇷',
    bestFor: 'Sunsets & Romance',
  },
  {
    id: 'peru-machu-picchu',
    name: 'Machu Picchu',
    country: 'Peru',
    continent: 'South America',
    tagline: 'The Lost City of the Incas',
    highlight: 'Inca Ruins · Sacred Valley · Cusco',
    rating: '4.9',
    price: 'From $280',
    tag: 'Ancient Wonder',
    tagColor: '#15803d',
    image: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=1400&q=85',
    emoji: '🇵🇪',
    bestFor: 'Adventure & History',
  },
  {
    id: 'uae-dubai',
    name: 'Dubai',
    country: 'UAE',
    continent: 'Asia',
    tagline: 'Where the Future is Already Here',
    highlight: 'Burj Khalifa · Desert Safari · Palm Jumeirah',
    rating: '4.8',
    price: 'From $350',
    tag: 'City of Superlatives',
    tagColor: '#1d4ed8',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1400&q=85',
    emoji: '🇦🇪',
    bestFor: 'Luxury & Thrill',
  },
];

const AUTO_INTERVAL = 4500; // ms

export default function RecommendedCarousel({ onExplore }) {
  const [current, setCurrent]   = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [direction, setDirection] = useState('next'); // 'next' | 'prev'
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef(null);
  const total = FEATURED.length;

  const goTo = useCallback((index, dir = 'next') => {
    if (isAnimating) return;
    setIsAnimating(true);
    setDirection(dir);
    setTimeout(() => {
      setCurrent(index);
      setIsAnimating(false);
    }, 420);
  }, [isAnimating]);

  const next = useCallback(() => {
    const nxt = (current + 1) % total;
    goTo(nxt, 'next');
  }, [current, total, goTo]);

  const prev = useCallback(() => {
    const prv = (current - 1 + total) % total;
    goTo(prv, 'prev');
  }, [current, total, goTo]);

  // Auto-advance
  useEffect(() => {
    if (isPaused) return;
    timerRef.current = setInterval(() => {
      next();
    }, AUTO_INTERVAL);
    return () => clearInterval(timerRef.current);
  }, [next, isPaused, current]);

  const dest = FEATURED[current];
  const prevDest = FEATURED[(current - 1 + total) % total];
  const nextDest = FEATURED[(current + 1) % total];

  return (
    <section
      className="relative py-0 overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* ── Full-bleed Hero Slide ── */}
      <div className="relative h-[82vh] min-h-[560px] max-h-[820px] w-full">

        {/* Background image with crossfade */}
        {FEATURED.map((d, i) => (
          <div
            key={d.id}
            className="absolute inset-0 transition-opacity duration-700"
            style={{ opacity: i === current ? 1 : 0, zIndex: i === current ? 1 : 0 }}
          >
            <img
              src={sizedImage(d.image, 1280)}
              alt={d.name}
              className="h-full w-full object-cover bg-slate-800"
              loading={i === current ? 'eager' : 'lazy'}
              decoding="async"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/40 to-black/20" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
          </div>
        ))}

        {/* ── Content Overlay ── */}
        <div className="absolute inset-0 z-10 flex flex-col justify-between p-6 sm:p-10 lg:p-16">

          {/* Top bar */}
          <div className="flex items-center justify-between">
            <div
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-white text-xs font-bold uppercase tracking-widest backdrop-blur-sm border border-white/20"
              style={{ backgroundColor: dest.tagColor + 'cc' }}
            >
              <span>{dest.emoji}</span>
              {dest.tag}
            </div>

            {/* Pause / Play */}
            <button
              onClick={() => setIsPaused(p => !p)}
              className="h-9 w-9 flex items-center justify-center rounded-full bg-white/15 border border-white/25 text-white hover:bg-white/30 transition-all backdrop-blur-sm"
              aria-label={isPaused ? 'Play slideshow' : 'Pause slideshow'}
            >
              {isPaused ? <Play className="h-4 w-4 fill-white" /> : <Pause className="h-4 w-4 fill-white" />}
            </button>
          </div>

          {/* Main text */}
          <div className="max-w-2xl">
            <div
              key={dest.id + '-text'}
              className="animate-slide-up"
            >
              <div className="flex items-center gap-2 mb-3">
                <MapPin className="h-4 w-4 text-orange-400 flex-shrink-0" />
                <span className="text-white/80 text-sm font-medium">{dest.country} · {dest.continent}</span>
                <div className="flex items-center gap-1 ml-3 bg-black/40 backdrop-blur-sm px-2.5 py-0.5 rounded-full border border-white/15">
                  <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                  <span className="text-white text-xs font-bold">{dest.rating}</span>
                </div>
              </div>

              <h2 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-none mb-3 drop-shadow-lg">
                {dest.name}
              </h2>
              <p className="text-white/80 text-lg sm:text-xl font-medium mb-2 italic">
                "{dest.tagline}"
              </p>
              <p className="text-white/60 text-sm mb-6">
                ✦ {dest.highlight}
              </p>

              <div className="flex items-center gap-4 flex-wrap">
                <button
                  id={`carousel-explore-${dest.id}`}
                  onClick={() => onExplore(dest.id)}
                  className="flex items-center gap-2 px-6 py-3 rounded-2xl font-extrabold text-sm text-white transition-all duration-200 hover:-translate-y-1 hover:shadow-2xl shadow-lg"
                  style={{ background: `linear-gradient(135deg, ${dest.tagColor}, ${dest.tagColor}99)`, border: `1.5px solid ${dest.tagColor}` }}
                >
                  <Package className="h-4 w-4" />
                  Explore Packages
                </button>
                <div className="text-white/70 text-sm">
                  <span className="text-white font-extrabold text-lg">{dest.price}</span>
                  <span className="ml-1">/ person</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom controls row */}
          <div className="flex items-end justify-between gap-4">

            {/* Dot indicators */}
            <div className="flex items-center gap-2">
              {FEATURED.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i, i > current ? 'next' : 'prev')}
                  aria-label={`Go to slide ${i + 1}`}
                  className="transition-all duration-300 rounded-full"
                  style={{
                    width: i === current ? '28px' : '8px',
                    height: '8px',
                    background: i === current ? dest.tagColor : 'rgba(255,255,255,0.4)',
                  }}
                />
              ))}
            </div>

            {/* Prev / Next thumbnails */}
            <div className="hidden sm:flex items-center gap-3">
              {/* Prev peek */}
              <button
                id="carousel-prev"
                onClick={prev}
                className="group flex items-center gap-3 bg-white/10 border border-white/20 rounded-2xl px-3 py-2 hover:bg-white/25 transition-all backdrop-blur-sm"
                aria-label="Previous destination"
              >
                <ChevronLeft className="h-5 w-5 text-white flex-shrink-0" />
                <div className="flex items-center gap-2">
                  <img
                    src={sizedImage(prevDest.image, 112)}
                    alt={prevDest.name}
                    className="h-9 w-14 object-cover rounded-lg"
                  />
                  <div className="text-left">
                    <div className="text-white/50 text-[9px] uppercase tracking-wider font-bold">Previous</div>
                    <div className="text-white text-xs font-bold leading-none">{prevDest.name}</div>
                  </div>
                </div>
              </button>

              {/* Next peek */}
              <button
                id="carousel-next"
                onClick={next}
                className="group flex items-center gap-3 bg-white/10 border border-white/20 rounded-2xl px-3 py-2 hover:bg-white/25 transition-all backdrop-blur-sm"
                aria-label="Next destination"
              >
                <div className="flex items-center gap-2">
                  <div className="text-right">
                    <div className="text-white/50 text-[9px] uppercase tracking-wider font-bold">Next</div>
                    <div className="text-white text-xs font-bold leading-none">{nextDest.name}</div>
                  </div>
                  <img
                    src={sizedImage(nextDest.image, 112)}
                    alt={nextDest.name}
                    className="h-9 w-14 object-cover rounded-lg"
                  />
                </div>
                <ChevronRight className="h-5 w-5 text-white flex-shrink-0" />
              </button>
            </div>

            {/* Mobile arrows only */}
            <div className="flex sm:hidden items-center gap-3">
              <button
                onClick={prev}
                className="h-11 w-11 flex items-center justify-center rounded-full bg-white/15 border border-white/25 text-white hover:bg-white/30 transition-all backdrop-blur-sm"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                onClick={next}
                className="h-11 w-11 flex items-center justify-center rounded-full bg-white/15 border border-white/25 text-white hover:bg-white/30 transition-all backdrop-blur-sm"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Progress bar */}
        {!isPaused && (
          <div className="absolute bottom-0 left-0 right-0 z-20 h-[3px] bg-white/15">
            <div
              key={current + '-progress'}
              className="h-full rounded-full"
              style={{
                background: dest.tagColor,
                animation: `progressBar ${AUTO_INTERVAL}ms linear`,
              }}
            />
          </div>
        )}
      </div>

      {/* ── Thumbnail Strip below hero ── */}
      <div className="bg-[#0f0f1a] py-4 px-4 sm:px-10 lg:px-16">
        <div className="flex items-center gap-3 overflow-x-auto scrollbar-hide">
          {FEATURED.map((d, i) => (
            <button
              key={d.id}
              onClick={() => goTo(i, i > current ? 'next' : 'prev')}
              className={`flex-shrink-0 group relative rounded-xl overflow-hidden transition-all duration-300 ${
                i === current
                  ? 'ring-2 scale-105 shadow-lg'
                  : 'opacity-50 hover:opacity-80 hover:scale-102'
              }`}
              style={{ ringColor: d.tagColor, outlineColor: i === current ? d.tagColor : 'transparent', outline: i === current ? `2px solid ${d.tagColor}` : 'none', outlineOffset: '2px' }}
              aria-label={`Switch to ${d.name}`}
            >
              <img
                src={sizedImage(d.image, 192)}
                alt={d.name}
                loading="lazy"
                className="h-14 w-20 sm:w-24 object-cover"
              />
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-all" />
              <div className="absolute bottom-1 left-1 right-1">
                <div className="text-white text-[9px] font-extrabold leading-none drop-shadow truncate">{d.name}</div>
              </div>
            </button>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes progressBar {
          from { width: 0%; }
          to   { width: 100%; }
        }
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </section>
  );
}
