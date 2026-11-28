const rows = (columns, list) => ({
  columns: columns.map(([key, label, type]) => ({ key, label, ...(type ? { type } : {}) })),
  rows: list.map((cells, i) => ({ id: 'r' + i, cells })),
});
const facts = (...pairs) => ({ facts: pairs.map(([key, value]) => ({ key, value })) });
const items = (...pairs) => ({ items: pairs.map(([label, state, detail]) => ({ label, state, detail })) });
const events = (...pairs) => ({
  events: pairs.map(([title, state, detail], i) => ({ title, state, detail, date: '2026-11-' + (26 + i) })),
});
const checks = (...steps) => ({ steps: steps.map(([label, done, locked]) => ({ label, done, locked })) });
const draft = (...fields) => ({ fields: fields.map(([name, label, required]) => ({ name, label, required })) });
const use = (name, props) => ({ selector: 'block/' + name, props });
export const serviceInventorySelectors = {
  Badge: 'badge',
  BarChart: 'bar-chart',
  Button: 'button',
  Input: 'input',
  KeyValue: 'key-value',
  SectionFrame: 'section-frame',
  Select: 'select',
  ServiceTopology: 'service-topology',
  Table: 'table',
};
/** @param {{detail: string, additionalRoutes?: string[]}} starter */
export const starterRoutePaths = ({ detail, additionalRoutes = [] }) => ['/', '/' + detail + '/', ...additionalRoutes];
const page = (path, label, title, proof, ...blocks) => ({ path, label, title, proof, blocks });

export const existingStarters = [
  {
    name: 'infrastructure-console',
    title: 'Infrastructure Console',
    description: 'Search service records, review fixture settings and browse recorded incidents.',
    kind: 'source',
    detail: 'incidents',
    additionalRoutes: ['/services/'],
    link: 'Incidents',
    selectors: [
      'block/operations-shell',
      'block/service-health',
      'block/server-capacity',
      'block/incident-updates',
      'staged-form',
      ...Object.values(serviceInventorySelectors),
    ],
    firstProof: '0 ms',
    secondProof: 'Cache follow-up',
    preview: '/flagships/infrastructure/',
  },
  {
    name: 'ai-operations',
    title: 'AI Operations',
    description: 'Inspect a recorded agent roster, context budgets and a local review queue.',
    kind: 'source',
    detail: 'review',
    link: 'Review queue',
    selectors: [
      'workspace-navigation',
      'multi-agent-workspace',
      'token-budget-meter',
      'agent-review-queue',
      'agent-approval-checklist',
    ].map((name) => 'block/' + name),
    firstProof: '0 / 128000 tokens',
    secondProof: 'Review evidence locally',
    preview: '/flagships/agents/',
  },
  {
    name: 'developer-workbench',
    title: 'Developer Workbench',
    description: 'Inspect recorded changes, searchable output and mock request facts.',
    kind: 'source',
    detail: 'requests',
    link: 'Request records',
    selectors: [
      'block/workspace-navigation',
      'block/repository-change-summary',
      'terminal-output',
      'command-palette',
      'block/api-response-inspector',
      'block/request-draft',
    ],
    firstProof: 'Documentation build complete',
    secondProof: 'Review draft',
    preview: '/flagships/api/',
  },
];

