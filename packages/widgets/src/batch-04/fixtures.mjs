// Recorded, fictional developer workflows. Nothing is executed.
export default [
  {
    slug: 'pull-request-diff-digest',
    title: 'Pull request diff digest',
    summary: 'Scan exact edit counts and open a recorded diff excerpt.',
    fixture: {
      revision: 'PR 48',
      branch: 'docs/catalog-notation',
      files: [
        { path: 'src/catalog/labels.ts', added: 7, removed: 2 },
        { path: 'docs/glossary.md', added: 14, removed: 0 },
      ],
      excerpt: {
        path: 'src/catalog/labels.ts',
        lines: [
          { kind: 'context', text: 'export const labels = {', number: 7 },
          { kind: 'remove', text: '  fallback: "Other",', number: 8 },
          { kind: 'add', text: '  fallback: "Unclassified",', number: 8 },
        ],
      },
    },
  },
  {
    slug: 'build-output-readout',
    title: 'Build output readout',
    summary: 'Read the exit status, elapsed time, and captured build transcript.',
    fixture: {
      job: 'Package consumer build',
      command: 'pnpm build',
      exitCode: 0,
      durationMs: 1870,
      output: [
        '[INFO] reading local fixtures',
        '[INFO] transforming 24 entries',
        '[WARN] 1 optional sample omitted',
        '[DONE] emitted 3 static routes',
      ].join('\n'),
    },
  },
  {
    slug: 'release-track',
    title: 'Release track',
    summary: 'Trace shipped, candidate, and planned milestones on one channel.',
    fixture: {
      channel: 'stable',
      entries: [
        { version: '1.7.2', stage: 'released', note: 'Indexed the local changelog.', date: '2026-11-12' },
        { version: '1.8.0-rc.1', stage: 'candidate', note: 'Consumer validation in progress.', date: '2026-11-24' },
        { version: '1.8.0', stage: 'planned', note: 'Release date not assigned.' },
      ],
    },
  },
  {
    slug: 'change-window-brief',
    title: 'Change window brief',
    summary: 'Confirm the start, end, owner, and rollback checkpoint of a planned change.',
    fixture: {
      change: 'Documentation index refresh',
      owner: 'Release desk',
      start: { iso: '2026-11-30T01:30:00Z', label: '30 Nov · 01:30 UTC' },
      end: { iso: '2026-11-30T02:00:00Z', label: '30 Nov · 02:00 UTC' },
      state: 'scheduled',
      rollback: 'Keep the reviewed index from the previous release available for restoration.',
    },
  },
  {
    slug: 'test-suite-matrix',
    title: 'Test suite matrix',
    summary: 'Compare recorded pass, fail, skipped, and not-run results across environments.',
    fixture: {
      environments: ['Chromium', 'Firefox', 'WebKit'],
      suites: [
        { label: 'Keyboard', results: { Chromium: 'pass', Firefox: 'pass', WebKit: 'pass' } },
        { label: 'Small view', results: { Chromium: 'pass', Firefox: 'fail', WebKit: 'pass' } },
        { label: 'Offline', results: { Chromium: 'pass', Firefox: 'skip', WebKit: null } },
      ],
    },
  },
  {
    slug: 'dependency-update-docket',
    title: 'Dependency update docket',
    summary: 'Read proposed version changes and reveal each review decision.',
    fixture: {
      updates: [
        {
          package: '@fixture/router',
          installed: '2.4.1',
          proposed: '2.4.2',
          priority: 'ready',
          reason: 'The fixture regression suite passed.',
        },
        {
          package: '@fixture/syntax',
          installed: '4.7.0',
          proposed: '5.0.0',
          priority: 'review',
          reason: 'Inspect theme token changes before accepting.',
        },
        {
          package: '@fixture/cards',
          installed: '1.9.2',
          proposed: '2.0.0',
          priority: 'blocked',
          reason: 'Requires a newer documented peer version.',
        },
      ],
    },
  },
  {
    slug: 'asset-size-budget',
    title: 'Asset size budget',
    summary: 'Read a measured byte count and see how much it exceeds a limit.',
    fixture: {
      items: [
        { label: 'Entry JS, gzip', measuredBytes: 16820, budgetBytes: 20000 },
        { label: 'Preview CSS, gzip', measuredBytes: 9872, budgetBytes: 9000 },
        { label: 'Optional icon font', measuredBytes: 0, budgetBytes: 1200 },
      ],
    },
  },
  {
    slug: 'http-exchange-inspector',
    title: 'HTTP exchange inspector',
    summary: 'Inspect a captured request summary, response metadata, and body without sending anything.',
    fixture: {
      method: 'GET',
      path: '/demo/catalog?limit=2',
      status: 200,
      elapsedMs: 0,
      bodyBytes: 11,
      headers: [{ key: 'Content-Type', value: 'application/json' }],
      body: '{"items":2}',
    },
  },
  {
    slug: 'environment-drift-report',
    title: 'Environment drift report',
    summary: 'Compare recorded settings with a baseline and distinguish change from missing evidence.',
    fixture: {
      baseline: 'Approved manifest',
      environment: 'Preview build',
      checks: [
        { label: 'Node major', expected: '22', observed: '22' },
        { label: 'Feature: local search', expected: 'off', observed: 'on' },
        { label: 'Compiler fingerprint', expected: 'f02b38', observed: null },
      ],
    },
  },
  {
    slug: 'migration-checkpoint',
    title: 'Migration checkpoint',
    summary: 'Read ordered migration stages, completed count, and blockers.',
    fixture: {
      migration: 'Local catalog v2',
      checkpoints: [
        { label: 'Snapshot baseline', phase: 'done' },
        { label: 'Validate copied data', phase: 'done' },
        { label: 'Review parity report', phase: 'blocked', note: 'Waiting for the offline summary.' },
        { label: 'Switch the app route', phase: 'next' },
      ],
    },
  },
];
