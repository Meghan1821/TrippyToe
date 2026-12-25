import React from 'react';
import { Star } from 'lucide-react';
import { convertAndFormat } from '../utils/currency';
import { sizedImage } from '../utils/image';
import { count, nightsFor, roomsFor } from '../utils/costs';

export default function HotelSuggestions({ destination, budgetTier, days, travellers, selectedCurrency }) {
  const hotels = destination.hotels[budgetTier] || destination.hotels.midRange;

  const nights = nightsFor(days);
  const rooms = roomsFor(travellers);

  return (
    <section id="stay" className="scroll-mt-20">
      <h2 className="title-aside mb-4">Where to stay</h2>

      <div className="flex flex-col gap-4">
        {hotels.map((hotel) => (
          <article key={hotel.name} className="rise-in overflow-hidden rounded-[18px] bg-sea text-white print:border print:border-line print:bg-white print:text-ink">
            <img
              src={sizedImage(hotel.image, 800)}
              alt=""
              loading="lazy"
              decoding="async"
              className="aspect-[16/9] w-full bg-sea-pale object-cover print:hidden"
            />
            <div className="p-5">
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-xl font-bold leading-snug">{hotel.name}</h3>
                <span className="flex flex-none items-center gap-1 font-bold leading-7">
                  <Star className="h-4 w-4 fill-apricot text-apricot" aria-hidden="true" />
                  <span className="sr-only">Rated </span>{hotel.rating}
                </span>
              </div>
              <p className="mt-1.5 text-sea-pale print:text-muted">{hotel.features.join(' · ')}</p>
              <p className="mt-4 border-t border-sea-line pt-3.5 text-xl font-bold">
                {convertAndFormat(hotel.pricePerNight, selectedCurrency)}
                <span className="text-base font-normal text-sea-pale print:text-muted"> a night</span>
              </p>
              {nights * rooms > 1 && (
                <p className="mt-1 text-sea-pale print:text-muted">
                  {convertAndFormat(hotel.pricePerNight * nights * rooms, selectedCurrency)} for {count(rooms, 'room')}, {count(nights, 'night')}
                </p>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
