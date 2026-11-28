export default [
  {
    slug: 'box-whisker-comparison',
    title: 'Box-and-whisker comparison',
    summary: 'Compare the spread, median, and observed outliers of several groups on the same numeric scale.',
    supportFiles: ['box-whisker-comparison-model.ts'],
    wide: true,
    fixture: {
      unit: 'ms',
      groups: [
        { label: 'Baseline', samples: [0, 70, 76, 82, 84, 91, 96, 100, 107, 115, 142, 194, 194] },
        { label: 'Candidate', samples: [34, 46, 48, 50, 51, 55, 57, 58, 59, 61, 65, 71, 86, null] },
        { label: 'Cold start', samples: [76, 89, 107, 114, 125, 134, 144, 156, 172, 185] },
        { label: 'Pilot', samples: [null, null] },
      ],
    },
  },
  {
    slug: 'activity-calendar',
    title: 'Activity calendar',
    summary: 'Scan a full UTC year of daily counts, with measured zero and unrecorded days clearly marked.',
    supportFiles: ['activity-calendar-model.ts'],
    wide: true,
    fixture: {
      year: 2026,
      unit: 'Deploys',
      days: Array.from({ length: 365 }, (_, index) => {
        const day = new Date(Date.UTC(2026, 0, index + 1));
        const weekend = day.getUTCDay() === 0 || day.getUTCDay() === 6;
        const count =
          index % 17 === 6 || (index >= 224 && index < 232)
            ? null
            : weekend
              ? 0
              : (index * 7 + Math.floor(index / 5) * 3) % 10;
        return { date: day.toISOString().slice(0, 10), count };
      }),
    },
  },
  {
    slug: 'kpi-shift',
    title: 'KPI shift',
    summary: 'Read a current value against the prior period, with a signed change and an explicit missing state.',
    fixture: { metric: 'Median response', unit: 'ms', current: 82, previous: 105 },
  },
  {
    slug: 'retention-cohorts',
    title: 'Retention cohorts',
    summary: 'Compare retention across signup weeks without rendering an unmeasured week as zero.',
    fixture: {
      periods: ['Week 0', 'Week 1', 'Week 2', 'Week 3'],
      cohorts: [
        { label: 'Oct 05', values: [100, 71, 58, 55] },
        { label: 'Oct 12', values: [100, 76, 63, null] },
        { label: 'Oct 19', values: [100, 82, null, null] },
        { label: 'Pilot', values: [100, 0, null, null] },
      ],
    },
  },
  {
    slug: 'conversion-funnel-steps',
    title: 'Conversion funnel',
    summary: 'See ordered conversion stages and the share that reaches the final stage.',
    fixture: {
      unit: 'sessions',
      steps: [
        { label: 'Visited', count: 1200 },
        { label: 'Viewed plan', count: 535 },
        { label: 'Started trial', count: 212 },
        { label: 'Activated', count: 148 },
      ],
    },
  },
  {
    slug: 'window-comparison',
    title: 'Window comparison',
    summary: 'Inspect matched measurements for two windows with a difference for each reported pair.',
    fixture: {
      baseline: 'Baseline',
      candidate: 'Candidate',
      unit: 'ms',
      rows: [
        { label: 'Median', baseline: 82, candidate: 66 },
        { label: 'p95', baseline: 143, candidate: 117 },
        { label: 'Queue', baseline: 0, candidate: 0 },
        { label: 'Cold start', baseline: null, candidate: 305 },
      ],
    },
  },
  {
    slug: 'channel-mix',
    title: 'Channel mix',
    summary: 'A compact share strip paired with exact counts and percentages, including measured zero.',
    fixture: {
      unit: 'sessions',
      channels: [
        { label: 'Documentation', count: 610 },
        { label: 'Direct', count: 250 },
        { label: 'Referrals', count: 140 },
        { label: 'Campaigns', count: 0 },
      ],
    },
  },
  {
    slug: 'coverage-matrix',
    title: 'Field coverage',
    summary: 'See the available share and distinguish missing values from fields that were not checked.',
    fixture: {
      fields: [
        { name: 'source', state: 'present' },
        { name: 'event_time', state: 'present' },
        { name: 'country', state: 'missing' },
        { name: 'campaign', state: 'not checked' },
        { name: 'session_id', state: 'present' },
      ],
    },
  },
  {
    slug: 'sample-distribution',
    title: 'Sample distribution',
    summary: 'Read sample size and bounds, then open the histogram data to inspect exact bin counts.',
    fixture: {
      unit: 'ms',
      samples: [0, 14, 20, 27, 29, 34, 34, 36, 38, 40, 41, 42, 42, 44, 46, 50, 62, 72, 88, 110, null],
    },
  },
  {
    slug: 'forecast-band',
    title: 'Forecast range',
    summary: 'Show a forecast point within its caller-provided lower and upper bounds.',
    fixture: { period: 'Week of Nov 30', unit: 'sessions', low: 840, estimate: 1070, high: 1330 },
  },
  {
    slug: 'anomaly-review',
    title: 'Anomaly review',
    summary: 'Compare measured values to a supplied range, then open each observation to inspect the evidence.',
    fixture: {
      unit: 'ms',
      observations: [
        {
          label: 'Gateway / p95',
          observed: 158,
          lower: 70,
          upper: 120,
          note: 'Compare with the previous release window.',
        },
        { label: 'Retry delay', observed: 0, lower: 0, upper: 20 },
        { label: 'Worker / p95', observed: null, lower: 40, upper: 100, note: 'No sample for the selected period.' },
      ],
    },
  },
  {
    slug: 'source-reconciliation',
    title: 'Source reconciliation',
    summary: 'Match counts across two sources by key without treating missing rows as zero.',
    fixture: {
      leftLabel: 'Warehouse',
      rightLabel: 'Export',
      left: [
        { key: 'Visits', count: 920 },
        { key: 'Trials', count: 154 },
        { key: 'Refunds', count: 0 },
      ],
      right: [
        { key: 'Visits', count: 920 },
        { key: 'Trials', count: 149 },
        { key: 'Refunds', count: 0 },
        { key: 'Adjustments', count: 4 },
      ],
    },
  },
];
