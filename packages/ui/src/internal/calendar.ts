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
  const d = new Date(value + 'T00:00:00Z');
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
export function dateLabel(d: Date, options: Intl.DateTimeFormatOptions = { dateStyle: 'full' }) {
  return new Intl.DateTimeFormat('en-US', { ...options, timeZone: 'UTC' }).format(d);
}
export function eventsOn(events: CalendarEvent[], date: string) {
  return events.filter((e) => e.date === date).sort((a, b) => (a.start ?? '').localeCompare(b.start ?? ''));
}
