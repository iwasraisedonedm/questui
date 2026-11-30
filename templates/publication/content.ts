export const site = { name: 'RELAY FIELDWORK', tagline: 'Systems studio / reference edition', preview: true };
export const siteRoutes = [
  ['home', 'Home'],
  ['about', 'About'],
  ['services', 'Services'],
  ['solutions', 'Solutions'],
  ['faq', 'FAQ'],
  ['blog', 'Journal'],
  ['book', 'Book'],
  ['contact', 'Contact'],
] as const;

export const leads: Record<string, { eyebrow: string; title: string; description: string }> = {
  home: {
    eyebrow: 'STUDIO / 001',
    title: 'Make the handoff visible.',
    description:
      'A systems studio for teams that need clearer workflows, better signals, and fewer things falling between the seams.',
  },
  about: {
    eyebrow: 'STUDIO / PEOPLE',
    title: 'Small team. Clear boundaries.',
    description: 'Fieldwork brings design, implementation, and operations to the same table.',
  },
  services: {
    eyebrow: 'CATALOG / DELIVERY',
    title: 'What we can build with you.',
    description: 'Start with a defined handoff, choose the smallest useful scope, then make each stage observable.',
  },
  solutions: {
    eyebrow: 'ATLAS / SYSTEMS',
    title: 'A clearer path through the system.',
    description:
      'Select the workflow that is failing today. Keep the evidence, ownership, and next action visible from start to finish.',
  },
  faq: {
    eyebrow: 'SUPPORT / INDEX',
    title: 'Frequently asked questions.',
    description: 'Read the short answers on scope, delivery, and how we work before opening an inquiry.',
  },
  privacy: {
    eyebrow: 'POLICY / PRIVACY',
    title: 'Privacy notice layout.',
    description:
      'Editorial example with placeholders for the actual operator, data practices, retention, and contact details.',
  },
  terms: {
    eyebrow: 'POLICY / TERMS',
    title: 'Terms of use layout.',
    description:
      'Editorial example for organizing terms. Replace the sample sections with approved terms before publication.',
  },
  book: {
    eyebrow: 'SCHEDULE / FIRST CALL',
    title: 'Plan a first conversation.',
    description: 'Review the session format, check fit, and continue to the host’s scheduler when one is configured.',
  },
  contact: {
    eyebrow: 'DISPATCH / MESSAGE',
    title: 'Send the right message to the right place.',
    description: 'Pick a route for project inquiries, existing-work questions, or general notes.',
  },
  blog: {
    eyebrow: 'JOURNAL / EDITION 04',
    title: 'Field notes from the system.',
    description: 'Essays on delivery, design contracts, and the small details that make handoffs easier to review.',
  },
  article: {
    eyebrow: 'JOURNAL / FIELD NOTE',
    title: 'A handoff you can inspect.',
    description: 'How to put evidence and decisions at the point a workflow changes hands.',
  },
};
export const services = [
  {
    code: '01',
    title: 'Workflow mapping',
    detail: 'Identify ownership, policy boundaries, and missing evidence.',
    deliverable: 'System map and handoff ledger',
  },
  {
    code: '02',
    title: 'Interface systems',
    detail: 'Build a consistent, accessible set of review and operating surfaces.',
    deliverable: 'Reusable components and page patterns',
  },
  {
    code: '03',
    title: 'Operational reporting',
    detail: 'Give decision makers a compact account of what changed and why.',
    deliverable: 'Metrics, source notes, and recovery checklist',
  },
];
export const scenarios = [
  {
    code: 'A',
    title: 'Intake and triage',
    detail: 'Route requests with enough context to decide who owns the next step.',
    deliverable: 'Queue / owner / escalation',
  },
  {
    code: 'B',
    title: 'Release evidence',
    detail: 'Compare changes, check gates, and leave a readable deployment record.',
    deliverable: 'Diff / decision / record',
  },
  {
    code: 'C',
    title: 'Service recovery',
    detail: 'Separate live alarms from evidence, then document known-good recovery.',
    deliverable: 'Signals / review / verification',
  },
];
export const comparison = {
  options: [{ label: 'Map only' }, { label: 'Pilot' }, { label: 'Operate' }],
  criteria: [
    { label: 'Output', values: ['Handoff map', 'Working flow', 'Review dashboard'] },
    { label: 'Primary owner', values: ['Sponsor', 'Delivery lead', 'Host team'] },
    { label: 'Evidence', values: ['Inventory', 'Pilot readout', 'Regular review'] },
  ],
};
export const crew = [
  {
    name: 'Alex Rivera',
    initials: 'AR',
    role: 'Interface design',
    bio: 'Designs clear states and compact interfaces.',
    discipline: 'DESIGN',
  },
  {
    name: 'Sam Vale',
    initials: 'SV',
    role: 'Systems engineering',
    bio: 'Makes data contracts and handoffs inspectable.',
    discipline: 'ENGINEERING',
  },
  {
    name: 'Jordan Lee',
    initials: 'JL',
    role: 'Operations',
    bio: 'Maintains the evidence and follow-up loop.',
    discipline: 'OPERATIONS',
  },
];
export const milestones = [
  { title: 'Baseline', date: '2025-03-02', detail: 'Recorded the owner and inputs for the first workflow.' },
  { title: 'Pilot', date: '2025-04-17', detail: 'Validated the review path on a bounded sample.' },
  { title: 'Shared practice', date: '2025-06-12', detail: 'Published the playbook and assigned its maintainers.' },
];
export const metrics = [
  { label: 'Records sampled', value: 120, detail: 'Training dataset' },
  { label: 'Completed reviews', value: 84, detail: 'Synthetic count' },
  { label: 'Queues compared', value: 3, detail: 'Same sample period' },
];
export const trend = {
  label: 'Recorded review count by week',
  data: [
    { label: 'Week 1', value: 14 },
    { label: 'Week 2', value: 19 },
    { label: 'Week 3', value: 22 },
    { label: 'Week 4', value: 29 },
  ],
};
export const loop = {
  stages: [
    { label: 'Observe', detail: 'Collect the relevant record.' },
    { label: 'Decide', detail: 'Name the owner and action.' },
    { label: 'Verify', detail: 'Record what changed.' },
  ],
  returnLabel: 'Use the verification record in the next review.',
};
export const blueprint = {
  touchpoints: [
    {
      stage: 'Intake',
      evidence: 'Submitted brief',
      customer: 'Describe the request',
      frontstage: 'Confirm scope',
      backstage: 'Review policy and route',
    },
    {
      stage: 'Review',
      evidence: 'Decision note',
      customer: 'Answer open questions',
      frontstage: 'Show the tradeoffs',
      backstage: 'Verify inputs',
      support: 'Review owner',
    },
    {
      stage: 'Delivery',
      evidence: 'Handoff record',
      customer: 'Accept or request review',
      frontstage: 'Share outcomes',
      backstage: 'Record next steps',
      support: 'Operations',
    },
  ],
};
export const topology = {
  label: 'The route from intake to evidence',
  nodes: [
    { id: 'input', label: 'Intake', detail: 'Caller record' },
    { id: 'review', label: 'Review', detail: 'Owner decision' },
    { id: 'record', label: 'Record', detail: 'Visible outcome' },
  ],
  edges: [
    { from: 'input', to: 'review', label: 'Assign' },
    { from: 'review', to: 'record', label: 'Verify' },
  ],
};
export const help = [
  {
    label: 'Scope and timing',
    entries: [
      { question: 'Where do we start?', answer: 'Start with one workflow and identify who receives the output.' },
      {
        question: 'What should we bring?',
        answer: 'A sample record, the known constraints, and the person who can confirm scope.',
      },
    ],
  },
  {
    label: 'Delivery and upkeep',
    entries: [
      {
        question: 'Can we start with a small pilot?',
        answer: 'Yes. The example scope is one bounded workflow with a defined handoff.',
      },
      {
        question: 'Who owns maintenance?',
        answer: 'Assign a named owner before rollout and document the conditions that reopen review.',
      },
    ],
  },
];
export const policies = {
  privacy: [
    {
      title: '01 / Operator and scope',
      body: 'Replace this section with the real operator, services, jurisdictions, and scope of the notice.',
    },
    {
      title: '02 / Data and purpose',
      body: 'Describe the data actually collected, why it is collected, and who receives it.',
    },
    {
      title: '03 / Retention and choices',
      body: 'State applicable retention rules and the practical steps readers can take.',
    },
    { title: '04 / How to contact us', body: 'Provide a monitored contact method for privacy questions.' },
  ],
  terms: [
    {
      title: '01 / Agreement scope',
      body: 'Identify the operator, included services, and when the agreement applies.',
    },
    {
      title: '02 / Use of the service',
      body: 'Add approved eligibility, obligations, restrictions, and acceptable-use language.',
    },
    {
      title: '03 / Responsibilities',
      body: 'Insert approved language specific to the real service and applicable law.',
    },
    { title: '04 / Revisions and contact', body: 'Explain how changes are communicated and where to send a question.' },
  ],
};
export const posts = [
  {
    slug: 'inspectable-handoffs',
    label: 'A handoff you can inspect',
    description: 'Separate input, authority, and evidence before assigning the next owner.',
    published: '2025-06-12',
    category: 'OPERATIONS',
    author: 'Relay Fieldwork',
  },
  {
    slug: 'linework-with-purpose',
    label: 'Linework with purpose',
    description: 'Use one seam for one boundary and leave room for state changes.',
    published: '2025-05-29',
    category: 'DESIGN',
    author: 'Relay Fieldwork',
  },
  {
    slug: 'review-before-automation',
    label: 'Review before automation',
    description: 'Give readers a clear decision point before adding tools or callbacks.',
    published: '2025-05-15',
    category: 'SYSTEMS',
    author: 'Relay Fieldwork',
  },
];
export const articleBody: Record<string, { title: string; body: string }[]> = {
  'inspectable-handoffs': [
    {
      title: 'Name the receiving owner',
      body: 'A handoff starts with an owner who can review the evidence. Route an item to that person instead of an ambiguous queue.',
    },
    {
      title: 'Separate the record from the decision',
      body: 'Label what was observed, what was inferred, and what was approved. Never use one status to imply all three.',
    },
    {
      title: 'Close the feedback loop',
      body: 'Record the result in the same place the next reviewer will look. Keep missing observations explicit.',
    },
  ],
  'linework-with-purpose': [
    {
      title: 'Give each seam one owner',
      body: 'A shared boundary should be a single rule. Connect panels with a one-pixel seam instead of doubling their outside edges.',
    },
    {
      title: 'Choose named surface roles',
      body: 'Distinguish canvas, panel, and emphasis by use. Let the theme decide their actual colors.',
    },
    {
      title: 'Keep state in place',
      body: 'Use a focus outline and a surface change without changing the border footprint.',
    },
  ],
  'review-before-automation': [
    {
      title: 'Describe the decision point',
      body: 'State who can approve, what needs review, and what happens when a decision is missing.',
    },
    {
      title: 'Begin with a read-only slice',
      body: 'Use a small sample to validate the interface before connecting actions or persistence.',
    },
    {
      title: 'Verify actual results',
      body: 'Render requested and completed as separate states. A click by itself is not evidence of completion.',
    },
  ],
};
export const session = [
  { key: 'Duration', value: '30 minutes' },
  { key: 'Format', value: 'Focused video call' },
  { key: 'Prep', value: 'One workflow and one sample record' },
];
