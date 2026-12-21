import React from 'react';
import { Star, CheckCircle, BedDouble } from 'lucide-react';
import { convertAndFormat } from '../utils/currency';
import { sizedImage } from '../utils/image';

export default function HotelSuggestions({ destination, budgetTier, selectedCurrency }) {
  const hotelList = destination.hotels[budgetTier] || destination.hotels.midRange;

  const budgetLabel = {
    budget: 'Eco / Budget Stays',
    midRange: 'Mid-Range Boutique',
    luxury: 'Premium & Luxury Hotels'
  }[budgetTier];

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-md p-6 animate-slide-up">
      <div className="flex items-center gap-3 mb-5">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-100 text-orange-500 border border-orange-200">
          <BedDouble className="h-5 w-5" />
        </div>
        <div>
          <h3 className="text-lg font-bold font-heading text-[#1a1a2e]">Lodging Recommendations</h3>
          <p className="text-xs text-orange-500 font-semibold uppercase tracking-wider">{budgetLabel}</p>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        {hotelList.map((hotel, idx) => (
          <div
            key={idx}
            className="group flex flex-col sm:flex-row items-stretch bg-slate-50 border border-slate-200 rounded-xl overflow-hidden hover-card"
          >
            {/* Hotel Image */}
            <div className="h-40 sm:h-auto sm:w-36 relative flex-shrink-0 bg-slate-200">
              <img
                src={sizedImage(hotel.image, 300)}
                alt={hotel.name}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>

            {/* Hotel Details */}
            <div className="flex-1 p-4 flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h4 className="font-extrabold text-sm text-[#1a1a2e] font-heading group-hover:text-orange-500 transition-colors leading-snug">
                    {hotel.name}
                  </h4>
                  <div className="flex items-center gap-1 text-[11px] font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-lg border border-amber-200 whitespace-nowrap flex-shrink-0">
                    <Star className="h-3.5 w-3.5 fill-amber-500 text-transparent" /> {hotel.rating}
                  </div>
                </div>

                {/* Features */}
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {hotel.features.map((feat, fIdx) => (
                    <span
                      key={fIdx}
                      className="text-[10px] text-slate-600 bg-white px-2.5 py-1 rounded-lg border border-slate-200 flex items-center gap-1 font-medium"
                    >
                      <CheckCircle className="h-3 w-3 text-emerald-500 flex-shrink-0" /> {feat}
                    </span>
                  ))}
                </div>
              </div>

              {/* Price Row */}
              <div className="flex items-center justify-between border-t border-slate-100 pt-3">
                <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Per Night</span>
                <span className="text-base font-extrabold font-heading text-[#1a1a2e]">
                  {convertAndFormat(hotel.pricePerNight, selectedCurrency)}
                  <span className="text-xs text-slate-400 font-normal"> / night</span>
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
