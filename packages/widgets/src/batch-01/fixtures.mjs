const periods = (statuses) => statuses.map((status, i) => ({ label: 'Nov ' + (19 + i), status }));
const atMinute = (minute) => Date.UTC(2026, 10, 28, 7, minute);
export default [
  {
    slug: 'incident-replay',
    title: 'Incident replay',
    summary: 'Compare deploys, alerts, P95 latency, and error rate on a shared UTC window.',
    supportFiles: ['incident-replay-model.ts'],
    wide: true,
    fixture: {
      incidentId: 'Example INC-014',
      window: { startMs: atMinute(0), endMs: atMinute(20) },
      events: [
        { id: 'release', atMs: atMinute(4), label: 'Gateway release 2.4.1', kind: 'deploy' },
        { id: 'alert', atMs: atMinute(7), label: 'Latency threshold exceeded', kind: 'alert' },
        { id: 'rollback', atMs: atMinute(12), label: 'Gateway rollback to 2.4.0', kind: 'deploy' },
        { id: 'clear', atMs: atMinute(17), label: 'Latency alert cleared', kind: 'alert' },
      ],
      samples: [
        [0, 85, 0],
        [2, 90, 0],
        [4, 115, 0.2],
        [6, 380, 2.1],
        [8, 740, 6.4],
        [10, null, null],
        [12, 550, 4.8],
        [14, 310, 2],
        [16, 140, 0.6],
        [18, 95, 0],
        [20, 85, 0],
      ].map(([minute, latencyP95Ms, errorRatePct]) => ({ atMs: atMinute(minute), latencyP95Ms, errorRatePct })),
    },
  },
  {
    slug: 'service-health-panel',
    title: 'Service Health',
    summary: 'Read recorded checks, then expand their dependency map.',
    fixture: {
      checks: [
        {
          name: 'Gateway',
          checks: [
            { label: 'HTTP', status: 'pass' },
            { label: 'TLS', status: 'pass' },
          ],
        },
        {
          name: 'Queue worker',
          checks: [
            { label: 'HTTP', status: 'unknown' },
            { label: 'TLS', status: 'fail' },
          ],
        },
      ],
      nodes: [
        { id: 'gateway', name: 'Gateway', status: 'Healthy' },
        { id: 'queue', name: 'Queue worker', status: 'Degraded' },
      ],
      links: [{ from: 'gateway', to: 'queue' }],
      capturedAt: '2026-11-28T07:20:00Z',
    },
  },
  {
    slug: 'incident-feed-panel',
    title: 'Incident Feed',
    summary: 'Review an incident and the sequence of operator observations.',
    fixture: {
      id: 'INC-014',
      state: 'monitoring',
      events: [
        {
          time: '07:14 UTC',
          title: 'Queue delay observed',
          severity: 'WARN',
          detail: 'Retries exceeded the reporting limit.',
        },
        { time: '07:18 UTC', title: 'Processing resumed', detail: 'New work cleared, with follow-up still pending.' },
      ],
    },
  },
  {
    slug: 'capacity-headroom',
    title: 'Capacity Headroom',
    summary: 'Compare resource budgets and flag actual oversubscription.',
    fixture: {
      pool: 'Worker pool / west',
      resources: [
        { label: 'Memory', used: 14, capacity: 24, unit: 'GiB' },
        { label: 'Worker slots', used: 9, capacity: 8, unit: 'slots' },
        { label: 'Storage', used: 68, capacity: 160, unit: 'GiB' },
      ],
    },
  },
  {
    slug: 'error-budget-strip',
    title: 'SLO Error Budget',
    summary: 'See how much of a failure allowance remains in this window.',
    fixture: { window: 'Rolling 7 days', allowance: 100, spent: 24 },
  },
  {
    slug: 'latency-percentile-panel',
    title: 'Latency Percentiles',
    summary: 'Compare measured percentiles without turning gaps into zero.',
    fixture: {
      sample: 'HTTP round trips · 1,400 requests',
      percentiles: [
        { label: 'p50', ms: 18 },
        { label: 'p90', ms: 42 },
        { label: 'p95', ms: 78 },
        { label: 'p99', ms: null },
      ],
    },
  },
  {
    slug: 'backup-recovery-card',
    title: 'Backup Recovery',
    summary: 'Distinguish a saved backup from a tested restore.',
    fixture: {
      snapshot: 'archive-052',
      restoredAt: '2026-11-28 04:30 UTC',
      check: 'verified',
      evidence: 'The sample manifest and restored file counts matched in the isolated exercise.',
    },
  },
  {
    slug: 'regional-uptime-panel',
    title: 'Regional Uptime',
    summary: 'Compare availability periods while keeping unknown days visible.',
    fixture: {
      window: 'Nov 19 to 28',
      regions: [
        { name: 'US West', periods: periods(['up', 'up', 'up', 'down', 'up', 'up', 'up', 'up', 'up', 'up']) },
        {
          name: 'EU Central',
          periods: periods(['up', 'up', 'up', 'up', 'unknown', 'degraded', 'up', 'up', 'up', 'up']),
        },
      ],
    },
  },
  {
    slug: 'queue-drain-panel',
    title: 'Queue Drain',
    summary: 'Follow backlog reduction and check current failure counts.',
    fixture: { queue: 'Report export', samples: [52, 48, 50, 37, 25, 11, 4, 0], failed: 0 },
  },
  {
    slug: 'recovery-point-coverage',
    title: 'Recovery Point Coverage',
    summary: 'Scan which systems have a recent recovery point.',
    fixture: {
      systems: [
        { name: 'Gateway configuration', latest: '2026-11-28T06:00:00Z', withinTarget: true },
        { name: 'Metadata store', latest: '2026-11-26T02:40:00Z', withinTarget: false },
        { name: 'Audit archive', latest: null, withinTarget: null },
      ],
    },
  },
  {
    slug: 'maintenance-window-panel',
    title: 'Maintenance Window',
    summary: 'Communicate scheduled impact and show actual recorded state.',
    fixture: {
      target: 'Snapshots / EU Central',
      start: '2026-11-29T03:00:00Z',
      end: '2026-11-29T03:25:00Z',
      status: 'planned',
      impact: 'New snapshots queue until the window closes. Restore access is unchanged.',
    },
  },
];
