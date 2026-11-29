import { decodeExample, roadmap } from '../../../../packages/blocks/src/roadmap.mjs';
import { linedExamples } from './lined-block-examples';
import { platformExamples } from './platform-examples';

type Value = string | number | null;
const table = (headings: string[], values: Value[][]) => ({
  columns: headings.map((label, index) => ({ key: 'col' + index, label })),
  rows: values.map((cells, index) => ({
    id: 'r' + index,
    cells: Object.fromEntries(cells.map((value, i) => ['col' + i, value])),
  })),
});
const event = (title: string, date: string, detail: string, state: 'complete' | 'active' | 'pending') => ({
  title,
  date,
  detail,
  state,
});
export const editorialExamples = {
  'editorial-profile': {
    profile: {
      name: 'Fieldwork Studio',
      monogram: 'FW',
      identity: 'Interface engineering and systems design',
      status: 'LAB EDITION',
      facts: [
        { label: 'Focus', value: 'Interfaces, tooling, documentation' },
        { label: 'Build', value: 'Static HTML and CSS' },
      ],
      links: [
        {
          label: 'Selected work',
          detail: 'Projects, releases, and decisions',
          href: '/blocks/editorial-specimen/#work',
        },
        {
          label: 'Activity',
          detail: 'Recorded work in the last four weeks',
          href: '/blocks/editorial-specimen/#activity',
        },
      ],
    },
  },
  'editorial-work-ledger': {
    entries: [
      {
        name: 'Relay Console',
        period: '2026 / Q4',
        summary: 'A keyboard-first interface for inspecting queued work.',
        state: 'Published',
        detail: 'The design keeps review evidence beside the queue and lets each panel reflow on a narrow screen.',
        tags: ['Keyboard', 'Workflow'],
      },
      {
        name: 'Field Notes',
        period: '2026 / Q3',
        summary: 'A lined knowledge base for operational decisions.',
        state: 'Archive',
        detail: 'Paired entries show decisions and their supporting evidence without requiring a secondary page.',
        tags: ['Editorial', 'Archive'],
      },
    ],
  },
  'editorial-activity': {
    label: 'Recorded actions by week and weekday',
    columns: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    rows: [
      { label: 'W01', values: [2, 0, 3, 2, 1] },
      { label: 'W02', values: [4, 1, 2, 0, 2] },
      { label: 'W03', values: [1, 5, null, 4, 1] },
      { label: 'W04', values: [2, 3, 0, 1, 3] },
    ],
  },
  'editorial-colophon': {
    details: [
      { key: 'Edition', value: 'Fieldwork / 01' },
      { key: 'Runtime', value: 'None' },
      { key: 'Data', value: 'Synthetic editorial fixtures' },
    ],
    links: [{ label: 'TUI blocks library', href: '/blocks/' }],
  },
};
export const examples: Record<string, object> = {
  ...editorialExamples,
  ...linedExamples,
  ...platformExamples,
  ...Object.fromEntries(roadmap.map((row) => [row.slug, decodeExample(row.kind, row.raw)])),
  'workspace-navigation': {
    destinations: [
      { label: 'Blocks library', href: '/blocks/', note: 'Switch workspaces' },
      { label: 'Workspace navigation', href: '/blocks/workspace-navigation/', current: true },
    ],
  },
  'agent-review-queue': {
    items: [
      { label: 'Review draft handoff', state: 'waiting', detail: 'Confirm the author and scope before handing off.' },
      {
        label: 'Inspect tool result',
        state: 'blocked',
        detail: 'The caller did not provide a result. No tool will be started here.',
      },
    ],
  },
  'service-health': table(
    ['Service', 'Health', 'Latency (ms)'],
    [
      ['API', 'Ready', 24],
      ['Worker', 'Degraded', 81],
      ['Cache', 'Not reported', null],
    ],
  ),
  'kpi-comparison': {
    unit: 'requests',
    observations: [
      { label: 'Monday', value: 120 },
      { label: 'Tuesday', value: 0 },
      { label: 'Wednesday', value: null },
    ],
  },
  'developer-commands': table(
    ['Command', 'Shortcut', 'Availability'],
    [
      ['Open file', 'Ctrl+P', 'Reference only'],
      ['Focus search', '/', 'Reference only'],
    ],
  ),
  'resource-index': {
    destinations: [
      { label: 'Components', href: '/components/', note: 'Find a primitive by name' },
      { label: 'Design system', href: '/design-system/', note: 'Explore canonical tokens and states' },
    ],
  },
  'session-access': {
    destinations: [
      {
        label: 'Access policy example',
        href: '/blocks/access-review/',
        note: 'No session is connected in this specimen',
      },
      { label: 'Back to examples', href: '/blocks/' },
    ],
  },
  'settings-review': {
    items: [
      { label: 'Default density', state: 'ready', detail: 'Standard. This is an observed fixture value.' },
      { label: 'Workspace title', state: 'waiting', detail: 'Pending review; the example does not write settings.' },
    ],
  },
  'data-quality': table(
    ['Field', 'Source', 'Decision'],
    [
      ['customer_id', 'Import A', 'Required'],
      ['updated_at', 'Import B', 'Timestamp invalid'],
    ],
  ),
  'release-highlights': {
    events: [
      event('New design workbench', '2026-11-26', 'See palette and framing examples.', 'complete'),
      event('Blocks preview', '2026-11-27', 'Try the first registry-ready compositions.', 'active'),
    ],
  },
  'billing-spend': {
    unit: 'USD',
    observations: [
      { label: 'September', value: 1050.5 },
      { label: 'October', value: 940.25 },
      { label: 'November', value: null },
    ],
  },
  'message-triage': {
    items: [
      { label: 'Planning handoff', state: 'ready', detail: 'Read the supplied summary and triage in the host app.' },
      { label: 'Support request', state: 'waiting', detail: 'Awaiting an owner response; no messages will be sent.' },
    ],
  },
  'schedule-agenda': {
    events: [
      event('Daily review', '2026-11-27T09:00:00Z', 'Review the project with local demonstration data.', 'complete'),
      event('Plan next batch', '2026-11-28T10:00:00Z', 'Date shown in UTC, no event is booked.', 'pending'),
    ],
  },
  'access-review': table(
    ['Subject', 'Scope', 'Review'],
    [
      ['Reviewer', 'Read reports', 'Approved'],
      ['Operator', 'Finance workspace', 'Pending review'],
    ],
  ),
  'incident-updates': {
    events: [
      event(
        'Service degradation',
        '2026-11-27T07:10:00Z',
        'This is an example timeline, not a live incident.',
        'active',
      ),
      event('Recovery audit', '2026-11-27T08:00:00Z', 'Verify when actual telemetry becomes available.', 'pending'),
    ],
  },
};
