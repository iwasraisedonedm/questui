export default [
  {
    slug: 'weighted-sankey',
    title: 'Support hours by outcome',
    summary: 'Compare weighted flows between channels and resolutions using labeled square terminals.',
    fixture: {
      unit: 'staff hours',
      flows: [
        { source: 'Email', target: 'Resolved', weight: 42 },
        { source: 'Email', target: 'Escalated', weight: 9 },
        { source: 'Chat', target: 'Resolved', weight: 28 },
        { source: 'Chat', target: 'Self-service', weight: 17 },
        { source: 'Help desk', target: 'Resolved', weight: 15 },
        { source: 'Help desk', target: 'Escalated', weight: 6 },
      ],
    },
  },
  {
    slug: 'fishbone-diagram',
    title: 'Why approvals take longer',
    summary: 'Group causes into square branches and follow the shared spine to the observed effect.',
    fixture: {
      effect: 'Slow approvals',
      groups: [
        { label: 'Intake', causes: ['Incomplete request details', 'Duplicate entries'] },
        { label: 'Ownership', causes: ['No backup reviewer', 'Unclear escalation path'] },
        { label: 'Tools', causes: ['Separate approval queues'] },
        { label: 'Policy', causes: ['One rule for all request sizes'] },
        { label: 'Capacity', causes: ['Review window overlaps peak demand'] },
        { label: 'Signals', causes: ['No notice when a request is ready'] },
      ],
    },
  },
  {
    slug: 'wardley-map',
    title: 'Office intake value chain',
    summary: 'Plot capability maturity against user visibility to distinguish what to build from what to buy.',
    fixture: {
      capabilities: [
        {
          id: 'request',
          label: 'Submit office request',
          evolution: 69,
          visibility: 94,
          dependsOn: ['triage', 'notify'],
        },
        { id: 'triage', label: 'Custom routing rules', evolution: 32, visibility: 69, dependsOn: ['directory'] },
        { id: 'notify', label: 'Request updates', evolution: 61, visibility: 57, dependsOn: ['email'] },
        { id: 'directory', label: 'Team directory', evolution: 78, visibility: 35 },
        { id: 'email', label: 'Managed email', evolution: 95, visibility: 12 },
      ],
    },
  },
  {
    slug: 'requirements-traceability',
    title: 'Intake release evidence',
    summary: 'See which checks cover each requirement and distinguish pending, failed and unlinked evidence.',
    fixture: {
      checks: [
        { id: 'T01', label: 'Keyboard flow' },
        { id: 'T02', label: 'Review queue' },
        { id: 'T03', label: 'Weekly export' },
      ],
      requirements: [
        { id: 'REQ-01', label: 'Request intake', evidence: { T01: 'passes', T02: 'pending' } },
        { id: 'REQ-02', label: 'Assign reviewer', evidence: { T01: 'passes', T02: 'passes' } },
        { id: 'REQ-03', label: 'Download audit trail', evidence: { T03: 'fails' } },
        { id: 'REQ-04', label: 'Notify requester' },
      ],
    },
  },
  {
    slug: 'unit-grid',
    title: 'Support request outcomes',
    summary: 'Read proportions as rows of terminal cells with a glyph key and exact category counts.',
    fixture: {
      unit: 'requests',
      categories: [
        { label: 'Resolved', count: 110 },
        { label: 'Awaiting reply', count: 46 },
        { label: 'Escalated', count: 28 },
        { label: 'Withdrawn', count: 6 },
      ],
    },
  },
  {
    slug: 'schedule-network',
    title: 'Intake portal rollout',
    summary: 'Show prerequisite arrows, parallel tracks and supplied critical tasks without charting JavaScript.',
    fixture: {
      unit: 'days',
      tasks: [
        { id: 'A', label: 'Agree on intake', stage: 1, duration: 2, critical: true },
        { id: 'B', label: 'Build forms', stage: 2, duration: 4, dependsOn: ['A'], critical: true },
        { id: 'C', label: 'Write help copy', stage: 2, duration: 2, dependsOn: ['A'] },
        { id: 'D', label: 'Pilot intake', stage: 3, duration: 3, dependsOn: ['B', 'C'], critical: true },
        { id: 'E', label: 'Roll out', stage: 4, duration: 0, dependsOn: ['D'], critical: true },
      ],
    },
  },
];
