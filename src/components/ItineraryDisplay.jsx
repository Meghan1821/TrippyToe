import React, { useState } from 'react';
import {
  Sparkles, Calendar, MapPin, Coffee, Utensils,
  Camera, GlassWater, ShoppingBag, Compass, Wallet, Scan
} from 'lucide-react';
import { convertAndFormat } from '../utils/currency';
import { sizedImage } from '../utils/image';
import { formatDay } from '../utils/dates';
import DayWeather from './DayWeather';

const IconMapper = ({ iconName, className }) => {
  const map = {
    'coffee': Coffee,
    'map-pin': MapPin,
    'utensils': Utensils,
    'camera': Camera,
    'glass-water': GlassWater,
    'shopping-bag': ShoppingBag,
    'compass': Compass
  };
  const IconComponent = map[iconName] || Compass;
  return <IconComponent className={className} />;
};

export default function ItineraryDisplay({ itinerary, destination, selectedCurrency, budgetUSD, days, forecast, arUrlFor, onViewAR }) {
  const [selectedDay, setSelectedDay] = useState(1);

  if (!itinerary) return null;

  // If the trip gets shorter (or a new trip loads), never point at a day that no longer exists
  const activeDay = Math.min(selectedDay, itinerary.days.length);
  const setActiveDay = setSelectedDay;
  const currentDay = itinerary.days.find((d) => d.dayNumber === activeDay);

  // Rough per-person trip total: daily spend from the planner + cheapest stay in the chosen tier
  const tierHotels = destination.hotels?.[itinerary.budgetTier] || destination.hotels?.midRange || [];
  const nightly = tierHotels.length ? Math.min(...tierHotels.map(h => h.pricePerNight)) : 0;
  const nights = Math.max(days - 1, 1);
  const tripTotalUSD = itinerary.estimatedCost + nightly * nights;
  const hasBudget = typeof budgetUSD === 'number' && budgetUSD > 0;
  const withinBudget = hasBudget && tripTotalUSD <= budgetUSD;

  return (
    <div className="flex flex-col gap-5 animate-slide-up">
      {/* Summary Header */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-md p-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-48 h-48 bg-orange-500/5 rounded-full blur-3xl pointer-events-none"></div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4 mb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-100 text-violet-500 border border-violet-200">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold font-heading text-[#1a1a2e]">{itinerary.title}</h2>
              <p className="text-xs text-violet-500 font-semibold">Expert-Curated Day-by-Day Itinerary</p>
            </div>
          </div>
          <span className="badge-budget flex items-center gap-1.5 font-bold whitespace-nowrap">
            <Wallet className="h-3.5 w-3.5" />
            {convertAndFormat(itinerary.estimatedCost, selectedCurrency)} / person
          </span>
        </div>

        <p className="text-slate-600 text-sm leading-relaxed">{itinerary.summary}</p>

        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
            <span className="block text-slate-400 font-bold uppercase tracking-wider text-[10px] mb-0.5">Est. trip total / person</span>
            <span className="text-base font-extrabold font-heading text-[#1a1a2e]">{convertAndFormat(tripTotalUSD, selectedCurrency)}</span>
            <span className="block text-slate-500 mt-0.5">
              {nights} {nights === 1 ? 'night' : 'nights'} stay from {convertAndFormat(nightly, selectedCurrency)} + daily spend
            </span>
          </div>
          {hasBudget && (
            <div className={`rounded-xl border p-3 ${withinBudget ? 'bg-emerald-50 border-emerald-200' : 'bg-rose-50 border-rose-200'}`}>
              <span className="block text-slate-400 font-bold uppercase tracking-wider text-[10px] mb-0.5">Your budget</span>
              <span className="text-base font-extrabold font-heading text-[#1a1a2e]">{convertAndFormat(budgetUSD, selectedCurrency)}</span>
              <span className={`block mt-0.5 font-semibold ${withinBudget ? 'text-emerald-600' : 'text-rose-600'}`}>
                {withinBudget
                  ? `✓ ${convertAndFormat(budgetUSD - tripTotalUSD, selectedCurrency)} to spare`
                  : `${convertAndFormat(tripTotalUSD - budgetUSD, selectedCurrency)} over — try fewer days or a lower tier`}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Day Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
        {itinerary.days.map((day) => (
          <button
            key={day.dayNumber}
            onClick={() => setActiveDay(day.dayNumber)}
            className={`py-2.5 px-5 rounded-xl font-heading font-extrabold text-sm border transition-all flex-shrink-0 flex items-center gap-2 ${
              activeDay === day.dayNumber
                ? 'bg-orange-500 border-orange-500 text-white shadow-md'
                : 'bg-white border-slate-200 text-slate-500 hover:text-[#1a1a2e] hover:border-slate-300'
            }`}
          >
            <Calendar className="h-4 w-4" />
            <span className="text-left leading-tight">
              Day {day.dayNumber}
              {day.date && <span className="block text-[11px] font-semibold opacity-90">{formatDay(day.date)}</span>}
            </span>
          </button>
        ))}
      </div>

      {currentDay.date && (
        <DayWeather day={currentDay} forecast={forecast} bestTime={destination.bestTime} />
      )}

      {/* Timeline */}
      <div className="relative border-l-2 border-orange-200 ml-4 pl-8 py-2 flex flex-col gap-6">
        {currentDay.activities.map((activity, index) => {
            const matchedPlace = activity.placeId
              ? destination.places.find(p => p.id === activity.placeId)
              : null;

            return (
              <div key={index} className="relative group">
                {/* Timeline dot */}
                <div className="absolute -left-[45px] top-2 flex h-8 w-8 items-center justify-center rounded-full bg-white border-2 border-orange-300 text-orange-500 group-hover:border-orange-500 group-hover:bg-orange-50 transition-all shadow-sm">
                  <IconMapper iconName={activity.icon} className="h-4 w-4" />
                </div>

                {/* Activity card */}
                <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm hover-card">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-2">
                    <div>
                      <span className="text-xs font-bold text-slate-400 block mb-1">⏰ {activity.time}</span>
                      <h4 className="text-base font-extrabold font-heading text-[#1a1a2e] flex items-center gap-2 flex-wrap">
                        {activity.title}
                      </h4>
                    </div>
                    <span className="text-[10px] font-bold px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-200 text-slate-500 self-start whitespace-nowrap flex-shrink-0">
                      Est: {activity.cost}
                    </span>
                  </div>

                  <p className="text-slate-600 text-sm leading-relaxed mb-4">{activity.description}</p>

                  {/* Matched place photo card */}
                  {matchedPlace && (
                    <div className="flex flex-col sm:flex-row items-center gap-4 bg-slate-50 border border-slate-200 p-3.5 rounded-xl">
                      <img
                        src={sizedImage(matchedPlace.image, 256)}
                        alt={matchedPlace.name}
                        loading="lazy"
                        className="h-20 w-32 rounded-lg object-cover border border-slate-200 shadow-sm flex-shrink-0"
                      />
                      <div className="flex-1 text-center sm:text-left min-w-0">
                        <h5 className="text-sm font-extrabold text-[#1a1a2e] font-heading">{matchedPlace.name}</h5>
                        <p className="text-[11px] text-slate-500 line-clamp-2 mt-0.5 leading-relaxed">{matchedPlace.description}</p>
                      </div>
                      {activity.hasAR && (
                        <a
                          href={arUrlFor(matchedPlace)}
                          onClick={(e) => {
                            if (e.ctrlKey || e.metaKey || e.shiftKey) return; // let the browser open a new tab
                            e.preventDefault();
                            onViewAR(matchedPlace);
                          }}
                          aria-label={`View ${matchedPlace.name} in AR`}
                          className="flex min-h-[44px] items-center gap-1.5 whitespace-nowrap rounded-lg border border-cyan-200 bg-cyan-50 px-4 text-sm font-bold text-cyan-700 hover:border-cyan-400 hover:bg-cyan-100 transition-all flex-shrink-0 print:hidden"
                        >
                          <Scan className="h-4 w-4" /> View in AR
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
      </div>
    </div>
  );
}
