import { studioBlocks } from '../../../../packages/blocks/src/studio-catalog.mjs';

type Spec = (typeof studioBlocks)[number];
const href = (slug: string) => '/blocks/studio-' + slug + '/';
const archive = '/blocks/studio-atlas/';
const links = [
  { label: 'Fieldwork atlas', href: archive },
  { label: 'Measurement desk', href: href('bento-spotlight') },
  { label: 'Workflow map', href: href('workflow-topology') },
];
const records = [
  { key: 'SOURCE', value: 'Relay Fieldwork / synthetic' },
  { key: 'EDITION', value: '08 / read only' },
  { key: 'REGION', value: 'Reference lab' },
];
const graph = {
  label: 'From request to evidence',
  nodes: [
    { id: 'request', label: 'Intake', detail: 'Source record' },
    { id: 'review', label: 'Review', detail: 'Named owner' },
    { id: 'close', label: 'Handoff', detail: 'Evidence retained' },
  ],
  edges: [
    { from: 'request', to: 'review', label: 'Assign' },
    { from: 'review', to: 'close', label: 'Verify' },
  ],
};
const timeline = [
  { title: 'Baseline recorded', date: '2026-11-03', detail: 'Document the existing handoff and its owner.' },
  { title: 'Boundary reviewed', date: '2026-11-10', detail: 'Confirm that all actors can find the same evidence.' },
  { title: 'Reference shipped', date: '2026-11-17', detail: 'Share the verification record with the receiving team.' },
];
const sampleMetrics = [
  { label: 'Observations', value: 48, unit: 'records', change: 'Captured in the fixture' },
  { label: 'Pending handoffs', value: 7, unit: 'reviews', change: 'Waiting for owner review' },
  { label: 'Policy exceptions', value: 0, unit: 'reported' },
];
const cardsByTopic: Record<string, [string, string, string][]> = {
  'faq-component': [
    ['Where does a review start?', 'Start with a valid source record and one named receiving owner.', 'INTAKE'],
    ['Can I save this record here?', 'This preview does not write or change a production service.', 'STATE'],
    ['What happens after handoff?', 'Confirm the outcome before closing the loop.', 'REVIEW'],
  ],
  'testimonials-component': [
    [
      'Sam Vale',
      'The review stopped being a guessing game once the owner and evidence were in the same view.',
      'OPERATIONS',
    ],
    ['Alex Rivera', 'I can see what changed before choosing where to look next.', 'DESIGN'],
    ['Jordan Lee', 'A clear handoff beats another unread activity feed.', 'SYSTEMS'],
  ],
  'team-section': [
    ['Sam Vale', 'Owns the system map and reviews edge cases.', 'SYSTEMS'],
    ['Alex Rivera', 'Maintains the interface and visual contracts.', 'DESIGN'],
    ['Jordan Lee', 'Keeps verification records and review follow-ups.', 'OPERATIONS'],
  ],
  'logo-cloud': [
    ['[ RELAY ]', 'Workflow design partner', 'NETWORK'],
    ['[ BENCH ]', 'Interface review partner', 'NETWORK'],
    ['[ TRACE ]', 'Operational evidence partner', 'NETWORK'],
  ],
  'app-integration': [
    ['Source archive', 'Receives the original records for later review.', 'Configured'],
    ['Handoff log', 'Preserves which person has the next action.', 'Read only'],
    ['Scheduling bridge', 'Connect from the host when configuration is available.', 'Disconnected'],
  ],
  portfolio: [
    ['Dispatch terminal', 'A single surface for reviewing incoming requests and their stage.', '2026 / Q4'],
    ['Allocation desk', 'A documented intake path for concurrent owners.', '2026 / Q3'],
    ['Evidence register', 'A compact record of decisions and open questions.', '2026 / Q2'],
  ],
  'blog-component': [
    ['Measure the last handoff first', 'Start with real evidence, then choose a workflow to review.', '2026-11-19'],
    ['An outline is not a state', 'Pair linework with visible state and usable labels.', '2026-11-13'],
    ['Remove the duplicate seam', 'One owner per boundary makes a dense layout easier to scan.', '2026-11-06'],
  ],
  'gallery-component': [
    ['Signal terrain', 'A compact chart for reading the shape of a review period.', 'FIG 01'],
    ['Artifact map', 'A topology that keeps source and outcome in view.', 'FIG 02'],
    ['Reader route', 'A guide for a new owner reviewing the next handoff.', 'FIG 03'],
    ['Terminal seam', 'One pixel at a boundary shared by two regions.', 'FIG 04'],
  ],
};
const defaultCards: [string, string, string][] = [
  ['Capture a reliable source', 'Name the evidence and keep its limits visible.', '01 / INPUT'],
  ['Assign a receiving owner', 'Make the next action and responsibility unambiguous.', '02 / REVIEW'],
  ['Keep the output inspectable', 'Record the outcome so the next reviewer can verify it.', '03 / RESULT'],
  ['Return what you learned', 'Use the next review to close the feedback loop.', '04 / RETURN'],
];
const email = {
  name: 'email',
  label: 'Email address',
  type: 'email' as const,
  autocomplete: 'email' as const,
  required: true,
};
const password = {
  name: 'password',
  label: 'Password',
  type: 'password' as const,
  autocomplete: 'current-password' as const,
  required: true,
};
const code = {
  name: 'code',
  label: 'Verification code',
  type: 'text' as const,
  autocomplete: 'one-time-code' as const,
  required: true,
};
const contact = [
  { name: 'name', label: 'Your name', autocomplete: 'name' as const, required: true },
  email,
  {
    name: 'message',
    label: 'Message',
    type: 'textarea' as const,
    hint: 'Describe the outcome you need.',
    required: true,
  },
];
const formTopics = {
  'login-page': [email, password],
  register: [...contact.slice(0, 2), { ...password, autocomplete: 'new-password' as const }],
  'forgot-password': [email],
  'reset-password': [{ ...password, label: 'New password', autocomplete: 'new-password' as const }],
  'verify-email': [code],
  'two-factor-authentication': [code],
  'waitlist-component': [{ ...email, hint: 'The host decides whether to retain this address.' }],
  'contact-us-block': contact,
  'cookies-consent': [
    { name: 'analytics', label: 'Allow analytics', type: 'checkbox' as const },
    { name: 'preferences', label: 'Remember preferences', type: 'checkbox' as const },
  ],
  'account-settings': [
    { name: 'summaries', label: 'Include summary in the dashboard', type: 'checkbox' as const },
    {
      name: 'timezone',
      label: 'Time zone',
      type: 'text' as const,
      hint: 'Use a named zone such as America/Los_Angeles.',
    },
  ],
  'user-schedule': [{ name: 'date', label: 'Preferred date', type: 'date' as const, required: true }, email],
  'file-upload': [{ name: 'evidence', label: 'Choose evidence file', type: 'file' as const, required: true }, email],
};
const products = [
  {
    label: 'Relay Field Notes',
    price: '$24.00',
    description: 'A pocket-sized reference for recorded handoffs.',
    stock: 'available' as const,
    sku: 'RELAY-024',
  },
  {
    label: 'Trace Desk Kit',
    price: '$58.00',
    description: 'Reusable worksheets for issue review and evidence collection.',
    stock: 'backorder' as const,
    sku: 'TRACE-058',
  },
  {
    label: 'Bench Archive',
    price: '$32.00',
    description: 'A printable index of selected operating recipes.',
    stock: 'unavailable' as const,
    sku: 'BENCH-032',
  },
];
const queue = [
  { label: 'Intake packet', detail: 'Waiting for one stable source record.', state: 'Queued' },
  { label: 'Delivery handoff', detail: 'Check the assigned owner and decision window.', state: 'In review' },
  { label: 'Verification record', detail: 'Reviewer confirmed that the artifact is readable.', state: 'Recorded' },
  { label: 'Change boundary', detail: 'Evidence present. No write action is configured.', state: 'Recorded' },
];
const comparison = {
  label: 'Compare supported paths',
  columns: [
    { key: 'criterion', label: 'Criterion' },
    { key: 'audit', label: 'Review only' },
    { key: 'pilot', label: 'Pilot' },
  ],
  rows: [
    { id: 'result', cells: { criterion: 'Output', audit: 'Evidence log', pilot: 'Bounded workflow' } },
    { id: 'owner', cells: { criterion: 'Owner', audit: 'Reviewer', pilot: 'Delivery lead' } },
    { id: 'persistence', cells: { criterion: 'Changes', audit: 'None', pilot: 'Host-owned' } },
  ],
};

