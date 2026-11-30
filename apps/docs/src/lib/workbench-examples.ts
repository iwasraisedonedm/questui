export const workbenchExamples = {
  'workbench-repository-review': {
    id: 'review',
    repository: { branch: 'release/relay-12', modified: 3, ahead: 2, behind: 0 },
    files: [
      {
        path: 'src/relay/queue.ts',
        lines: [
          { number: 11, kind: 'context' as const, text: 'export const dispatch = {' },
          { number: 12, kind: 'remove' as const, text: '  retryLimit: 8,' },
          { number: 12, kind: 'add' as const, text: '  retryLimit: 3,' },
          { number: 13, kind: 'add' as const, text: '  retryDelayMs: 750,' },
          { number: 14, kind: 'context' as const, text: '};' },
        ],
      },
      {
        path: 'src/relay/backoff.ts',
        lines: [
          { number: 23, kind: 'context' as const, text: 'export const delay = (attempt: number) => {' },
          { number: 24, kind: 'add' as const, text: '  return Math.min(750 * 2 ** attempt, 6000);' },
          { number: 25, kind: 'context' as const, text: '};' },
        ],
      },
      {
        path: 'docs/operations.md',
        lines: [{ number: 70, kind: 'add' as const, text: 'Escalate after the third failed attempt.' }],
      },
    ],
    checks: [
      { name: 'Type check', state: 'Passed' as const, detail: '0 diagnostics' },
      { name: 'Queue verification', state: 'Passed' as const, detail: '12 scenarios' },
      { name: 'Staging smoke check', state: 'Pending' as const, detail: 'Waiting on release candidate' },
    ],
    summary: 'Bound retries to reduce duplicate callbacks while preserving delivery visibility.',
  },
  'workbench-run-log': {
    runs: [
      { label: 'Run 0482 · Candidate', href: '/blocks/workbench-run-log/', current: true },
      { label: 'Run 0480 · Baseline' },
      { label: 'Run 0479 · Canceled' },
    ],
    run: {
      label: 'Relay build / 0482',
      stages: [
        { label: 'Bundle', state: 'complete' as const },
        { label: 'Verify', state: 'current' as const },
        { label: 'Publish', state: 'pending' as const },
      ],
      lines: [
        { text: '14:26:01Z    Reading locked dependencies', level: 'info' as const },
        { text: '14:26:03Z    Bundle written in 7.4s', level: 'success' as const },
        { text: '14:26:10Z    Candidate smoke test started', level: 'info' as const },
        { text: '14:26:13Z    Snapshot differs on the retry view', level: 'warning' as const },
        { text: '14:26:15Z    Preview comparison needs review', level: 'error' as const },
      ],
      artifacts: [
        {
          label: 'Deployment record',
          detail: 'Compare environment revisions',
          href: '/blocks/workbench-release-rollback/',
        },
        { label: 'Bundle manifest', detail: 'Digest recorded; no download endpoint supplied' },
      ],
    },
  },
  'workbench-agent-run': {
    run: {
      label: 'Relay · Evidence scan 031',
      facts: [
        { key: 'Mode', value: 'Read-only review' },
        { key: 'Result', value: 'Review needed' },
      ],
      usage: { input: 1730, output: 384, contextLimit: 8192 },
      steps: [
        {
          label: 'Read recorded manifest',
          time: '2026-11-29T14:26:03Z',
          call: {
            tool: 'read_manifest',
            status: 'success' as const,
            elapsedMs: 64,
            args: '{ "file": "relay.manifest" }',
            result: 'Two changed queue items.',
          },
        },
        {
          label: 'Outbound step stopped',
          approval: {
            label: 'Notify channel',
            decision: 'Denied' as const,
            detail: 'Operator chose not to send a message.',
          },
        },
        {
          label: 'Change recorded by host',
          change: { path: 'docs/operations.md', status: 'modified' as const, additions: 1, deletions: 0 },
        },
      ],
    },
  },
  'workbench-release-rollback': {
    environments: [
      { name: 'Production', revision: 'relay-11.8', state: 'Active' as const },
      { name: 'Staging', revision: 'relay-12.0-rc1', state: 'Candidate' as const },
      { name: 'Preview', state: 'Not observed' as const },
    ],
    history: [
      {
        title: 'Candidate staged',
        date: '2026-11-29',
        state: 'active' as const,
        detail: 'Candidate bundle is available for comparison.',
      },
      {
        title: 'Production deployed',
        date: '2026-11-26',
        state: 'complete' as const,
        detail: 'Approved baseline relay-11.8.',
      },
    ],
    gates: [
      { label: 'Configuration review', state: 'complete' as const },
      { label: 'Smoke confirmation', state: 'pending' as const },
    ],
    rollback: {
      current: 'relay-11.8',
      target: 'relay-11.7',
      impact: 'Review the callback compatibility note before authorizing a rollback.',
    },
  },
  'workbench-versioned-docs': {
    id: 'relay-guide',
    projects: [
      { name: 'Relay', href: '/blocks/workbench-versioned-docs/', current: true },
      { name: 'Workbench library', href: '/blocks/terminal-workbenches/' },
    ],
    versions: [
      { name: 'v12', href: '#relay-guide-section-0', current: true },
      { name: 'v11 release notes', href: '/blocks/workbench-release-rollback/' },
    ],
    breadcrumbs: [
      { label: 'Library', href: '/blocks/terminal-workbenches/' },
      { label: 'Relay', href: '/blocks/workbench-versioned-docs/' },
      { label: 'Retry strategy', current: true },
    ],
    navigation: [
      {
        name: 'Operations',
        open: true,
        children: [
          { name: 'Retry strategy', href: '#relay-guide-section-0' },
          { name: 'Triage signals', href: '#relay-guide-section-1' },
        ],
      },
      { name: 'Engineering', children: [{ name: 'Repository checks', href: '/blocks/workbench-repository-review/' }] },
    ],
    searchHref: '/blocks/',
    article: {
      title: 'Retry strategy',
      sections: [
        {
          heading: 'Queue policy',
          paragraphs: [
            'The v12 candidate caps retries at three. Retries have no effect on the original recorded outcome.',
          ],
          code: 'retryLimit = 3\nretryDelayMs = 750',
        },
        {
          heading: 'Triage signals',
          paragraphs: [
            'Use elapsed time and attempt count together. If the final retry fails, record the run ID before handing off.',
          ],
        },
      ],
    },
  },
  'workbench-access-audit': {
    scope: [
      { key: 'Workspace', value: 'Relay' },
      { key: 'Scope', value: 'Release candidates' },
      { key: 'Policy', value: 'R-12' },
    ],
    matrix: {
      roles: ['Maintainer', 'Reviewer', 'Observer'],
      permissions: [
        { id: 'read', label: 'Read evidence', granted: ['Maintainer', 'Reviewer', 'Observer'] },
        { id: 'request', label: 'Request review', granted: ['Maintainer', 'Reviewer'] },
        { id: 'gate', label: 'Update release gate', granted: ['Maintainer'] },
      ],
    },
    changes: [
      { kind: 'remove' as const, text: 'Reviewer: update release gate' },
      { kind: 'add' as const, text: 'Reviewer: request review' },
    ],
    events: [
      { time: '14:09Z', actor: 'Policy runner', action: 'Policy loaded', resource: 'R-12', result: 'Recorded' },
      { time: '14:12Z', actor: 'Reviewer', action: 'Update release gate', resource: 'Relay 0482', result: 'Denied' },
      { time: '14:14Z', actor: 'Maintainer', action: 'Review requested', resource: 'Relay 0482', result: 'Recorded' },
    ],
  },
  'workbench-keyboard-command': {
    groups: [
      {
        label: 'Evidence',
        commands: [
          {
            label: 'Open repository review',
            href: '/blocks/workbench-repository-review/',
            description: 'Browse the changed file patches.',
            keywords: 'git diff patch',
          },
          {
            label: 'Open run logs',
            href: '/blocks/workbench-run-log/',
            description: 'Filter recorded lines and inspect artifacts.',
            keywords: 'output artifact',
          },
        ],
        shortcuts: [{ keys: ['Enter'], action: 'Open the selected link' }],
      },
      {
        label: 'Release',
        commands: [
          {
            label: 'Inspect release',
            href: '/blocks/workbench-release-rollback/',
            description: 'Compare environments and rollout gates.',
            keywords: 'deployment',
          },
          { label: 'Run deployment', disabled: true, description: 'This preview has no deployment connection.' },
        ],
      },
    ],
    hints: [
      { keys: ['Tab'], action: 'Move focus' },
      { keys: ['Esc'], action: 'Close action search' },
    ],
  },
};
