/** Times of day as minutes after midnight, and as the page shows them: "3:15 pm" */
export function toMinutes(clock) {
  const [, h, m, half] = clock.match(/^(\d+):(\d+) (am|pm)$/);
  return (Number(h) % 12 + (half === 'pm' ? 12 : 0)) * 60 + Number(m);
}

export const toClock = (minutes) =>
  `${Math.floor(minutes / 60) % 12 || 12}:${String(minutes % 60).padStart(2, '0')} ${minutes < 720 ? 'am' : 'pm'}`;
