import type { OperatorConsoleProps } from '../../../../packages/blocks/src/operator-console-types';

export const operatorExample = {
  host: 'relay-07',
  captured: 'Recorded 06:42 UTC · fixture',
  checks: [
    { label: 'Configuration', note: 'Manifest validated', state: 'passed' },
    { label: 'Primary store', note: 'Volume indexed', state: 'passed' },
    { label: 'Cold archive', note: 'Waiting for inspection', state: 'pending' },
    { label: 'Relay store', note: 'No response in snapshot', state: 'attention' },
  ],
  volumes: [
    { label: 'index', state: 'online', blocks: 18442 },
    { label: 'capture', state: 'read-only', blocks: 92780 },
    { label: 'archive', state: 'online', blocks: 4011 },
    { label: 'relay', state: 'offline', blocks: 0 },
  ],
  jobs: [
    { label: 'Verify capture', complete: 68, note: '68 of 100 fixture checks.' },
    { label: 'Read relay', note: 'Queued; no value supplied.' },
  ],
  inspections: [
    {
      query: 'inspect volumes',
      lines: ['index · online', 'capture · read-only', 'archive · online', 'relay · offline'],
    },
    { query: 'inspect recovery', lines: ['capture · 68 / 100', 'relay · queued'] },
  ],
  status: [
    { label: 'Scope', value: 'offline fixture' },
    { label: 'Capture', value: 'read-only', tone: 'warning' },
    { label: 'Relay', value: 'offline', tone: 'danger' },
  ],
} satisfies Omit<OperatorConsoleProps, 'title' | 'description'>;
