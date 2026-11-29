// Fictional fixtures for the product-platform block previews.
export const platformExamples = {
  'platform-developer-shell': {
    destinations: [
      {
        label: 'Build signals',
        href: '/blocks/platform-service-overview/',
      },
      {
        label: 'Release roadmap',
        href: '/blocks/platform-release-roadmap/',
      },
      {
        label: 'Workspace',
        href: '/blocks/platform-developer-shell/',
        current: true,
      },
    ],
    state: 'BUILD / REVIEW',
    facts: [
      {
        key: 'Owner',
        value: 'Release engineering',
      },
      {
        key: 'Scope',
        value: 'Sample workspace',
      },
    ],
    resources: [
      {
        label: 'Open build signals',
        href: '/blocks/platform-service-overview/',
        detail: 'Continue to the named workspace destination.',
      },
    ],
  },
  'platform-commerce-admin': {
    destinations: [
      {
        label: 'Product catalog',
        href: '/blocks/platform-store-catalog/',
      },
      {
        label: 'Plans',
        href: '/blocks/platform-saas-pricing/',
      },
      {
        label: 'Merchant home',
        href: '/blocks/platform-commerce-admin/',
        current: true,
      },
    ],
    state: 'MERCHANT / READ ONLY',
    facts: [
      {
        key: 'Owner',
        value: 'Product operations',
      },
      {
        key: 'Scope',
        value: 'Sample workspace',
      },
    ],
    resources: [
      {
        label: 'Open product catalog',
        href: '/blocks/platform-store-catalog/',
        detail: 'Continue to the named workspace destination.',
      },
    ],
  },
  'platform-support-shell': {
    destinations: [
      {
        label: 'Help desk',
        href: '/blocks/platform-help-desk/',
      },
      {
        label: 'Service overview',
        href: '/blocks/platform-service-overview/',
      },
      {
        label: 'Support home',
        href: '/blocks/platform-support-shell/',
        current: true,
      },
    ],
    state: 'SUPPORT / TRIAGE',
    facts: [
      {
        key: 'Owner',
        value: 'Customer support',
      },
      {
        key: 'Scope',
        value: 'Sample workspace',
      },
    ],
    resources: [
      {
        label: 'Open help desk',
        href: '/blocks/platform-help-desk/',
        detail: 'Continue to the named workspace destination.',
      },
    ],
  },
  'platform-studio-shell': {
    destinations: [
      {
        label: 'Resource booking',
        href: '/blocks/platform-resource-booking/',
      },
      {
        label: 'Launch roadmap',
        href: '/blocks/platform-release-roadmap/',
      },
      {
        label: 'Studio home',
        href: '/blocks/platform-studio-shell/',
        current: true,
      },
    ],
    state: 'STUDIO / INTERNAL',
    facts: [
      {
        key: 'Owner',
        value: 'Design operations',
      },
      {
        key: 'Scope',
        value: 'Sample workspace',
      },
    ],
    resources: [
      {
        label: 'Open resource booking',
        href: '/blocks/platform-resource-booking/',
        detail: 'Continue to the named workspace destination.',
      },
    ],
  },
  'platform-file-audit': {
    dataset: {
      label: 'Recorded file rows',
      columns: [
        {
          key: 'column0',
          label: 'File',
          type: 'text',
        },
        {
          key: 'column1',
          label: 'Owner',
          type: 'text',
        },
        {
          key: 'column2',
          label: 'Bytes',
          type: 'number',
        },
      ],
      rows: [
        {
          id: '1',
          cells: {
            column0: 'runbook.md',
            column1: 'Operations',
            column2: 1429,
          },
        },
        {
          id: '2',
          cells: {
            column0: 'handoff.txt',
            column1: 'Design',
            column2: 0,
          },
        },
        {
          id: '3',
          cells: {
            column0: 'export.csv',
            column1: 'Data',
            column2: 23100,
          },
        },
      ],
      bulkSelect: true,
      pinFirstColumn: true,
    },
    facts: [
      {
        key: 'Scope',
        value: 'Local snapshot',
      },
      {
        key: 'Rows',
        value: 3,
      },
    ],
  },
  'platform-directory-grid': {
    dataset: {
      label: 'Recorded name rows',
      columns: [
        {
          key: 'column0',
          label: 'Name',
          type: 'text',
        },
        {
          key: 'column1',
          label: 'Department',
          type: 'text',
        },
        {
          key: 'column2',
          label: 'Status',
          type: 'text',
        },
      ],
      rows: [
        {
          id: '1',
          cells: {
            column0: 'Rae Nguyen',
            column1: 'Operations',
            column2: 'Active',
          },
        },
        {
          id: '2',
          cells: {
            column0: 'Kiran Bell',
            column1: 'Design',
            column2: 'Invited',
          },
        },
        {
          id: '3',
          cells: {
            column0: 'Jo Chen',
            column1: 'Operations',
            column2: 'Active',
          },
        },
      ],
      groupBy: 'column1',
    },
    facts: [
      {
        key: 'Scope',
        value: 'Local snapshot',
      },
      {
        key: 'Rows',
        value: 3,
      },
    ],
  },
  'platform-crm-pipeline-grid': {
    dataset: {
      label: 'Recorded opportunity rows',
      columns: [
        {
          key: 'column0',
          label: 'Opportunity',
          type: 'text',
        },
        {
          key: 'column1',
          label: 'Stage',
          type: 'text',
        },
        {
          key: 'column2',
          label: 'Amount',
          type: 'number',
        },
      ],
      rows: [
        {
          id: '1',
          cells: {
            column0: 'Northline',
            column1: 'Discovery',
            column2: 3500,
          },
        },
        {
          id: '2',
          cells: {
            column0: 'Signal Yard',
            column1: 'Review',
            column2: 8200,
          },
        },
        {
          id: '3',
          cells: {
            column0: 'Archive Lab',
            column1: 'Closed',
            column2: 0,
          },
        },
      ],
      resizableColumns: true,
    },
    facts: [
      {
        key: 'Scope',
        value: 'Local snapshot',
      },
      {
        key: 'Rows',
        value: 3,
      },
    ],
  },
  'platform-inventory-stock-grid': {
    dataset: {
      label: 'Recorded sku rows',
      columns: [
        {
          key: 'column0',
          label: 'SKU',
          type: 'text',
        },
        {
          key: 'column1',
          label: 'Reserved',
          type: 'number',
          editor: {
            type: 'number',
            min: 0,
            step: 1,
          },
        },
        {
          key: 'column2',
          label: 'Available',
          type: 'number',
        },
      ],
      rows: [
        {
          id: '1',
          cells: {
            column0: 'CTL-11',
            column1: 4,
            column2: 19,
          },
        },
        {
          id: '2',
          cells: {
            column0: 'RCK-02',
            column1: 0,
            column2: 8,
          },
        },
        {
          id: '3',
          cells: {
            column0: 'CAB-51',
            column1: 2,
            column2: 0,
          },
        },
      ],
      bulkSelect: true,
    },
    facts: [
      {
        key: 'Scope',
        value: 'Local snapshot',
      },
      {
        key: 'Rows',
        value: 3,
      },
    ],
  },
  'platform-service-overview': {
    cards: [
      {
        label: 'p95 latency',
        value: 124,
        unit: 'ms',
      },
      {
        label: 'Errors',
        value: 0,
        unit: 'events',
      },
      {
        label: 'Transactions',
        value: 880,
        unit: 'requests',
      },
    ],
    line: {
      label: 'Daily requests',
      data: [
        {
          label: '01',
          value: 603,
        },
        {
          label: '02',
          value: 724,
        },
        {
          label: '03',
          value: 695,
        },
        {
          label: '04',
          value: 880,
        },
      ],
    },
    breakdown: {
      label: 'Requests by route',
      data: [
        {
          label: 'API',
          value: 510,
        },
        {
          label: 'Web',
          value: 280,
        },
        {
          label: 'Jobs',
          value: 90,
        },
      ],
      unit: 'requests',
      showScale: true,
    },
    source: 'Source: synthetic demo snapshot; no live feed.',
  },
  'platform-revenue-overview': {
    cards: [
      {
        label: 'Gross',
        value: 12400,
        unit: 'USD',
      },
      {
        label: 'Refunds',
        value: 240,
        unit: 'USD',
      },
      {
        label: 'Net',
        value: 12160,
        unit: 'USD',
      },
    ],
    line: {
      label: 'Net by week (USD)',
      data: [
        {
          label: '01',
          value: 8700,
        },
        {
          label: '02',
          value: 9200,
        },
        {
          label: '03',
          value: 10040,
        },
        {
          label: '04',
          value: 12160,
        },
      ],
    },
    breakdown: {
      label: 'Revenue by channel',
      data: [
        {
          label: 'Direct',
          value: 8300,
        },
        {
          label: 'Partner',
          value: 3340,
        },
        {
          label: 'Trial',
          value: 760,
        },
      ],
      unit: 'USD',
      showScale: true,
    },
    source: 'Source: synthetic demo snapshot; no live feed.',
  },
  'platform-agent-usage-overview': {
    cards: [
      {
        label: 'Input',
        value: 48000,
        unit: 'tokens',
      },
      {
        label: 'Output',
        value: 8800,
        unit: 'tokens',
      },
      {
        label: 'Completed',
        value: 24,
        unit: 'runs',
      },
    ],
    line: {
      label: 'Completed runs',
      data: [
        {
          label: '01',
          value: 18,
        },
        {
          label: '02',
          value: 21,
        },
        {
          label: '03',
          value: 19,
        },
        {
          label: '04',
          value: 24,
        },
      ],
    },
    breakdown: {
      label: 'Runs by queue',
      data: [
        {
          label: 'Review',
          value: 12,
        },
        {
          label: 'Analysis',
          value: 9,
        },
        {
          label: 'Export',
          value: 3,
        },
      ],
      unit: 'runs',
      showScale: true,
    },
    source: 'Source: synthetic demo snapshot; no live feed.',
    matrix: {
      label: 'Coverage by day',
      columns: ['Mon', 'Tue', 'Wed'],
      rows: [
        {
          label: 'Team A',
          values: [0, 4, null],
        },
        {
          label: 'Team B',
          values: [1, 0, 3],
        },
      ],
    },
  },
  'platform-quality-overview': {
    cards: [
      {
        label: 'Executed',
        value: 112,
        unit: 'checks',
      },
      {
        label: 'Passed',
        value: 109,
        unit: 'checks',
      },
      {
        label: 'Defects',
        value: 3,
        unit: 'issues',
      },
    ],
    line: {
      label: 'Executed checks',
      data: [
        {
          label: '01',
          value: 72,
        },
        {
          label: '02',
          value: 80,
        },
        {
          label: '03',
          value: 96,
        },
        {
          label: '04',
          value: 112,
        },
      ],
    },
    breakdown: {
      label: 'Defects by area',
      data: [
        {
          label: 'Forms',
          value: 0,
        },
        {
          label: 'Tables',
          value: 2,
        },
        {
          label: 'Shell',
          value: 1,
        },
      ],
      unit: 'issues',
      showScale: true,
    },
    source: 'Source: synthetic demo snapshot; no live feed.',
    matrix: {
      label: 'Coverage by day',
      columns: ['Mon', 'Tue', 'Wed'],
      rows: [
        {
          label: 'Team A',
          values: [0, 4, null],
        },
        {
          label: 'Team B',
          values: [1, 0, 3],
        },
      ],
    },
  },
  'platform-event-calendar': {
    context: [
      {
        key: 'Time zone',
        value: 'UTC',
      },
    ],
    schedule: {
      label: 'Recorded month',
      date: '2026-11-09',
      view: 'month',
      events: [
        {
          id: '0',
          title: 'Launch review',
          date: '2026-11-09',
          start: '09:30',
          end: '10:00',
        },
        {
          id: '1',
          title: 'Team retrospective',
          date: '2026-11-13',
          start: '16:00',
          end: '16:45',
        },
      ],
    },
  },
  'platform-resource-booking': {
    context: [
      {
        key: 'Scope',
        value: 'Confirmed bookings supplied by caller',
      },
    ],
    schedule: {
      label: 'Recorded week',
      date: '2026-11-09',
      view: 'week',
      events: [
        {
          id: '0',
          title: 'Studio A',
          date: '2026-11-09',
          start: '09:00',
          end: '10:30',
        },
        {
          id: '1',
          title: 'Field kit',
          date: '2026-11-11',
          start: '14:00',
          end: '16:00',
        },
      ],
    },
  },
  'platform-shift-roster': {
    context: [
      {
        key: 'Coverage',
        value: 'Handoff 12:30–13:00 UTC',
      },
    ],
    schedule: {
      label: 'Recorded day',
      date: '2026-11-09',
      view: 'day',
      events: [
        {
          id: '0',
          title: 'Early shift',
          date: '2026-11-09',
          start: '07:00',
          end: '12:30',
        },
        {
          id: '1',
          title: 'Late shift',
          date: '2026-11-09',
          start: '13:00',
          end: '18:00',
        },
      ],
    },
  },
  'platform-appointment-agenda': {
    context: [
      {
        key: 'Delivery',
        value: 'Read only',
      },
    ],
    schedule: {
      label: 'Recorded agenda',
      date: '2026-11-09',
      view: 'agenda',
      events: [
        {
          id: '0',
          title: 'Initial consultation',
          date: '2026-11-09',
          start: '09:00',
          end: '09:30',
        },
        {
          id: '1',
          title: 'Follow-up',
          date: '2026-11-10',
          start: '11:00',
          end: '11:30',
        },
      ],
    },
  },
  'platform-release-roadmap': {
    tasks: [
      {
        label: 'Candidate freeze',
        start: '2026-11-04',
        end: '2026-11-06',
        progress: 100,
        dependencies: [],
      },
      {
        label: 'Build verification',
        start: '2026-11-06',
        end: '2026-11-10',
        progress: 65,
        dependencies: ['Candidate freeze'],
      },
      {
        label: 'Rollout review',
        start: '2026-11-11',
        end: '2026-11-13',
        progress: 0,
        dependencies: ['Build verification'],
      },
    ],
    milestones: [
      {
        title: 'Candidate freeze',
        date: '2026-11-06',
        detail: 'Scheduled milestone; caller owns the source of truth.',
        state: 'complete',
      },
      {
        title: 'Build verification',
        date: '2026-11-10',
        detail: 'Scheduled milestone; caller owns the source of truth.',
        state: 'active',
      },
      {
        title: 'Rollout review',
        date: '2026-11-13',
        detail: 'Scheduled milestone; caller owns the source of truth.',
        state: 'pending',
      },
    ],
  },
  'platform-onboarding-roadmap': {
    tasks: [
      {
        label: 'Access setup',
        start: '2026-11-02',
        end: '2026-11-05',
        progress: 100,
        dependencies: [],
      },
      {
        label: 'Data mapping',
        start: '2026-11-05',
        end: '2026-11-09',
        progress: 50,
        dependencies: ['Access setup'],
      },
      {
        label: 'Team walkthrough',
        start: '2026-11-10',
        end: '2026-11-13',
        progress: 0,
        dependencies: ['Data mapping'],
      },
    ],
    milestones: [
      {
        title: 'Access setup',
        date: '2026-11-05',
        detail: 'Scheduled milestone; caller owns the source of truth.',
        state: 'complete',
      },
      {
        title: 'Data mapping',
        date: '2026-11-09',
        detail: 'Scheduled milestone; caller owns the source of truth.',
        state: 'active',
      },
      {
        title: 'Team walkthrough',
        date: '2026-11-13',
        detail: 'Scheduled milestone; caller owns the source of truth.',
        state: 'pending',
      },
    ],
  },
  'platform-content-roadmap': {
    tasks: [
      {
        label: 'Draft',
        start: '2026-11-01',
        end: '2026-11-07',
        progress: 100,
        dependencies: [],
      },
      {
        label: 'Fact check',
        start: '2026-11-07',
        end: '2026-11-11',
        progress: 50,
        dependencies: ['Draft'],
      },
      {
        label: 'Publish review',
        start: '2026-11-12',
        end: '2026-11-15',
        progress: 0,
        dependencies: ['Fact check'],
      },
    ],
    milestones: [
      {
        title: 'Draft',
        date: '2026-11-07',
        detail: 'Scheduled milestone; caller owns the source of truth.',
        state: 'complete',
      },
      {
        title: 'Fact check',
        date: '2026-11-11',
        detail: 'Scheduled milestone; caller owns the source of truth.',
        state: 'active',
      },
      {
        title: 'Publish review',
        date: '2026-11-15',
        detail: 'Scheduled milestone; caller owns the source of truth.',
        state: 'pending',
      },
    ],
  },
  'platform-migration-roadmap': {
    tasks: [
      {
        label: 'Rehearsal',
        start: '2026-11-02',
        end: '2026-11-05',
        progress: 100,
        dependencies: [],
      },
      {
        label: 'Reconcile sample data',
        start: '2026-11-06',
        end: '2026-11-10',
        progress: 70,
        dependencies: ['Rehearsal'],
      },
      {
        label: 'Cutover decision',
        start: '2026-11-11',
        end: '2026-11-15',
        progress: 0,
        dependencies: ['Reconcile sample data'],
      },
    ],
    milestones: [
      {
        title: 'Rehearsal',
        date: '2026-11-05',
        detail: 'Scheduled milestone; caller owns the source of truth.',
        state: 'complete',
      },
      {
        title: 'Reconcile sample data',
        date: '2026-11-10',
        detail: 'Scheduled milestone; caller owns the source of truth.',
        state: 'active',
      },
      {
        title: 'Cutover decision',
        date: '2026-11-15',
        detail: 'Scheduled milestone; caller owns the source of truth.',
        state: 'pending',
      },
    ],
  },
  'platform-delivery-board': {
    lanes: [
      {
        id: '0',
        label: 'Ready',
        items: [
          {
            id: '0-0',
            title: 'Review accessibility',
            detail: 'Check the narrow layout.',
          },
          {
            id: '0-1',
            title: 'Refresh copy',
            detail: 'Bring the copy in line with the release.',
          },
        ],
      },
      {
        id: '1',
        label: 'In progress',
        items: [
          {
            id: '1-0',
            title: 'Build release notes',
            detail: 'Attach source references.',
          },
        ],
      },
      {
        id: '2',
        label: 'Verified',
        items: [
          {
            id: '2-0',
            title: 'Navigation',
            detail: 'All routes reviewed.',
          },
        ],
      },
    ],
    note: 'Read-only snapshot. Stage changes are owned by the host.',
  },
  'platform-sales-board': {
    lanes: [
      {
        id: '0',
        label: 'Qualified',
        items: [
          {
            id: '0-0',
            title: 'Northline',
            detail: 'Needs a scope review.',
          },
        ],
      },
      {
        id: '1',
        label: 'Discovery',
        items: [
          {
            id: '1-0',
            title: 'Signal Yard',
            detail: 'Awaiting documented requirements.',
          },
          {
            id: '1-1',
            title: 'Archive Lab',
            detail: 'Intake is complete.',
          },
        ],
      },
      {
        id: '2',
        label: 'Proposal',
        items: [],
      },
    ],
    note: 'Read-only snapshot. Stage changes are owned by the host.',
  },
  'platform-content-board': {
    lanes: [
      {
        id: '0',
        label: 'Draft',
        items: [
          {
            id: '0-0',
            title: 'Keyboard guide',
            detail: 'Needs examples.',
          },
        ],
      },
      {
        id: '1',
        label: 'Editorial review',
        items: [
          {
            id: '1-0',
            title: 'Component release',
            detail: 'Checked for API accuracy.',
          },
        ],
      },
      {
        id: '2',
        label: 'Published',
        items: [
          {
            id: '2-0',
            title: 'Theme notes',
            detail: 'Synced to this edition.',
          },
        ],
      },
    ],
    note: 'Read-only snapshot. Stage changes are owned by the host.',
  },
  'platform-incident-board': {
    lanes: [
      {
        id: '0',
        label: 'Investigating',
        items: [
          {
            id: '0-0',
            title: 'Queue lag',
            detail: 'Operations reviewing traces.',
          },
        ],
      },
      {
        id: '1',
        label: 'Mitigated',
        items: [
          {
            id: '1-0',
            title: 'Replica errors',
            detail: 'Traffic shifted to healthy replica.',
          },
        ],
      },
      {
        id: '2',
        label: 'Follow-up',
        items: [
          {
            id: '2-0',
            title: 'Recovery report',
            detail: 'Record evidence before closing.',
          },
        ],
      },
    ],
    note: 'Read-only snapshot. Stage changes are owned by the host.',
  },
  'platform-workspace-setup': {
    steps: [
      {
        label: 'Workspace',
        state: 'current',
      },
      {
        label: 'Team',
        state: 'pending',
      },
      {
        label: 'Review',
        state: 'pending',
      },
    ],
    fields: [
      {
        name: 'workspace',
        label: 'Workspace name',
        type: 'text',
        value: 'Northline Studio',
        required: true,
      },
      {
        name: 'url',
        label: 'Workspace website',
        type: 'url',
        value: '',
        required: true,
      },
    ],
    submitLabel: 'Continue to team',
  },
  'platform-registration-intake': {
    steps: [
      {
        label: 'Account',
        state: 'current',
      },
      {
        label: 'Verify',
        state: 'pending',
      },
      {
        label: 'Ready',
        state: 'pending',
      },
    ],
    fields: [
      {
        name: 'email',
        label: 'Email',
        type: 'email',
        value: '',
        required: true,
        autocomplete: 'email',
      },
      {
        name: 'secret',
        label: 'Password',
        type: 'password',
        value: '',
        required: true,
        autocomplete: 'new-password',
      },
    ],
    submitLabel: 'Create account',
  },
  'platform-notification-settings': {
    steps: [],
    fields: [
      {
        name: 'email',
        label: 'Notification address',
        type: 'email',
        value: 'ops@example.test',
        required: true,
        autocomplete: 'email',
        hint: 'Use a shared operational address.',
        error: 'Example server response: this address requires verification.',
      },
      {
        name: 'routing',
        label: 'Routing notes',
        type: 'textarea',
        value: 'Send routine reports to the operations mailbox.',
        required: true,
      },
    ],
    submitLabel: 'Save settings',
  },
  'platform-publication-editor': {
    steps: [
      {
        label: 'Metadata',
        state: 'current',
      },
      {
        label: 'Review',
        state: 'pending',
      },
      {
        label: 'Publish',
        state: 'pending',
      },
    ],
    fields: [
      {
        name: 'headline',
        label: 'Headline',
        type: 'text',
        value: 'Notes from the workbench',
        required: true,
      },
      {
        name: 'draft',
        label: 'Draft',
        type: 'textarea',
        value: 'Start with the decision, then add supporting context.',
        required: true,
      },
    ],
    submitLabel: 'Save draft',
  },
  'platform-copilot-thread': {
    messages: [
      {
        speaker: 'Operator',
        text: 'Summarize the build handoff.',
        timestamp: '09:15 UTC',
      },
      {
        speaker: 'Build assistant',
        text: 'The build is ready for review. No release has been executed.',
        timestamp: '09:16 UTC',
      },
    ],
    usage: {
      label: 'Context used',
      value: 3200,
      max: 8192,
      unit: ' tokens',
    },
    provenance: [
      {
        key: 'Mode',
        value: 'Recorded transcript',
      },
      {
        key: 'Execution',
        value: 'Not connected',
      },
    ],
    continuation: {
      label: 'Review the source workflow',
      href: '/blocks/platform-release-roadmap/',
    },
  },
  'platform-agent-review-thread': {
    messages: [
      {
        speaker: 'Operator',
        text: 'Which records still need approval?',
        timestamp: '09:15 UTC',
      },
      {
        speaker: 'Review agent',
        text: 'Two items require a human reviewer. No decisions were made.',
        timestamp: '09:16 UTC',
      },
    ],
    usage: {
      label: 'Context used',
      value: 4300,
      max: 8192,
      unit: ' tokens',
    },
    provenance: [
      {
        key: 'Mode',
        value: 'Recorded transcript',
      },
      {
        key: 'Execution',
        value: 'Not connected',
      },
    ],
    continuation: {
      label: 'Review the source workflow',
      href: '/blocks/platform-release-roadmap/',
    },
  },
  'platform-support-transcript': {
    messages: [
      {
        speaker: 'Operator',
        text: 'Is the queue healthy again?',
        timestamp: '09:15 UTC',
      },
      {
        speaker: 'Support operator',
        text: 'It is processing new work. A monitoring window remains open.',
        timestamp: '09:16 UTC',
      },
    ],
    usage: {
      label: 'Context used',
      value: 1200,
      max: 8192,
      unit: ' tokens',
    },
    provenance: [
      {
        key: 'Mode',
        value: 'Recorded transcript',
      },
      {
        key: 'Execution',
        value: 'Not connected',
      },
    ],
    continuation: {
      label: 'Review the source workflow',
      href: '/blocks/platform-release-roadmap/',
    },
  },
  'platform-research-thread': {
    messages: [
      {
        speaker: 'Operator',
        text: 'What does the sample establish?',
        timestamp: '09:15 UTC',
      },
      {
        speaker: 'Research assistant',
        text: 'It establishes the observed result only, not a general success rate.',
        timestamp: '09:16 UTC',
      },
    ],
    usage: {
      label: 'Context used',
      value: 6100,
      max: 8192,
      unit: ' tokens',
    },
    provenance: [
      {
        key: 'Mode',
        value: 'Recorded transcript',
      },
      {
        key: 'Execution',
        value: 'Not connected',
      },
    ],
    continuation: {
      label: 'Review the source workflow',
      href: '/blocks/platform-release-roadmap/',
    },
  },
  'platform-store-catalog': {
    products: [
      {
        label: 'Rack console',
        price: '$120',
        stock: 'available',
        sku: 'ITEM-01',
        description: 'Example catalog record.',
      },
      {
        label: 'Console cable',
        price: '$24',
        stock: 'backorder',
        sku: 'ITEM-02',
        description: 'Example catalog record.',
      },
      {
        label: 'Patch kit',
        price: '$32',
        stock: 'unavailable',
        sku: 'ITEM-03',
        description: 'Example catalog record.',
      },
    ],
    filters: {
      fields: [
        {
          name: 'stock',
          label: 'Availability',
          type: 'select',
          options: [
            {
              value: 'all',
              label: 'Any stock',
            },
            {
              value: 'available',
              label: 'Available',
            },
          ],
        },
      ],
    },
  },
  'platform-service-marketplace': {
    products: [
      {
        label: 'UX audit',
        price: 'From $650',
        stock: 'available',
        sku: 'ITEM-01',
        description: 'Example catalog record.',
      },
      {
        label: 'Design migration',
        price: 'Quoted',
        stock: 'available',
        sku: 'ITEM-02',
        description: 'Example catalog record.',
      },
      {
        label: 'Training seat',
        price: '$120',
        stock: 'backorder',
        sku: 'ITEM-03',
        description: 'Example catalog record.',
      },
    ],
  },
  'platform-digital-downloads': {
    products: [
      {
        label: 'TUI starter',
        price: '$24',
        stock: 'available',
        sku: 'ITEM-01',
        description: 'Example catalog record.',
      },
      {
        label: 'Ops template',
        price: '$40',
        stock: 'available',
        sku: 'ITEM-02',
        description: 'Example catalog record.',
      },
      {
        label: 'Archive edition',
        price: 'Not for sale',
        stock: 'unavailable',
        sku: 'ITEM-03',
        description: 'Example catalog record.',
      },
    ],
  },
  'platform-equipment-catalog': {
    products: [
      {
        label: 'Field recorder',
        price: '$85',
        stock: 'available',
        sku: 'ITEM-01',
        description: 'Example catalog record.',
      },
      {
        label: 'Power bank',
        price: '$34',
        stock: 'unavailable',
        sku: 'ITEM-02',
        description: 'Example catalog record.',
      },
      {
        label: 'Relay adapter',
        price: '$28',
        stock: 'backorder',
        sku: 'ITEM-03',
        description: 'Example catalog record.',
      },
    ],
  },
  'platform-checkout-review': {
    items: [
      {
        label: 'Rack console',
        quantity: 1,
        subtotal: '$120.00',
      },
      {
        label: 'Patch kit',
        quantity: 1,
        subtotal: '$32.00',
      },
    ],
    totals: [
      {
        key: 'Tax',
        value: '$12.16',
      },
      {
        key: 'Total',
        value: '$164.16',
      },
    ],
    returnLink: {
      label: 'Back to catalog',
      href: '/blocks/platform-store-catalog/',
    },
  },
  'platform-cart-summary': {
    items: [
      {
        label: 'Console cable',
        quantity: 2,
        subtotal: '$48.00',
      },
      {
        label: 'Relay adapter',
        quantity: 1,
        subtotal: '$28.00',
      },
    ],
    totals: [
      {
        key: 'Subtotal',
        value: '$76.00',
      },
      {
        key: 'Tax',
        value: 'Not calculated',
      },
    ],
    returnLink: {
      label: 'Back to catalog',
      href: '/blocks/platform-store-catalog/',
    },
  },
  'platform-order-receipt': {
    items: [
      {
        label: 'Research template',
        quantity: 1,
        subtotal: '$40.00',
      },
    ],
    totals: [
      {
        key: 'Paid',
        value: '$40.00',
      },
      {
        key: 'Receipt ID',
        value: 'R-0064',
      },
    ],
    returnLink: {
      label: 'Back to catalog',
      href: '/blocks/platform-store-catalog/',
    },
  },
  'platform-subscription-invoice': {
    items: [
      {
        label: 'Team seats',
        quantity: 4,
        subtotal: '$120.00',
      },
      {
        label: 'Proration credit',
        quantity: 1,
        subtotal: '-$12.00',
      },
    ],
    totals: [
      {
        key: 'Period',
        value: 'November 2026',
      },
      {
        key: 'Amount due',
        value: '$108.00',
      },
    ],
    returnLink: {
      label: 'Back to catalog',
      href: '/blocks/platform-store-catalog/',
    },
  },
  'platform-saas-pricing': {
    plans: [
      {
        name: 'Solo',
        price: '$12 / month',
        features: ['One workspace', 'Export reports'],
        featured: false,
      },
      {
        name: 'Team',
        price: '$30 / seat',
        features: ['Shared reviews', 'Team access'],
        featured: true,
      },
      {
        name: 'Enterprise',
        price: 'Contact',
        features: ['SSO planning', 'Contract review'],
        featured: false,
      },
    ],
    questions: [
      {
        term: 'What happens if I add a seat?',
        answer: 'Your next invoice reflects the host’s configured prorating rules.',
      },
    ],
    note: 'Example amounts only; no purchase is connected.',
  },
  'platform-service-packages': {
    plans: [
      {
        name: 'Audit',
        price: '$600',
        features: ['Written findings'],
        featured: false,
      },
      {
        name: 'Migration',
        price: 'Quoted',
        features: ['Migration plan', 'Implementation review'],
        featured: true,
      },
      {
        name: 'Support',
        price: '$150 / hour',
        features: ['Follow-up window'],
        featured: false,
      },
    ],
    questions: [
      {
        term: 'How is scope confirmed?',
        answer: 'The service owner reviews requirements and provides a written estimate.',
      },
    ],
    note: 'Example amounts only; no purchase is connected.',
  },
  'platform-support-plans': {
    plans: [
      {
        name: 'Community',
        price: 'Included',
        features: ['Public guides'],
        featured: false,
      },
      {
        name: 'Priority',
        price: '$79 / month',
        features: ['Business-hour queue'],
        featured: true,
      },
      {
        name: 'Dedicated',
        price: 'Contract',
        features: ['Named support contact'],
        featured: false,
      },
    ],
    questions: [
      {
        term: 'Is response time a guarantee?',
        answer: 'Only an executed agreement defines a contractual response window.',
      },
    ],
    note: 'Example amounts only; no purchase is connected.',
  },
  'platform-usage-plans': {
    plans: [
      {
        name: 'Sandbox',
        price: 'Included',
        features: ['1,000 sample units'],
        featured: false,
      },
      {
        name: 'Metered',
        price: '$0.02 / unit',
        features: ['Usage reports'],
        featured: true,
      },
      {
        name: 'Committed',
        price: 'Contract',
        features: ['Custom quota'],
        featured: false,
      },
    ],
    questions: [
      {
        term: 'How is usage measured?',
        answer: 'The billing provider supplies the meter and published usage rules.',
      },
    ],
    note: 'Example amounts only; no purchase is connected.',
  },
  'platform-help-desk': {
    sections: [
      {
        label: 'Getting started',
        entries: [
          {
            question: 'Where do I start?',
            answer: 'Begin by creating a project workspace.',
            link: {
              label: 'Open reference',
              href: '/blocks/platform-workspace-setup/',
            },
          },
        ],
      },
      {
        label: 'Status',
        entries: [
          {
            question: 'How do I check availability?',
            answer: 'Open the latest caller-supplied service snapshot.',
            link: {
              label: 'Open reference',
              href: '/blocks/platform-service-overview/',
            },
          },
        ],
      },
    ],
  },
  'platform-product-faq': {
    sections: [
      {
        label: 'Ordering',
        entries: [
          {
            question: 'Does this place an order?',
            answer: 'No. An authorized checkout endpoint is required.',
            link: {
              label: 'Open reference',
              href: '/blocks/platform-store-catalog/',
            },
          },
        ],
      },
      {
        label: 'Pricing',
        entries: [
          {
            question: 'Where can I review plans?',
            answer: 'Compare scope and terms before committing.',
            link: {
              label: 'Open reference',
              href: '/blocks/platform-saas-pricing/',
            },
          },
        ],
      },
    ],
  },
  'platform-incident-recovery-guide': {
    sections: [
      {
        label: 'Verify',
        entries: [
          {
            question: 'How do I confirm recovery?',
            answer: 'Compare current signals against the last trusted baseline.',
            link: {
              label: 'Open reference',
              href: '/blocks/platform-service-overview/',
            },
          },
        ],
      },
      {
        label: 'Follow-up',
        entries: [
          {
            question: 'Where do I log the result?',
            answer: 'Use the release milestones and write down unresolved items.',
            link: {
              label: 'Open reference',
              href: '/blocks/platform-release-roadmap/',
            },
          },
        ],
      },
    ],
  },
  'platform-booking-help': {
    sections: [
      {
        label: 'Bookings',
        entries: [
          {
            question: 'Which slots are shown?',
            answer: 'Only caller-supplied bookings appear here.',
            link: {
              label: 'Open reference',
              href: '/blocks/platform-resource-booking/',
            },
          },
        ],
      },
      {
        label: 'Changes',
        entries: [
          {
            question: 'How do I reschedule?',
            answer: 'Use the booking owner’s process before updating the calendar.',
            link: {
              label: 'Open reference',
              href: '/blocks/platform-resource-booking/',
            },
          },
        ],
      },
    ],
  },
  'platform-audit-record': {
    record: {
      label: 'AUD-109',
      state: 'REVIEW',
      facts: [
        {
          key: 'Scope',
          value: 'Policy sync',
        },
        {
          key: 'Recorded by',
          value: 'Operations',
        },
      ],
      evidence: [
        {
          label: 'Evidence source',
          detail: 'Sample configuration digest is available to the owner.',
        },
      ],
    },
    history: [
      {
        title: 'Record created',
        date: '2026-11-08',
        detail: 'Source supplied snapshot.',
        state: 'complete',
      },
      {
        title: 'Review pending',
        date: '2026-11-09',
        detail: 'No action was dispatched.',
        state: 'pending',
      },
    ],
  },
  'platform-deployment-record': {
    record: {
      label: 'DEP-042',
      state: 'HOLD',
      facts: [
        {
          key: 'Environment',
          value: 'Staging',
        },
        {
          key: 'Candidate',
          value: '2026.11',
        },
      ],
      evidence: [
        {
          label: 'Reason for hold',
          detail: 'Verification has not yet been approved.',
        },
      ],
    },
    history: [
      {
        title: 'Record created',
        date: '2026-11-08',
        detail: 'Source supplied snapshot.',
        state: 'complete',
      },
      {
        title: 'Review pending',
        date: '2026-11-09',
        detail: 'No action was dispatched.',
        state: 'pending',
      },
    ],
  },
  'platform-file-record': {
    record: {
      label: 'runbook.md',
      state: 'READ ONLY',
      facts: [
        {
          key: 'File size',
          value: '1429 bytes',
        },
        {
          key: 'Format',
          value: 'Markdown',
        },
      ],
      evidence: [
        {
          label: 'Record scope',
          detail: 'Only metadata was supplied.',
        },
      ],
    },
    history: [
      {
        title: 'Record created',
        date: '2026-11-08',
        detail: 'Source supplied snapshot.',
        state: 'complete',
      },
      {
        title: 'Review pending',
        date: '2026-11-09',
        detail: 'No action was dispatched.',
        state: 'pending',
      },
    ],
  },
  'platform-fulfillment-record': {
    record: {
      label: 'FUL-022',
      state: 'PACKED',
      facts: [
        {
          key: 'Carrier',
          value: 'Not assigned',
        },
        {
          key: 'Destination',
          value: 'On file',
        },
      ],
      evidence: [
        {
          label: 'Tracking state',
          detail: 'Tracking is not available.',
        },
      ],
    },
    history: [
      {
        title: 'Record created',
        date: '2026-11-08',
        detail: 'Source supplied snapshot.',
        state: 'complete',
      },
      {
        title: 'Review pending',
        date: '2026-11-09',
        detail: 'No action was dispatched.',
        state: 'pending',
      },
    ],
  },
  'platform-service-topology': {
    graph: {
      label: 'Recorded workflow',
      nodes: [
        {
          id: '0',
          label: 'Gateway',
        },
        {
          id: '1',
          label: 'Queue',
        },
        {
          id: '2',
          label: 'Worker',
        },
      ],
      edges: [
        {
          label: 'Accepts',
          from: '0',
          to: '1',
        },
        {
          label: 'Dispatches',
          from: '1',
          to: '2',
        },
      ],
    },
    nodesState: [
      {
        label: 'Gateway',
        status: 'Observed',
        detail: 'Caller-supplied fixture state.',
      },
      {
        label: 'Queue',
        status: 'Pending',
        detail: 'Caller-supplied fixture state.',
      },
      {
        label: 'Worker',
        status: 'Not reported',
        detail: 'Caller-supplied fixture state.',
      },
    ],
    legend: [
      {
        key: 'Mode',
        value: 'Static topology',
      },
    ],
  },
  'platform-event-flow': {
    graph: {
      label: 'Recorded workflow',
      nodes: [
        {
          id: '0',
          label: 'Capture',
        },
        {
          id: '1',
          label: 'Validate',
        },
        {
          id: '2',
          label: 'Store',
        },
      ],
      edges: [
        {
          label: 'Submits',
          from: '0',
          to: '1',
        },
        {
          label: 'Persists',
          from: '1',
          to: '2',
        },
      ],
    },
    nodesState: [
      {
        label: 'Capture',
        status: 'Observed',
        detail: 'Caller-supplied fixture state.',
      },
      {
        label: 'Validate',
        status: 'Pending',
        detail: 'Caller-supplied fixture state.',
      },
      {
        label: 'Store',
        status: 'Not reported',
        detail: 'Caller-supplied fixture state.',
      },
    ],
    legend: [
      {
        key: 'Mode',
        value: 'Static topology',
      },
    ],
  },
  'platform-digital-twin-view': {
    graph: {
      label: 'Recorded workflow',
      nodes: [
        {
          id: '0',
          label: 'Sensor',
        },
        {
          id: '1',
          label: 'Replica',
        },
        {
          id: '2',
          label: 'Observer',
        },
      ],
      edges: [
        {
          label: 'Samples',
          from: '0',
          to: '1',
        },
        {
          label: 'Reads',
          from: '1',
          to: '2',
        },
      ],
    },
    nodesState: [
      {
        label: 'Sensor',
        status: 'Observed',
        detail: 'Caller-supplied fixture state.',
      },
      {
        label: 'Replica',
        status: 'Pending',
        detail: 'Caller-supplied fixture state.',
      },
      {
        label: 'Observer',
        status: 'Not reported',
        detail: 'Caller-supplied fixture state.',
      },
    ],
    legend: [
      {
        key: 'Mode',
        value: 'Static topology',
      },
    ],
  },
  'platform-approval-topology': {
    graph: {
      label: 'Recorded workflow',
      nodes: [
        {
          id: '0',
          label: 'Requester',
        },
        {
          id: '1',
          label: 'Reviewer',
        },
        {
          id: '2',
          label: 'Owner',
        },
      ],
      edges: [
        {
          label: 'Requests',
          from: '0',
          to: '1',
        },
        {
          label: 'Escalates',
          from: '1',
          to: '2',
        },
      ],
    },
    nodesState: [
      {
        label: 'Requester',
        status: 'Observed',
        detail: 'Caller-supplied fixture state.',
      },
      {
        label: 'Reviewer',
        status: 'Pending',
        detail: 'Caller-supplied fixture state.',
      },
      {
        label: 'Owner',
        status: 'Not reported',
        detail: 'Caller-supplied fixture state.',
      },
    ],
    legend: [
      {
        key: 'Mode',
        value: 'Static topology',
      },
    ],
  },
  'platform-account-profile': {
    profile: {
      name: 'Rae Nguyen',
      initials: 'RN',
      position: 'Workspace member',
      status: 'ACTIVE',
      facts: [
        {
          key: 'Region',
          value: 'Global',
        },
        {
          key: 'Plan',
          value: 'Team',
        },
      ],
    },
    activity: [
      {
        title: 'Record opened',
        date: '2026-11-07',
        detail: 'Initial details recorded.',
        state: 'complete',
      },
      {
        title: 'Profile review',
        date: '2026-11-09',
        detail: 'No new change submitted.',
        state: 'pending',
      },
    ],
  },
  'platform-customer-profile': {
    profile: {
      name: 'Northline Studio',
      initials: 'NS',
      position: 'Customer account',
      status: 'REVIEW',
      facts: [
        {
          key: 'Account ID',
          value: 'AC-221',
        },
        {
          key: 'Owner',
          value: 'Support team',
        },
      ],
    },
    activity: [
      {
        title: 'Record opened',
        date: '2026-11-07',
        detail: 'Initial details recorded.',
        state: 'complete',
      },
      {
        title: 'Profile review',
        date: '2026-11-09',
        detail: 'No new change submitted.',
        state: 'pending',
      },
    ],
  },
  'platform-staff-profile': {
    profile: {
      name: 'Kiran Bell',
      initials: 'KB',
      position: 'Design operations',
      status: 'MEMBER',
      facts: [
        {
          key: 'Team',
          value: 'Interface',
        },
        {
          key: 'Role',
          value: 'Reviewer',
        },
      ],
    },
    activity: [
      {
        title: 'Record opened',
        date: '2026-11-07',
        detail: 'Initial details recorded.',
        state: 'complete',
      },
      {
        title: 'Profile review',
        date: '2026-11-09',
        detail: 'No new change submitted.',
        state: 'pending',
      },
    ],
  },
  'platform-partner-profile': {
    profile: {
      name: 'Signal Yard',
      initials: 'SY',
      position: 'Implementation partner',
      status: 'ONBOARDING',
      facts: [
        {
          key: 'Scope',
          value: 'Integration',
        },
        {
          key: 'Agreement',
          value: 'In review',
        },
      ],
    },
    activity: [
      {
        title: 'Record opened',
        date: '2026-11-07',
        detail: 'Initial details recorded.',
        state: 'complete',
      },
      {
        title: 'Profile review',
        date: '2026-11-09',
        detail: 'No new change submitted.',
        state: 'pending',
      },
    ],
  },
  'platform-product-comparison': {
    options: [
      {
        label: 'Field kit',
      },
      {
        label: 'Bench kit',
      },
    ],
    criteria: [
      {
        label: 'Use case',
        values: ['Portable', 'Fixed bench'],
      },
      {
        label: 'Power',
        values: ['Battery', 'AC'],
      },
      {
        label: 'Warranty',
        values: ['1 year', null],
      },
    ],
    note: 'Not reported means the caller supplied no value.',
  },
  'platform-vendor-comparison': {
    options: [
      {
        label: 'Vendor A',
      },
      {
        label: 'Vendor B',
      },
      {
        label: 'Vendor C',
      },
    ],
    criteria: [
      {
        label: 'Audit record',
        values: ['Provided', 'Pending', null],
      },
      {
        label: 'Data retention',
        values: ['30 days', '90 days', 'Negotiated'],
      },
      {
        label: 'Export',
        values: ['CSV', 'JSON', 'CSV'],
      },
    ],
    note: 'Not reported means the caller supplied no value.',
  },
  'platform-plan-feature-matrix': {
    options: [
      {
        label: 'Solo',
      },
      {
        label: 'Team',
      },
      {
        label: 'Enterprise',
      },
    ],
    criteria: [
      {
        label: 'Seats',
        values: ['1', 'Up to 20', 'Contract'],
      },
      {
        label: 'Review queue',
        values: ['No', 'Yes', 'Yes'],
      },
      {
        label: 'SAML',
        values: ['No', 'No', 'Yes'],
      },
    ],
    note: 'Not reported means the caller supplied no value.',
  },
  'platform-hosting-comparison': {
    options: [
      {
        label: 'Static hosting',
      },
      {
        label: 'Managed compute',
      },
      {
        label: 'Self-hosted',
      },
    ],
    criteria: [
      {
        label: 'Server runtime',
        values: ['No', 'Provided', 'Owned'],
      },
      {
        label: 'Maintenance',
        values: ['Host', 'Shared', 'Operator'],
      },
      {
        label: 'Local access',
        values: [null, 'Optional', 'Supported'],
      },
    ],
    note: 'Not reported means the caller supplied no value.',
  },
  'platform-password-reset-request': {
    mode: 'request',
    alternate: {
      label: 'Back to sign in',
      href: '/blocks/lined-sign-in/',
    },
  },
  'platform-new-password': {
    mode: 'reset',
    alternate: {
      label: 'Back to sign in',
      href: '/blocks/lined-sign-in/',
    },
  },
  'platform-email-verification': {
    mode: 'verify',
    alternate: {
      label: 'Back to sign in',
      href: '/blocks/lined-sign-in/',
    },
    length: 6,
  },
  'platform-step-up-verification': {
    mode: 'verify',
    alternate: {
      label: 'Back to sign in',
      href: '/blocks/lined-sign-in/',
    },
    length: 8,
  },
  'platform-product-cta': {
    steps: [
      {
        title: 'Inspect the catalog',
        description: 'Review caller-supplied products and availability.',
      },
      {
        title: 'Check the terms',
        description: 'Read the scope and pricing before starting.',
      },
    ],
    actions: [
      {
        label: 'Explore products',
        href: '/blocks/platform-store-catalog/',
      },
      {
        label: 'Ask for help',
        href: '/blocks/platform-help-desk/',
      },
    ],
    signal: 'PRODUCT / GUIDE',
  },
  'platform-onboarding-steps': {
    steps: [
      {
        title: 'Provide details',
        description: 'Give the owner’s contact and workspace name.',
      },
      {
        title: 'Confirm access',
        description: 'Invite collaborators after validation.',
      },
      {
        title: 'Review setup',
        description: 'Check ownership and role assignment.',
      },
    ],
    actions: [
      {
        label: 'Open setup',
        href: '/blocks/platform-workspace-setup/',
      },
    ],
    signal: 'SETUP / 03 STEPS',
  },
  'platform-contact-routing': {
    steps: [
      {
        title: 'General support',
        description: 'Use the documented support entry point.',
      },
      {
        title: 'Account proposals',
        description: 'Review plan scope first.',
      },
    ],
    actions: [
      {
        label: 'Open support',
        href: '/blocks/platform-help-desk/',
      },
      {
        label: 'Review plans',
        href: '/blocks/platform-saas-pricing/',
      },
    ],
    signal: 'CONTACT / ROUTING',
  },
  'platform-trial-next-steps': {
    steps: [
      {
        title: 'Inspect the platform',
        description: 'Browse the sample workbench.',
      },
      {
        title: 'Read the release plan',
        description: 'See how a real review flow is organized.',
      },
    ],
    actions: [
      {
        label: 'Open workbench',
        href: '/blocks/platform-specimen/',
      },
      {
        label: 'Read a sample plan',
        href: '/blocks/platform-release-roadmap/',
      },
    ],
    signal: 'TRIAL / SELF GUIDE',
  },
  'platform-empty-results': {
    state: {
      label: 'No matching records',
      detail: 'Try a broader search or review the available catalog.',
      kind: 'empty',
    },
    facts: [
      {
        key: 'Source',
        value: 'Host fixture',
      },
    ],
    next: {
      label: 'Browse records',
      href: '/blocks/platform-file-audit/',
    },
  },
  'platform-permission-blocked': {
    state: {
      label: 'Permission required',
      detail: 'This record is not available with the current access scope.',
      kind: 'blocked',
    },
    facts: [
      {
        key: 'Source',
        value: 'Host fixture',
      },
    ],
    next: {
      label: 'Read access guidance',
      href: '/blocks/platform-help-desk/',
    },
  },
  'platform-sync-pending': {
    state: {
      label: 'Waiting for synchronization',
      detail: 'The most recent requested sync has not been confirmed.',
      kind: 'pending',
    },
    facts: [
      {
        key: 'Source',
        value: 'Host fixture',
      },
    ],
    next: {
      label: 'Inspect service signals',
      href: '/blocks/platform-service-overview/',
    },
  },
  'platform-unavailable-workspace': {
    state: {
      label: 'Workspace unavailable',
      detail: 'The host did not provide a usable workspace snapshot.',
      kind: 'failed',
    },
    facts: [
      {
        key: 'Source',
        value: 'Host fixture',
      },
    ],
    next: {
      label: 'Return to workspace directory',
      href: '/blocks/platform-developer-shell/',
    },
  },
  'platform-hardware-detail': {
    product: {
      label: 'Rack console',
      price: '$120',
      stock: 'available',
      description: 'Synthetic product or service record.',
    },
    specs: [
      {
        key: 'Fulfillment',
        value: 'Contact owner',
      },
      {
        key: 'Price basis',
        value: '$120',
      },
    ],
    variants: {
      name: 'variant',
      options: [
        {
          label: 'US power',
          value: '0',
        },
        {
          label: 'EU power',
          value: '1',
        },
      ],
    },
    next: {
      label: 'View catalog',
      href: '/blocks/platform-store-catalog/',
    },
  },
  'platform-digital-license-detail': {
    product: {
      label: 'Operations template',
      price: '$40',
      stock: 'available',
      description: 'Synthetic product or service record.',
    },
    specs: [
      {
        key: 'Fulfillment',
        value: 'Contact owner',
      },
      {
        key: 'Price basis',
        value: '$40',
      },
    ],
    variants: {
      name: 'variant',
      options: [
        {
          label: 'Individual',
          value: '0',
        },
        {
          label: 'Team',
          value: '1',
        },
      ],
    },
    next: {
      label: 'View catalog',
      href: '/blocks/platform-store-catalog/',
    },
  },
  'platform-equipment-rental-detail': {
    product: {
      label: 'Field recorder',
      price: '$85 / day',
      stock: 'backorder',
      description: 'Synthetic product or service record.',
    },
    specs: [
      {
        key: 'Fulfillment',
        value: 'Contact owner',
      },
      {
        key: 'Price basis',
        value: '$85 / day',
      },
    ],
    variants: {
      name: 'variant',
      options: [
        {
          label: 'Base kit',
          value: '0',
        },
        {
          label: 'Extended kit',
          value: '1',
        },
      ],
    },
    next: {
      label: 'View catalog',
      href: '/blocks/platform-store-catalog/',
    },
  },
  'platform-service-offer-detail': {
    product: {
      label: 'Interface audit',
      price: 'From $650',
      stock: 'available',
      description: 'Synthetic product or service record.',
    },
    specs: [
      {
        key: 'Fulfillment',
        value: 'Contact owner',
      },
      {
        key: 'Price basis',
        value: 'From $650',
      },
    ],
    variants: {
      name: 'variant',
      options: [
        {
          label: 'Small surface',
          value: '0',
        },
        {
          label: 'Multi-route',
          value: '1',
        },
      ],
    },
    next: {
      label: 'View catalog',
      href: '/blocks/platform-store-catalog/',
    },
  },
  'platform-evidence-upload': {
    field: {
      name: 'attachment',
      label: 'Evidence files',
      accept: 'application/pdf,text/plain',
      multiple: true,
      required: true,
    },
    policy: 'The host must validate files and protect evidence access.',
  },
  'platform-workspace-import': {
    field: {
      name: 'attachment',
      label: 'CSV source',
      accept: '.csv,text/csv',
      multiple: false,
      required: true,
    },
    policy: 'Validate structure and show a preview before making changes.',
  },
  'platform-support-upload': {
    field: {
      name: 'attachment',
      label: 'Diagnostics',
      accept: '.log,.txt',
      multiple: true,
      required: true,
    },
    policy: 'Remove secrets and private data before attaching diagnostics.',
  },
  'platform-asset-upload': {
    field: {
      name: 'attachment',
      label: 'Image assets',
      accept: 'image/png,image/jpeg',
      multiple: true,
      required: true,
    },
    policy: 'The host owns size, content and format validation.',
  },
};
