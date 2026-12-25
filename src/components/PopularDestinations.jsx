import React, { useRef } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { convertAndFormat } from '../utils/currency';
import { sizedImage } from '../utils/image';
import { tilt } from '../utils/tilt';
import { findDestinationById } from '../data';
import { destinationDirections } from '../utils/directions';
import DirectionsLink from './DirectionsLink';

/* ── Hand-picked world-famous destinations ── */
const POPULAR = [
  { id: 'france-paris', name: 'Paris', tagline: 'City of Light & Love', priceUSD: 480,
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1400&q=85' },
  { id: 'egypt-cairo', name: 'Egypt', tagline: 'Unravel Ancient Mysteries', priceUSD: 370,
    image: 'https://images.unsplash.com/photo-1568322445389-f64ac2515020?auto=format&fit=crop&w=1400&q=85' },
  { id: 'india-jaipur', name: 'Jaipur', tagline: 'The Jewel of Rajasthan', priceUSD: 95,
    image: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1400&q=85' },
  { id: 'maldives', name: 'Maldives', tagline: 'The Last Paradise on Earth', priceUSD: 650,
    image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1400&q=85' },
  { id: 'greece-santorini', name: 'Santorini', tagline: 'Most Dramatic Sunset in Europe', priceUSD: 380,
    image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1400&q=85' },
  { id: 'peru-machu-picchu', name: 'Machu Picchu', tagline: 'The Lost City of the Incas', priceUSD: 280,
    image: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=1400&q=85' },
  { id: 'uae-dubai', name: 'Dubai', tagline: 'Where the Future is Already Here', priceUSD: 350,
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1400&q=85' },
];

export default function PopularDestinations({ onExplore, selectedCurrency }) {
  const rail = useRef(null);
  const scroll = (direction) => rail.current.scrollBy({ left: direction * rail.current.clientWidth * 0.8, behavior: 'smooth' });

  return (
    <section className="container pt-16 sm:pt-24">
      <div className="mb-2 flex items-end justify-between gap-4">
        <h2 className="title-section">Popular right now</h2>
        <div className="hidden gap-2 sm:flex">
          <button onClick={() => scroll(-1)} aria-label="Show previous destinations" className="btn-icon border border-line-strong hover:bg-sea hover:text-white">
            <ArrowLeft className="h-5 w-5" />
          </button>
          <button onClick={() => scroll(1)} aria-label="Show more popular destinations" className="btn-icon border border-line-strong hover:bg-sea hover:text-white">
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div ref={rail} className="rail -mx-5 flex snap-x scroll-pl-5 gap-[18px] px-5 py-5 lg:mx-0 lg:scroll-pl-0 lg:px-0">
        {POPULAR.map(dest => (
          <div key={dest.id} className="coverflow relative h-[400px] w-[270px] flex-none snap-center lg:w-[calc((100%-54px)/4)] lg:snap-start">
          <button
            onClick={() => onExplore(dest.id)}
            data-card
            {...tilt}
            className="group h-full w-full text-left text-white"
          >
            <span className="tilt relative block h-full rounded-[18px]">
            <span data-card-photo className="absolute inset-0 overflow-hidden rounded-[18px] bg-sea">
            <img
              src={sizedImage(dest.image, 700)}
              alt=""
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <span className="absolute inset-0 bg-gradient-to-b from-transparent from-35% to-sea-dark/95" />
            <span className="tilt-shine" />
            </span>
            <span className="tilt-front absolute inset-x-5 bottom-5 block">
              <span className="block font-display text-[34px] leading-tight">{dest.name}</span>
              <span className="mt-1 block">{dest.tagline}</span>
              <span className="mt-3.5 block border-t border-white/40 pt-3 font-semibold">
                From {convertAndFormat(dest.priceUSD, selectedCurrency)} a person
              </span>
            </span>
            </span>
          </button>
          <DirectionsLink {...destinationDirections(findDestinationById(dest.id))} className="absolute right-3.5 top-3.5" />
          </div>
        ))}
      </div>
    </section>
  );
}
