export type CalendarEvent = {
  id: string;
  date: string;
  title: string;
  start?: string;
  end?: string;
  href?: string;
  description?: string;
};
export function parseDate(value: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const [, yearValue, monthValue, dayValue] = value.match(/^(\d{4})-(\d{2})-(\d{2})$/) ?? [];
  if (!yearValue || !monthValue || !dayValue) return null;
  const year = Number(yearValue);
  const month = Number(monthValue);
  const day = Number(dayValue);
  const d = new Date(0);
  d.setUTCFullYear(year, month - 1, day);
  return Number.isFinite(d.getTime()) && d.toISOString().slice(0, 10) === value ? d : null;
}
export const isoDate = (d: Date) => d.toISOString().slice(0, 10);
export function shiftDate(d: Date, days: number) {
  const next = new Date(d);
  next.setUTCDate(next.getUTCDate() + days);
  return next;
}
export function monthStart(d: Date) {
  const next = new Date(d);
  next.setUTCDate(1);
  return next;
}
export function weekStart(d: Date, firstDay: 0 | 1) {
  return shiftDate(d, -((d.getUTCDay() - firstDay + 7) % 7));
}
export function calendarWeekNumber(start: Date, firstDay: 0 | 1) {
  // US weeks use the Saturday's year; ISO weeks use the Thursday's year.
  const reference = shiftDate(start, firstDay === 1 ? 3 : 6);
  const january = new Date(reference);
  january.setUTCMonth(0, firstDay === 1 ? 4 : 1);
  return Math.round((start.getTime() - weekStart(january, firstDay).getTime()) / 604800000) + 1;
}
export function dateLabel(d: Date, options: Intl.DateTimeFormatOptions = { dateStyle: 'full' }) {
  return new Intl.DateTimeFormat('en-US', { ...options, timeZone: 'UTC' }).format(d);
}
export function eventsOn(events: CalendarEvent[], date: string) {
  return events.filter((e) => e.date === date).sort((a, b) => (a.start ?? '').localeCompare(b.start ?? ''));
}