export function studioExample(block: Spec): object {
  const { kind, layout, reference } = block;
  if (kind === 'StudioLead')
    return {
      kicker: layout === 'callout' ? 'REFERENCE EDITION' : 'RELAY FIELDWORK / 08',
      statement:
        layout === 'callout'
          ? 'Review the next release.'
          : layout === 'ledger'
            ? 'See exactly what changed.'
            : 'Make the handoff visible.',
      facts:
        layout === 'center'
          ? [
              { key: '01 / Find', value: 'Source' },
              { key: '02 / Assign', value: 'Owner' },
              { key: '03 / Verify', value: 'Outcome' },
            ]
          : records,
      graph: layout === 'split' || layout === 'feature' ? graph : undefined,
      actions: [
        { label: 'Browse the fieldwork atlas', href: archive },
        { label: 'Review the evidence', href: href('chart-reading') },
      ],
    };
  if (kind === 'StudioDirectory')
    return {
      entries: (cardsByTopic[reference] ?? defaultCards).map(([label, detail, meta], i) => ({
        label,
        detail,
        meta,
        href: layout === 'marks' || layout.startsWith('quote') ? undefined : links[i % links.length]?.href,
      })),
      note:
        layout === 'disclosure'
          ? 'If a question needs an explicit decision, pass the source record to the receiving owner.'
          : undefined,
    };
  if (kind === 'StudioSignals')
    return {
      metrics: sampleMetrics,
      data: [
        { label: 'Week 1', value: 6 },
        { label: 'Week 2', value: 8 },
        { label: 'Week 3', value: 15 },
        { label: 'Week 4', value: 19 },
      ],
      chartLabel: layout === 'gantt' ? 'Recorded work windows' : 'Recorded reviews by week',
      timeline,
      tasks: [
        { label: 'Capture', start: '2026-11-03', end: '2026-11-09', progress: 100 },
        { label: 'Review', start: '2026-11-07', end: '2026-11-13', progress: 70 },
        { label: 'Handoff', start: '2026-11-14', end: '2026-11-17', progress: 0 },
      ],
    };
  if (kind === 'StudioNavigation')
    return {
      identity: layout === 'recovery' ? 'No matching record' : 'RELAY / FIELDWORK',
      context:
        layout === 'recovery'
          ? 'Return to an index rather than retrying an unknown operation.'
          : 'Synthetic edition / 08',
      groups:
        layout === 'download'
          ? [
              {
                title: 'Read the release notes',
                items: [
                  { label: 'Workbenches', href: '/blocks/terminal-workbenches/', detail: 'Reference catalog / HTML' },
                  { label: 'Page layouts', href: '/pages/', detail: 'Publication catalog / HTML' },
                ],
              },
            ]
          : [
              {
                title: 'Explore',
                items: links.map((item, i) => ({
                  ...item,
                  current: i === 0,
                  detail: ['Open reference specimens', 'Read exact metrics', 'Inspect a recorded graph'][i],
                })),
              },
              {
                title: 'Related library',
                items: [
                  { label: 'Page layouts', href: '/pages/' },
                  { label: 'Blocks index', href: '/blocks/' },
                ],
              },
            ],
    };
  if (kind === 'StudioForms')
    return {
      fields: formTopics[reference as keyof typeof formTopics] ?? contact,
      facts:
        layout === 'booking'
          ? [
              { key: 'Time zone', value: 'America/Los_Angeles' },
              { key: 'Session', value: '30 minutes' },
            ]
          : layout === 'upload'
            ? [{ key: 'Review', value: 'Host owns file validation and retention' }]
            : records.slice(0, 2),
      steps: [
        { label: 'Review requirements', state: 'complete' },
        { label: 'Supply details', state: 'current' },
        { label: 'Host confirmation', state: 'pending' },
      ],
      submitLabel:
        reference === 'cookies-consent'
          ? 'Save preferences'
          : reference === 'contact-us-block'
            ? 'Send request'
            : 'Continue',
    };
  if (kind === 'StudioDesk')
    return {
      destinations: links,
      facts:
        layout === 'geo'
          ? [
              { key: 'Map type', value: 'Schematic; not a geographic position' },
              { key: 'Locations supplied', value: 3 },
            ]
          : reference === 'video-call-component'
            ? [
                { key: 'Media', value: 'Not connected' },
                { key: 'Participants', value: 'Synthetic roster' },
              ]
            : records,
      entries:
        layout === 'inbox'
          ? [
              {
                label: 'Reviewer',
                detail: 'I can inspect the source record. Who owns the next action?',
                state: 'Recorded',
              },
              {
                label: 'Coordinator',
                detail: 'The next owner is named in the handoff. No message was sent from this screen.',
                state: 'Read only',
              },
            ]
          : reference === 'video-call-component'
            ? [
                {
                  label: 'Host',
                  detail: 'No microphone, browser media, or conferencing access is requested.',
                  state: 'Disconnected',
                },
                { label: 'Observer', detail: 'Review the call notes when the host supplies them.', state: 'Waiting' },
              ]
            : queue,
      draft:
        layout === 'editor' ? 'Release 08\n\nReview the recorded output, then confirm the receiving owner.' : undefined,
      graph:
        layout === 'geo'
          ? {
              ...graph,
              label: 'Facility handoff schematic',
              nodes: graph.nodes.map((node, i) => ({ ...node, label: ['Intake desk', 'Review bay', 'Dispatch'][i] })),
            }
          : graph,
      output:
        layout === 'shell'
          ? [
              { text: '08:19Z / Review evidence recorded', level: 'success' },
              { text: '08:22Z / Waiting for next owner', level: 'warning' },
            ]
          : [],
    };
  if (kind === 'StudioCommerce')
    return {
      products:
        layout === 'plans'
          ? [
              { label: 'Review only', price: '$0.00', description: 'Read a bounded snapshot.' },
              { label: 'Pilot', price: '$18.00 / month', description: 'Use a host-managed evaluation.' },
            ]
          : products,
      facts:
        layout === 'product'
          ? [
              { key: 'SKU', value: 'RELAY-024' },
              { key: 'Format', value: 'Printed booklet' },
              { key: 'Shipping', value: 'Host supplied' },
            ]
          : [
              { key: 'Subtotal', value: '$48.00' },
              { key: 'Delivery', value: 'Not reported' },
            ],
      terms: [
        {
          label: reference === 'gift-card' ? 'Delivery and denomination' : 'Offer details',
          text: 'The preview shows supplied terms and does not issue or redeem anything.',
        },
        {
          label: 'What is not included?',
          text: 'No discount application, payment, or notification is performed here.',
        },
      ],
      lines: [{ item: 'Relay Field Notes', quantity: 2, amount: '$48.00' }],
      reviews: [
        { author: 'Reference reviewer A', rating: '4 / 5', text: 'The printed handoff index was easy to follow.' },
        {
          author: 'Reference reviewer B',
          rating: '3 / 5',
          text: 'The scope was clear; I would like a second worked example.',
        },
      ],
      state:
        layout === 'confirmation' ? 'Provided order record / fixture' : layout === 'offer' ? 'Terms only' : 'Read only',
      destinations: [
        { label: 'Field notes', href: href('product-listing'), detail: '3 recorded items' },
        { label: 'Desk kits', href: href('product-specimen'), detail: '1 named reference' },
      ],
      next: layout === 'basket' ? { label: 'Review checkout handoff', href: href('checkout-handoff') } : undefined,
    };
  const dataset =
    layout === 'compare'
      ? comparison
      : {
          label: 'Recorded work items',
          groupBy: 'stage',
          columns: [
            { key: 'record', label: 'Record' },
            { key: 'stage', label: 'Stage' },
            {
              key: 'count',
              label: 'Count',
              type: 'number',
              editor: layout === 'edit' ? { type: 'number', min: 0 } : undefined,
            },
          ],
          rows: [
            { id: 'A-01', cells: { record: 'Intake packet', stage: 'Queued', count: 0 } },
            { id: 'A-02', cells: { record: 'Owner review', stage: 'Active', count: 8 } },
            { id: 'A-03', cells: { record: 'Delivery handoff', stage: 'Active', count: null } },
            { id: 'A-04', cells: { record: 'Verification record', stage: 'Recorded', count: 14 } },
          ],
        };
  return {
    dataset,
    facts:
      layout === 'inspector' || layout === 'ordered'
        ? [
            { key: 'Order', value: 'Caller snapshot' },
            { key: 'Value policy', value: 'Zero is not missing' },
          ]
        : [],
    details: queue.map((item) => ({ label: item.label, text: item.detail })),
    destinations: layout === 'paged' ? [{ label: 'Next record view', href: href('table-expanded') }] : [],
  };
}

export const studioExamples: Record<string, object> = Object.fromEntries(
  studioBlocks.map((block) => [block.slug, studioExample(block)]),
);
