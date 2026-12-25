import { dailySpendUSD } from '../data/dailySpend';

export const MAX_TRAVELLERS = 12;
const PER_ROOM = 2;

export const clampTravellers = (n) => Math.min(MAX_TRAVELLERS, Math.max(1, n));
export const roomsFor = (travellers) => Math.ceil(travellers / PER_ROOM);
export const nightsFor = (days) => Math.max(days - 1, 1);

export const count = (n, one, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

/**
 * What the whole group spends, in USD. `country` sets the daily spend. `ways` comes from waysThere, or is null while the
 * starting city or the destination's position isn't known: travel is then left out.
 */
export function tripCosts({ destination, days, budgetTier, travellers, country, ways }) {
  // The cheapest stay in the chosen style
  const hotels = destination.hotels?.[budgetTier] || destination.hotels?.midRange || [];
  const nightly = hotels.length ? Math.min(...hotels.map(h => h.pricePerNight)) : 0;
  const nights = nightsFor(days);
  const rooms = roomsFor(travellers);

  const stay = nightly * nights * rooms;
  const spend = dailySpendUSD(country, budgetTier) * days * travellers;
  const way = ways?.find(w => w.isCounted) || null;
  const total = stay + spend + (way?.groupUSD || 0);
  return { nights, rooms, stay, spend, way, total, perPerson: total / travellers };
}
