import assert from 'node:assert/strict';
import { test } from 'node:test';
import { layoutActivityCalendar } from '../../packages/widgets/src/batch-03/activity-calendar-model.ts';

test('the calendar includes leap days and correctly places a leap year spanning 54 Monday-first weeks', () => {
  const result = layoutActivityCalendar({ year: 2012, days: [{ date: '2012-02-29', count: 6 }] });
  assert.equal(result.days.length, 366);
  assert.equal(result.weeks, 54);
  assert.deepEqual(result.days[0], { date: '2012-01-01', count: null, level: 'missing', week: 0, weekday: 6 });
  assert.equal(result.days.find(({ date }) => date === '2012-02-29').level, 'high');
  assert.equal(result.days.at(-1).date, '2012-12-31');
  assert.equal(result.days.at(-1).week, 53);
  assert.equal(result.months.length, 12);
});

test('invalid inputs never turn into a measured zero and the first valid record wins', () => {
  const result = layoutActivityCalendar({
    year: 2026,
    days: [
      { date: '2026-01-01', count: -1 },
      { date: '2026-01-01', count: 0 },
      { date: '2026-01-01', count: 4 },
      { date: '2026-01-02', count: null },
      { date: '2026-01-03', count: 2 },
      { date: '2026-01-04', count: 5 },
      { date: '2026-02-29', count: 8 },
      { date: '2027-01-01', count: 8 },
    ],
  });
  assert.deepEqual(
    result.days.slice(0, 4).map(({ level }) => level),
    ['zero', 'missing', 'low', 'medium'],
  );
  assert.equal(result.omitted, 4);
  assert.equal(result.active, 2);
  assert.equal(result.zero, 1);
  assert.equal(result.missing, 362);
  assert.equal(layoutActivityCalendar({ year: 0, days: [] }), null);
  assert.equal(layoutActivityCalendar({ year: 42, days: [] }).days[0].date, '0042-01-01');
});