export const generatedStarters = [
  {
    name: 'saas-administration',
    title: 'SaaS Administration',
    description: 'Review workspace membership, subscription records and policy changes.',
    notice: 'An offline administration snapshot. No invitation, permission or payment can be sent.',
    routes: [
      page(
        '',
        'Members',
        'Workspace administration',
        'Operations reviewer',
        use(
          'team-members-directory',
          rows(
            [
              ['name', 'Member'],
              ['scope', 'Role'],
              ['state', 'State'],
            ],
            [
              { name: 'Operations reviewer', scope: 'Read only', state: 'Active' },
              { name: 'Workspace owner', scope: 'Administrator', state: 'Active' },
              { name: 'Support observer', scope: 'External reviewer', state: 'Pending' },
            ],
          ),
        ),
        use(
          'settings-defaults',
          facts(['Density', 'Compact'], ['Default theme', 'Dark'], ['Accounts', 'Caller-owned records']),
        ),
      ),
      page(
        'billing',
        'Billing',
        'Billing and permissions',
        'INV-104',
        use(
          'invoice-register',
          rows(
            [
              ['id', 'Invoice'],
              ['amount', 'Amount'],
              ['state', 'State'],
            ],
            [
              { id: 'INV-104', amount: '240 USD', state: 'Awaiting payment' },
              { id: 'INV-101', amount: '180 USD', state: 'Paid' },
            ],
          ),
        ),
        use(
          'permission-change-review',
          items(['Viewer access', 'waiting', 'Owner review pending. This preview cannot grant access.']),
        ),
      ),
    ],
  },
  {
    name: 'analytics-platform',
    title: 'Analytics Platform',
    description: 'Compare caller-supplied measurements and inspect report quality.',
    notice: 'Static metrics and quality fixtures. No analytics service, tracking or query backend is connected.',
    routes: [
      page(
        '',
        'Performance',
        'Analytics performance',
        'Wednesday',
        use('kpi-comparison', {
          unit: 'sessions',
          observations: [
            { label: 'Monday', value: 120 },
            { label: 'Tuesday', value: 0 },
            { label: 'Wednesday', value: null },
          ],
        }),
        use(
          'segment-breakdown',
          rows(
            [
              ['source', 'Source'],
              ['sessions', 'Sessions', 'number'],
            ],
            [
              { source: 'Documentation', sessions: 78 },
              { source: 'Referrals', sessions: 42 },
            ],
          ),
        ),
      ),
      page(
        'quality',
        'Data quality',
        'Reporting quality',
        'Missing acquisition label',
        use(
          'data-quality',
          rows(
            [
              ['field', 'Field'],
              ['finding', 'Finding'],
              ['state', 'State'],
            ],
            [
              { field: 'channel', finding: 'Missing acquisition label', state: 'Review' },
              { field: 'event_time', finding: 'UTC recorded', state: 'Ready' },
            ],
          ),
        ),
        use(
          'report-review-gate',
          checks(
            ['Confirm period', true],
            ['Review absent observations', false],
            ['Approve external report', false, true],
          ),
        ),
      ),
    ],
  },
  {
    name: 'terminal-agency-website',
    title: 'Terminal Agency Website',
    description: 'Present a terminal-styled portfolio and a local project intake.',
    notice: 'Sample agency content. The intake is a local draft and does not send a message.',
    routes: [
      page(
        '',
        'Studio',
        'Terminal studio',
        'Operations dashboard',
        use(
          'offer-facts',
          facts(
            ['Offer', 'Workflow mapping and automation'],
            ['Pricing', 'Quoted after discovery'],
            ['Delivery', 'Review-led handoff'],
          ),
        ),
        use(
          'portfolio-directory',
          rows(
            [
              ['project', 'Project'],
              ['focus', 'Focus'],
            ],
            [
              { project: 'Operations dashboard', focus: 'Shared workspace' },
              { project: 'Document portal', focus: 'Evidence navigation' },
            ],
          ),
        ),
      ),
      page(
        'inquiry',
        'Project intake',
        'Project intake',
        'Project goal',
        use('campaign-brief', draft(['goal', 'Project goal', true], ['team', 'Team or role', false])),
        use(
          'checkout-readiness',
          checks(['Review the project brief', false], ['Confirm permission before contacting', false, true]),
        ),
      ),
    ],
  },
  {
    name: 'documentation-portal',
    title: 'Documentation Portal',
    description: 'Browse guides, reveal reference details and review release changes.',
    notice: 'Static documentation fixtures only. Search and navigation never contact a service.',
    routes: [
      page(
        '',
        'Guides',
        'Documentation guides',
        'Install the local registry',
        use('resource-index', {
          destinations: [{ label: 'Install the local registry', href: '/reference/', note: 'Reference and changelog' }],
        }),
        use(
          'developer-commands',
          rows(
            [
              ['topic', 'Topic'],
              ['next', 'Next step'],
            ],
            [
              { topic: 'Install from local registry', next: 'Read the reference page' },
              { topic: 'Keyboard navigation', next: 'Use Tab to reach controls' },
            ],
          ),
        ),
      ),
      page(
        'reference',
        'Reference',
        'Reference and changelog',
        'Local theme bundle',
        use(
          'quick-route-reference',
          facts(
            ['Local theme bundle', 'Verified registry theme'],
            ['Design authority', 'Provider tokens'],
            ['Package source', 'Pinned checkout'],
          ),
        ),
        use(
          'release-highlights',
          events(
            ['Grouped navigation', 'complete', 'Native current-route links are available.'],
            ['Search examples', 'pending', 'A later fixture may add more examples.'],
          ),
        ),
      ),
    ],
  },
  {
    name: 'security-operations',
    title: 'Security Operations',
    description: 'Triage a defensive incident snapshot and review caller-provided access policy.',
    notice: 'Read-only defensive fixtures. No scanning, exploitation, access changes or live monitoring.',
    routes: [
      page(
        '',
        'Incident queue',
        'Defensive incident queue',
        'Inventory alert',
        use(
          'feedback-queue',
          items(
            ['Inventory alert', 'waiting', 'Verify the recorded asset owner.'],
            ['Access review', 'ready', 'The caller supplied a reviewed policy reference.'],
          ),
        ),
        use(
          'diagnostics-summary',
          facts(['Telemetry', 'Static fixture'], ['Investigation owner', 'Caller'], ['Authorization', 'Read-only']),
        ),
      ),
      page(
        'controls',
        'Control review',
        'Controls and audit trail',
        'Access recertification',
        use(
          'access-review',
          rows(
            [
              ['subject', 'Control'],
              ['decision', 'Decision'],
            ],
            [
              { subject: 'Access recertification', decision: 'Pending owner sign-off' },
              { subject: 'Audit retention', decision: 'Read-only evidence' },
            ],
          ),
        ),
        use(
          'audit-events',
          events(
            ['Review record created', 'complete', 'Synthetic audit entry.'],
            ['Owner attestation pending', 'pending', 'Nothing is approved by the preview.'],
          ),
        ),
      ),
    ],
  },
  {
    name: 'crm-workspace',
    title: 'CRM Workspace',
    description: 'Filter sample accounts and review a follow-up draft locally.',
    notice: 'Synthetic accounts only. No records are saved and nothing is sent to a contact.',
    routes: [
      page(
        '',
        'Accounts',
        'CRM accounts',
        'Northwind Studio',
        use(
          'contact-directory',
          rows(
            [
              ['account', 'Account'],
              ['stage', 'Pipeline stage'],
              ['owner', 'Owner'],
            ],
            [
              { account: 'Northwind Studio', stage: 'Discovery', owner: 'Account team' },
              { account: 'Pine Works', stage: 'Qualified', owner: 'Intake team' },
            ],
          ),
        ),
        use(
          'conversation-history',
          events(
            ['Discovery notes received', 'complete', 'A fictional account summary is available.'],
            ['Next owner review', 'pending', 'No outreach occurred.'],
          ),
        ),
      ),
      page(
        'follow-up',
        'Follow-up',
        'Review a follow-up',
        'Proposed follow-up',
        use('reply-draft', draft(['subject', 'Subject', true], ['message', 'Proposed follow-up', true])),
        use(
          'communications-checklist',
          checks(['Review draft locally', false], ['Verify recipient in host', false, true]),
        ),
      ),
    ],
  },
  {
    name: 'workflow-automation',
    title: 'Workflow Automation',
    description: 'Inspect recorded runs, steps and pending review without executing workflows.',
    notice: 'Recorded automation only. No workflow is scheduled, started or sent to a provider.',
    routes: [
      page(
        '',
        'Runs',
        'Workflow runs',
        'Inventory snapshot',
        use(
          'job-scheduler-review',
          items(
            ['Inventory snapshot', 'ready', 'A local report was prepared in the fixture.'],
            ['Weekly digest', 'blocked', 'No approved delivery channel was supplied.'],
          ),
        ),
        use('background-task-progress', {
          operations: [
            { label: 'Mapped records', done: 0, total: 20, unit: 'records' },
            { label: 'Publish stage', done: null, total: 1, unit: 'checks' },
          ],
        }),
      ),
      page(
        'review',
        'Run review',
        'Review workflow notes',
        'Run description',
        use(
          'configuration-editor-draft',
          draft(['run', 'Run description', true], ['decision', 'Reviewer note', false]),
        ),
        use(
          'recovery-checklist',
          checks(
            ['Verify recorded inputs', true],
            ['Review stopped step', false],
            ['Authorize execution in host', false, true],
          ),
        ),
      ),
    ],
  },
].map((entry) => ({
  ...entry,
  kind: 'generated',
  detail: entry.routes[1].path,
  link: entry.routes[1].label,
  firstProof: entry.routes[0].proof,
  secondProof: entry.routes[1].proof,
  selectors: [
    ...new Set([
      'block/workspace-navigation',
      ...entry.routes.flatMap((route) => route.blocks.map((block) => block.selector)),
    ]),
  ],
}));

export const applicationStarters = [...existingStarters, ...generatedStarters];
if (
  applicationStarters.length !== 10 ||
  new Set(applicationStarters.map((entry) => entry.name)).size !== 10 ||
  !applicationStarters.every(
    (entry) => /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(entry.name) && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(entry.detail),
  )
) {
  throw Error('Expected ten distinct, valid application starter definitions.');
}
