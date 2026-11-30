import { readoutBlocks } from '../../../../packages/blocks/src/readout-catalog.mjs';

type AnalyticsFixture = [
  unit: string,
  series: string,
  periods: string[],
  observations: number[],
  peers: number[],
  buckets: string[],
  allocations: number[],
  metric: string,
  value: number,
];
const analytics: Record<string, AnalyticsFixture> = {
  traffic: [
    'visits',
    'Requests received',
    ['Mon', 'Tue', 'Wed', 'Thu'],
    [132, 178, 151, 221],
    [108, 134, 129, 174],
    ['Direct', 'Search', 'Referrals'],
    [246, 298, 138],
    'Total visits',
    682,
  ],
  consumption: [
    'GB',
    'Storage used',
    ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
    [116, 124, 143, 148],
    [67, 73, 78, 81],
    ['Objects', 'Snapshots', 'Logs'],
    [86, 46, 16],
    'Latest allocation',
    148,
  ],
  latency: [
    'ms',
    'Median latency',
    ['08:00', '09:00', '10:00', '11:00'],
    [112, 93, 144, 97],
    [145, 117, 159, 124],
    ['Under 100 ms', '100–200 ms', 'Over 200 ms'],
    [502, 291, 91],
    'Latest median',
    97,
  ],
  retention: [
    '%',
    'Cohort retained',
    ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
    [100, 82, 76, 71],
    [100, 74, 64, 59],
    ['Retained', 'Churned'],
    [71, 29],
    'Week 4 retention',
    71,
  ],
  throughput: [
    'items',
    'Completed units',
    ['Intake', 'Validate', 'Route', 'Archive'],
    [130, 117, 96, 88],
    [121, 102, 90, 79],
    ['Automatic', 'Manual'],
    [80, 8],
    'Archived units',
    88,
  ],
  expenses: [
    'USD',
    'Ledger expenses',
    ['Hosting', 'Support', 'Storage', 'Tools'],
    [380, 256, 174, 90],
    [400, 270, 180, 110],
    ['Infrastructure', 'Support', 'Tools'],
    [554, 256, 90],
    'Period spending',
    900,
  ],
  capacity: [
    'workers',
    'Worker occupancy',
    ['West', 'East', 'Central', 'Test'],
    [16, 25, 12, 7],
    [20, 28, 20, 12],
    ['Allocated', 'Available'],
    [60, 20],
    'Allocated',
    60,
  ],
  acquisition: [
    'accounts',
    'Accounts by source',
    ['Referral', 'Trial', 'Organic', 'Partner'],
    [38, 51, 23, 17],
    [31, 43, 24, 8],
    ['Referral', 'Trial', 'Organic', 'Partner'],
    [38, 51, 23, 17],
    'New accounts',
    129,
  ],
  reliability: [
    '%',
    'Probe availability',
    ['Day 1', 'Day 2', 'Day 3', 'Day 4'],
    [99.9, 99.4, 99.9, 100],
    [99, 98.2, 99.6, 99.7],
    ['Pass', 'Fail'],
    [3992, 8],
    'Latest availability',
    100,
  ],
  activation: [
    'accounts',
    'Accounts by gate',
    ['Created', 'Verified', 'Configured', 'Active'],
    [108, 94, 80, 73],
    [97, 85, 61, 46],
    ['Activated', 'Not yet active'],
    [73, 35],
    'Activated accounts',
    73,
  ],
  revenue: [
    'USD',
    'Recognized revenue',
    ['Jan', 'Feb', 'Mar', 'Apr'],
    [4880, 5910, 5540, 6640],
    [4160, 4630, 5200, 5510],
    ['Subscriptions', 'Services'],
    [4830, 1810],
    'Latest month',
    6640,
  ],
  inventory: [
    'units',
    'Stock on hand',
    ['South', 'North', 'Transit', 'Central'],
    [32, 45, 17, 25],
    [26, 51, 12, 29],
    ['On shelf', 'In transit'],
    [102, 17],
    'Units tracked',
    119,
  ],
};

