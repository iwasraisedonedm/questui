const partners = Array.from(
  ['Relay Workshop', 'Hex Foundry', 'Northline Press', 'Meridian Lab', 'Signal Yard', 'Index House'],
  (name) => ({ name }),
);
const quotes = [
  {
    name: 'Mara Lin',
    role: 'Interface lead',
    quote: 'The interface showed us where work stopped, not just how many jobs ran.',
  },
  {
    name: 'Jules Reed',
    role: 'Documentation lead',
    quote: 'Readers can follow the hierarchy without needing a tour first.',
  },
  {
    name: 'Emi Voss',
    role: 'Operations lead',
    quote: 'We can read exact values without switching tools or opening a dashboard export.',
  },
];
const posts = [
  {
    label: 'A better review queue',
    description: 'Keep review evidence in sight without hiding the controls.',
    href: '/blocks/agent-review-queue/',
    published: '2026-11-26',
    category: '01 / WORKFLOW',
    author: 'Fieldwork notes',
  },
  {
    label: 'Reading an activity grid',
    description: 'Show the difference between zero and a missing observation.',
    href: '/blocks/editorial-activity/',
    published: '2026-11-18',
    category: '02 / DATA',
    author: 'Fieldwork notes',
  },
  {
    label: 'Designing a handoff',
    description: 'Make the next owner and the open question visible.',
    href: '/blocks/destination-handoff/',
    published: '2026-11-03',
    category: '03 / SYSTEMS',
    author: 'Fieldwork notes',
  },
];
export const linedExamples = {
  'lined-hero': {
    signal: 'SYSTEM / READY',
    links: [
      { label: 'Browse the library', href: '/blocks/' },
      { label: 'View editorial specimen', href: '/blocks/editorial-specimen/' },
    ],
    diagram: {
      label: 'Workbench topology',
      nodes: [
        { id: 'input', label: 'INPUT', detail: 'Caller-owned data', x: 87, y: 70 },
        { id: 'compose', label: 'COMPOSE', detail: 'TUI components', x: 260, y: 160 },
        { id: 'output', label: 'OUTPUT', detail: 'Static HTML', x: 433, y: 250 },
      ],
      edges: [
        { from: 'input', to: 'compose' },
        { from: 'compose', to: 'output' },
      ],
    },
  },
  'lined-partner-rail': { items: partners },
  'lined-partner-groups': {
    groups: [
      { label: 'Studio partners', items: partners.slice(0, 3) },
      { label: 'Tooling partners', items: partners.slice(3) },
    ],
  },
  'lined-social-links': {
    links: [
      {
        label: 'Source',
        detail: 'GitHub repository',
        mark: 'GH',
        href: 'https://github.com/iwasraisedonedm/tui-components',
      },
      { label: 'Component index', detail: 'Explore the local catalog', mark: 'UI', href: '/components/browse/' },
      { label: 'Design language', detail: 'Read rules and examples', mark: 'DS', href: '/design-system/' },
      { label: 'Block registry', detail: 'Browse installable compositions', mark: 'BL', href: '/blocks/' },
    ],
  },
  'lined-metrics': {
    metrics: [
      { label: 'Reviews', value: 84, previous: 72 },
      { label: 'Time to first review', value: 18, unit: 'min' },
      { label: 'Escalations', value: 0 },
    ],
    trend: {
      label: 'Weekly completed reviews',
      data: [
        { label: 'W01', value: 38 },
        { label: 'W02', value: 54 },
        { label: 'W03', value: 49 },
        { label: 'W04', value: 72 },
        { label: 'W05', value: 84 },
      ],
    },
    source: 'Source: synthetic weekly snapshot.',
  },
  'lined-team': {
    members: [
      {
        name: 'Mara Lin',
        initials: 'ML',
        role: 'Interface lead',
        discipline: 'Design',
        bio: 'Works on navigation, grids and keyboard behavior.',
      },
      {
        name: 'Jules Reed',
        initials: 'JR',
        role: 'Documentation lead',
        discipline: 'Editorial',
        bio: 'Maintains the component catalog and implementation guides.',
      },
      {
        name: 'Emi Voss',
        initials: 'EV',
        role: 'Operations lead',
        discipline: 'Systems',
        bio: 'Tracks incidents, measurements and handoffs.',
      },
    ],
  },
  'lined-testimonial-ledger': { items: quotes },
  'lined-testimonial-rails': {
    items: quotes,
    secondRow: [
      {
        name: 'Sol Park',
        role: 'Release engineer',
        quote: 'The record explains what changed and what still needs a decision.',
      },
      { name: 'Ari Vale', role: 'Research lead', quote: 'Ruled sections feel ordered, even after the content wraps.' },
    ],
  },
  'lined-journal-cards': { posts },
  'lined-journal-index': { posts },
  'lined-route-recovery': {
    path: '/work/archived-route/',
    home: '/',
    destinations: [
      { label: 'Components', href: '/components/browse/', hint: 'Start here if you need one primitive or widget.' },
      { label: 'Blocks library', href: '/blocks/', hint: 'Start here if you need a composed section.' },
    ],
  },
  'lined-sign-in': { remember: true },
};
