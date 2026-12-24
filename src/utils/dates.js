/**
 * Calendar-day helpers. Trip dates are plain "YYYY-MM-DD" strings with no time or
 * time zone; arithmetic runs in UTC so daylight-saving changes can't shift a day.
 */
export const MIN_DAYS = 1;
export const MAX_DAYS = 14;

const DAY_MS = 86400000;

export const clampDays = (n) => Math.min(MAX_DAYS, Math.max(MIN_DAYS, n));

const toUTC = (iso) => new Date(`${iso}T00:00:00Z`);

export function isValidISODate(iso) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso || '')) return false;
  const d = toUTC(iso);
  // The round trip rejects dates that roll over, such as 2027-02-30
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === iso;
}

/** Today on the user's own calendar (not UTC's) */
export function todayISO() {
  const now = new Date();
  return new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())).toISOString().slice(0, 10);
}

export const addDays = (iso, n) =>
  new Date(toUTC(iso).getTime() + n * DAY_MS).toISOString().slice(0, 10);

export const daysBetween = (from, to) => Math.round((toUTC(to) - toUTC(from)) / DAY_MS);

const format = (iso, options) => toUTC(iso).toLocaleDateString('en-GB', { ...options, timeZone: 'UTC' });

/** "Thu, 24 Dec" */
export const formatDay = (iso) => format(iso, { weekday: 'short', day: 'numeric', month: 'short' });

/** "Thursday, 24 December 2026" */
export const formatLongDay = (iso) =>
  format(iso, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

/** "24 Dec – 27 Dec 2026" */
export function formatRange(start, days) {
  const last = format(addDays(start, days - 1), { day: 'numeric', month: 'short', year: 'numeric' });
  return days === 1 ? last : `${format(start, { day: 'numeric', month: 'short' })} – ${last}`;
}