type OperationFixture = [record: string, state: string, owner: string, event: string, from: string, to: string];
const operations: Record<string, OperationFixture> = {
  permissions: [
    'Read-only access',
    'Awaiting approval',
    'Identity team',
    'Scope confirmed',
    'Grant request',
    'Review privileges',
  ],
  incidents: ['Delayed queue', 'Investigating', 'On-call lead', 'Probe opened', 'Detection', 'Assign response'],
  rollout: ['Service update', 'Gate pending', 'Release lead', 'Canary started', 'Artifact ready', 'Check gates'],
  recovery: [
    'Backup restore',
    'Verifying',
    'Recovery lead',
    'Snapshot found',
    'Select restore point',
    'Verify recovery',
  ],
  ingestion: [
    'Archive intake',
    'Needs review',
    'Intake owner',
    'Manifest recorded',
    'Receive record',
    'Validate schema',
  ],
  reconciliation: [
    'Unit variance',
    'Unresolved',
    'Ledger steward',
    'Difference isolated',
    'Compare totals',
    'Inspect variance',
  ],
  audit: [
    'Sample register',
    'Needs evidence',
    'Audit owner',
    'Sample selected',
    'Collect reference',
    'Confirm evidence',
  ],
  support: ['Routing request', 'Needs owner', 'Support lead', 'Request recorded', 'Qualify request', 'Route request'],
  reviews: ['Change note', 'Under review', 'Review owner', 'Evidence attached', 'Open review', 'Record decision'],
  adoption: ['New team pilot', 'Preparing', 'Enablement lead', 'Readiness checked', 'Confirm owner', 'Start pilot'],
  billing: [
    'Usage statement',
    'Awaiting review',
    'Billing steward',
    'Statement issued',
    'Prepare statement',
    'Verify charge',
  ],
  health: ['Worker probe', 'Degraded', 'Service owner', 'Threshold crossed', 'Read health check', 'Assign follow-up'],
};
type PublicationFixture = [
  intro: string,
  detail: string,
  second: string,
  secondDetail: string,
  third: string,
  thirdDetail: string,
];
const publishing: Record<string, PublicationFixture> = {
  positioning: [
    'Define the outcome',
    'Name a single outcome and the owner who can verify it.',
    'Proof of delivery',
    'Keep the work sample next to the claim it supports.',
    'Handoff contract',
    'State what changes hands and how to reopen review.',
  ],
  pricing: [
    'Evaluate the plan',
    'Use the spend limit and included work to decide what fits.',
    'Included work',
    'Compare scope before comparing headline price.',
    'Terms to confirm',
    'Confirm renewal and usage terms with the operator.',
  ],
  onboarding: [
    'Prepare inputs',
    'Choose an owner and bring one representative record.',
    'Make a test pass',
    'Check a small input before replacing a working process.',
    'Train the reviewer',
    'Show the next reviewer how to inspect and reverse decisions.',
  ],
  workspace: [
    'Regional consoles',
    'Open the console for the region you operate.',
    'Shared navigation',
    'The parent shell owns orientation and status.',
    'Escalation',
    'Use the handoff route when a record is owned elsewhere.',
  ],
  account: [
    'Account owner',
    'Use an account provided by your organization.',
    'Access requests',
    'Ask the authorized workspace owner for access.',
    'Session handling',
    'Session management belongs to the connected host.',
  ],
  intake: [
    'Describe the request',
    'Start with the outcome and a representative example.',
    'Check the boundary',
    'Identify constraints and the person who can confirm them.',
    'Follow-up',
    'The operator decides which records to keep and how to respond.',
  ],
};

export const readoutExamples: Record<string, object> = Object.fromEntries(
  readoutBlocks.map((block) => {
    const sample = analytics[block.subject];
    if (sample) {
      const [unit, seriesLabel, labels, observations, peers, buckets, allocations, metricLabel, value] = sample;
      const points = (names: string[], values: number[]) =>
        names.map((label, index) => {
          const value = values[index];
          if (value === undefined) throw Error('Missing observation for ' + label);
          return { label, value };
        });
      return [
        block.slug,
        {
          unit,
          seriesLabel,
          comparisonLabel: 'Comparison baseline',
          partsLabel: seriesLabel + ' / breakdown',
          series: points(labels, observations),
          comparison: points(labels, peers),
          parts: points(buckets, allocations),
          metrics: [
            { label: metricLabel, value, unit },
            { label: 'Periods recorded', value: labels.length },
            { label: 'Reported categories', value: buckets.length },
          ],
        },
      ];
    }
    const task = operations[block.subject];
    if (task) {
      const [record, state, owner, event, from, to] = task;
      const destinations = [
        { label: owner, detail: 'Responsible for the current observation.', href: '/blocks/terminal-workbenches/' },
        {
          label: 'Supporting records',
          detail: 'Open the library’s read-only workbench examples.',
          href: '/blocks/platform-specimen/',
        },
        {
          label: 'Framework of record',
          detail: 'Read the catalog’s design and integration conventions.',
          href: '/design-system/',
        },
      ];
      return [
        block.slug,
        {
          destinations,
          records: [
            { label: record, state, owner, reference: 'REF-019', detail: event, href: '/blocks/terminal-workbenches/' },
            {
              label: 'Supporting evidence',
              state: 'Recorded',
              owner,
              reference: 'REF-014',
              detail: 'Reference attached for inspection.',
            },
          ],
          events: [
            { title: 'Intake recorded', date: '2025-02-12', detail: record, state: 'complete' },
            { title: event, date: '2025-02-13', detail: state, state: 'active' },
            { title: 'Follow-up review', detail: owner, state: 'pending' },
          ],
          topology: {
            label: 'Dependency route / ' + record,
            nodes: [
              { id: 'a', label: from },
              { id: 'b', label: to },
              { id: 'c', label: 'Record outcome' },
            ],
            edges: [
              { from: 'a', to: 'b', label: 'Assign' },
              { from: 'b', to: 'c', label: 'Verify' },
            ],
          },
        },
      ];
    }
    const content = publishing[block.subject];
    if (!content) throw Error('Missing readout fixture for ' + block.slug);
    const [label, detail, second, secondDetail, third, thirdDetail] = content;
    const sections = [
      { label, detail, href: '/pages/' },
      { label: second, detail: secondDetail, href: '/blocks/platform-specimen/' },
      { label: third, detail: thirdDetail, href: '/design-system/' },
    ];
    return [
      block.slug,
      {
        sections,
        steps: sections,
        facts: [
          { label: 'Sections', value: String(sections.length) },
          { label: 'Status', value: 'Reference edition' },
        ],
        next: { label: 'Explore related layouts', href: '/pages/' },
        fields:
          block.subject === 'account'
            ? [
                { label: 'Work email', name: 'email', kind: 'email', autocomplete: 'username', required: true },
                {
                  label: 'Account password',
                  name: 'password',
                  kind: 'password',
                  autocomplete: 'current-password',
                  required: true,
                },
              ]
            : [
                { label: 'Your name', name: 'name', autocomplete: 'name', required: true },
                { label: 'Work email', name: 'email', kind: 'email', autocomplete: 'email', required: true },
                { label: 'Request summary', name: 'summary', kind: 'note', required: true },
              ],
      },
    ];
  }),
);
