export type ActivityCalendarData = {
  year: number;
  unit?: string;
  days: readonly { date: string; count: number | null }[];
};

type Day = {
  date: string;
  count: number | null;
  week: number;
  weekday: number;
  level: 'missing' | 'zero' | 'low' | 'medium' | 'high';
};
type Month = { index: number; week: number };
const dayMs = 86_400_000;
const isRecord = (value: unknown): value is Record<string, unknown> =>
  value !== null && typeof value === 'object' && !Array.isArray(value);

export function layoutActivityCalendar(input: unknown) {
  if (
    !isRecord(input) ||
    typeof input.year !== 'number' ||
    !Number.isInteger(input.year) ||
    input.year < 1 ||
    input.year > 9999
  )
    return null;
  const year = input.year;
  const prefix = String(year).padStart(4, '0');
  const start = Date.parse(prefix + '-01-01T00:00:00Z');
  const last = Date.parse(prefix + '-12-31T00:00:00Z');
  const dayCount = (last - start) / dayMs + 1;
  const leading = (new Date(start).getUTCDay() + 6) % 7;
  const entries = new Map<string, number | null>();
  let omitted = 0;
  for (const record of Array.isArray(input.days) ? input.days : []) {
    if (
      !isRecord(record) ||
      typeof record.date !== 'string' ||
      !/^\d{4}-\d{2}-\d{2}$/.test(record.date) ||
      !record.date.startsWith(prefix + '-') ||
      entries.has(record.date)
    ) {
      omitted++;
      continue;
    }
    const timestamp = Date.parse(record.date + 'T00:00:00Z');
    if (
      !Number.isFinite(timestamp) ||
      new Date(timestamp).toISOString().slice(0, 10) !== record.date ||
      (record.count !== null &&
        (typeof record.count !== 'number' || !Number.isSafeInteger(record.count) || record.count < 0))
    ) {
      omitted++;
      continue;
    }
    entries.set(record.date, record.count);
  }

  const days: Day[] = [];
  const months: Month[] = [];
  let active = 0;
  let zero = 0;
  for (let index = 0; index < dayCount; index++) {
    const day = new Date(start + index * dayMs);
    const date = day.toISOString().slice(0, 10);
    const week = Math.floor((leading + index) / 7);
    const weekday = (leading + index) % 7;
    const count = entries.get(date) ?? null;
    if (day.getUTCDate() === 1) months.push({ index: day.getUTCMonth(), week });
    if (count === 0) zero++;
    if (count !== null && count > 0) active++;
    const level =
      count === null ? 'missing' : count === 0 ? 'zero' : count <= 2 ? 'low' : count <= 5 ? 'medium' : 'high';
    days.push({ date, count, level, week, weekday });
  }
  return {
    year,
    days,
    months,
    weeks: Math.ceil((leading + dayCount) / 7),
    active,
    zero,
    missing: dayCount - active - zero,
    omitted,
    unit: typeof input.unit === 'string' && input.unit.trim() ? input.unit.trim() : 'events',
  };
}
