/** @satisfies {Omit<import('astro/types').ComponentProps<typeof import('../../../../packages/blocks/src/TuileOperationsConsole.astro').default>, 'title' | 'description' | 'preset'>} */
export const tuileExample = {
  session: { name: 'OPS / RELEASE DESK', state: 'REVIEW', detail: 'workspace / staging · 2 running' },
  shortcuts: [
    { keys: ['Tab'], action: 'Move focus' },
    { keys: ['Enter'], action: 'Activate' },
    { keys: ['Esc'], action: 'Close dialog' },
  ],
  records: {
    columns: [
      { key: 'job', label: 'Job' },
      { key: 'state', label: 'State' },
      { key: 'elapsed', label: 'Seconds', type: 'number' },
    ],
    rows: [
      { id: 'build', cells: { job: 'Package build', state: 'Complete', elapsed: 38 } },
      { id: 'smoke', cells: { job: 'Browser smoke', state: 'Running', elapsed: 12 } },
      { id: 'review', cells: { job: 'Release review', state: 'Waiting', elapsed: 3 } },
    ],
  },
  commands: [
    { label: 'Open the records specimen', href: '/blocks/tuile-data-table/', keywords: 'jobs' },
    { label: 'Open the log specimen', href: '/blocks/tuile-log-view/', keywords: 'output' },
  ],
  agents: [
    { name: 'Release lead', open: true, children: [{ name: 'Builder [complete]' }, { name: 'Verifier [running]' }] },
  ],
  logs: [
    { text: '04:32:01 | BUILD | Package complete', level: 'success' },
    { text: '04:32:14 | SMOKE | Browser checks running', level: 'info' },
    { text: '04:32:23 | GATE  | Review required', level: 'warning' },
  ],
  notices: [
    {
      id: 'review',
      title: 'Review requested',
      message: 'The release candidate is ready to inspect.',
      time: '04:32',
      unread: true,
    },
  ],
  diff: [
    { kind: 'context', text: 'release: staging', number: 1 },
    { kind: 'remove', text: 'checks: pending', number: 2 },
    { kind: 'add', text: 'checks: review-required', number: 2 },
  ],
  approval: {
    tool: 'Release gate',
    action: 'Record a local review decision. No release is triggered.',
    requestId: 'fixture-review',
  },
  prompt: { value: 'Summarize what still needs review.' },
};
