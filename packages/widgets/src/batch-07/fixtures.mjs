export default [
  {
    slug: 'milestone-dependency-map',
    title: 'Milestone dependency map',
    summary: 'Show parallel work converging at one release milestone.',
    fixture: {
      nodes: [
        { id: 'brief', label: 'Freeze brief', detail: '01 / input' },
        { id: 'docs', label: 'Draft docs', detail: 'Documentation' },
        { id: 'checks', label: 'Verify build', detail: 'Engineering' },
        { id: 'ship', label: 'Release ready', detail: '03 / checkpoint' },
      ],
      edges: [
        { from: 'brief', to: 'docs' },
        { from: 'brief', to: 'checks' },
        { from: 'docs', to: 'ship' },
        { from: 'checks', to: 'ship' },
      ],
      note: 'Both checks are prerequisites. Sequence is illustrated, not scheduled.',
    },
  },
  {
    slug: 'delivery-lanes',
    title: 'Delivery lanes',
    summary: 'See where work is queued, moving, or waiting for review.',
    fixture: {
      lanes: [
        { label: 'Queued', cards: [{ title: 'Index glossary', owner: 'Docs' }] },
        {
          label: 'Active',
          cards: [
            { title: 'Update fixtures', owner: 'Platform' },
            { title: 'Check labels', owner: 'Design' },
          ],
        },
        { label: 'Review', cards: [] },
        { label: 'Done', cards: [{ title: 'Build preview', owner: 'Release' }] },
      ],
    },
  },
  {
    slug: 'load-heatmap-panel',
    title: 'Load heatmap',
    summary: 'Compare load at a glance without conflating no reading with zero.',
    fixture: {
      unit: 'requests',
      columns: ['00:00', '06:00', '12:00', '18:00'],
      rows: [
        { label: 'West', values: [8, 12, 48, 31] },
        { label: 'Central', values: [0, 19, 35, 20] },
        { label: 'East', values: [null, 29, 61, 22] },
      ],
    },
  },
  {
    slug: 'latency-distribution-panel',
    title: 'Latency distribution',
    summary: 'See where samples cluster and inspect the counts per range.',
    fixture: { bins: 5, samples: [10, 11, 12, 14, 15, 16, 16, 18, 18, 22, 25, 31, 41, 57, 65] },
  },
  {
    slug: 'scope-change-waterfall',
    title: 'Scope change waterfall',
    summary: 'See which additions and removals drove a running total.',
    fixture: {
      unit: 'tasks',
      changes: [
        { label: 'Initial scope', value: 12 },
        { label: 'Documentation', value: 5 },
        { label: 'Deferred work', value: -7 },
        { label: 'Review findings', value: 4 },
        { label: 'Duplicates', value: -2 },
      ],
    },
  },
];
