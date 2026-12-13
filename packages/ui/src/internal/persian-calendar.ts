import { isoDate, shiftDate } from './calendar';

/** Civil ISO dates stay in UTC; Intl supplies the corresponding Solar Hijri fields. */
export function persianCalendar() {
  if (!Intl.DateTimeFormat.supportedLocalesOf(['fa-IR']).length) return undefined;
  const numeric = new Intl.DateTimeFormat('en-u-ca-persian-nu-latn', { day: 'numeric', timeZone: 'UTC' });
  if (numeric.resolvedOptions().calendar !== 'persian') return undefined;
  const format = (options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat('fa-IR-u-ca-persian-nu-arabext', { ...options, timeZone: 'UTC' });
  const dayNumber = (date: Date) => Number(numeric.formatToParts(date).find((part) => part.type === 'day')?.value);
  const monthStart = (date: Date) => shiftDate(date, 1 - dayNumber(date));
  const nextMonth = (first: Date) => {
    // Ask the calendar when its next day 1 begins; Esfand is not always 30 days.
    for (let offset = 1; offset <= 31; offset++) {
      const candidate = shiftDate(first, offset);
      if (dayNumber(candidate) === 1) return candidate;
    }
    return null;
  };
  const monthTitle = format({ month: 'long', year: 'numeric' }),
    dayTitle = format({ dateStyle: 'full' });
  const dayText = format({ day: 'numeric' }),
    weekdayText = format({ weekday: 'short' }),
    weekdayTitle = format({ weekday: 'long' });
  const cells = (start: Date) => {
    const first = shiftDate(start, -((start.getUTCDay() + 1) % 7));
    const stop = nextMonth(start);
    return Array.from({ length: 42 }, (_, i) => {
      const date = shiftDate(first, i);
      return {
        date,
        key: isoDate(date),
        text: dayText.format(date),
        title: dayTitle.format(date),
        inMonth: date >= start && !!stop && date < stop,
      };
    });
  };
  return { monthStart, nextMonth, dayNumber, monthTitle, dayTitle, weekdayText, weekdayTitle, cells };
}
