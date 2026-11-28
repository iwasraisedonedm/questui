/** @param {{ key: string; label: string; type?: 'text' | 'number' }[]} columns */
const records = (columns, cells) => ({
  columns,
  rows: cells.map((value, index) => ({ id: 'r' + index, cells: value })),
});

export const analyticsFixtures = {
  measurements: {
    unit: 'sessions',
    observations: [
      { label: 'Monday', value: 120 },
      { label: 'Tuesday', value: 0 },
      { label: 'Wednesday', value: null },
    ],
  },
  segments: records(
    [
      { key: 'source', label: 'Source' },
      { key: 'sessions', label: 'Sessions', type: 'number' },
    ],
    [
      { source: 'Documentation', sessions: 78 },
      { source: 'Referrals', sessions: 42 },
    ],
  ),
  quality: records(
    [
      { key: 'field', label: 'Field' },
      { key: 'finding', label: 'Finding' },
      { key: 'state', label: 'State' },
    ],
    [
      { field: 'channel', finding: 'Missing acquisition label', state: 'Review' },
      { field: 'event_time', finding: 'UTC recorded', state: 'Ready' },
    ],
  ),
  review: {
    steps: [
      { label: 'Confirm period', done: true },
      { label: 'Review absent observations', done: false },
      { label: 'Approve external report', done: false, locked: true },
    ],
  },
};
