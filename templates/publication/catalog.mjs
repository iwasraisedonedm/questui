/** @type {[string, string, string, [string, string, string][]][]} */
const entries = [
  [
    'home',
    '/home',
    'Home',
    [
      ['signal', 'Signal desk', 'Split lead, editorial route map and measured proof.'],
      ['dispatch', 'Dispatch board', 'Centered lead, connected service directory and handoff rail.'],
      ['briefing', 'Briefing room', 'A reading-first opening followed by a visual delivery brief.'],
      [
        'instrument',
        'Instrument panel',
        'A measured result and trend beside the lead, followed by an editorial route map.',
      ],
      ['index', 'Directory front page', 'An index of services and proofs before a full-width delivery sketch.'],
    ],
  ],
  [
    'about',
    '/about',
    'About',
    [
      ['roster', 'Studio roster', 'A team-first page with a connected roster and compact history.'],
      ['chronicle', 'Studio chronicle', 'A chronological story with people and principles beside the timeline.'],
      ['practice', 'Practice manual', 'Working principles and stages lead; the team appears alongside the record.'],
      ['constellation', 'Responsibility map', 'A connected ownership map sits over the roster and timeline.'],
    ],
  ],
  [
    'services',
    '/services',
    'Services',
    [
      ['directory', 'Service directory', 'A dense catalog of deliverables, followed by proof.'],
      ['scope', 'Scope console', 'A selection-first layout with a comparison matrix and service index.'],
      ['blueprint', 'Service blueprint', 'A service map with evidence at each handoff.'],
      ['deliverables', 'Deliverables board', 'A joined deliverable ledger with an evidence and handoff rail.'],
      ['pathways', 'Delivery pathways', 'Compare the delivery choices as an editorial guide next to a process sketch.'],
      [
        'decision-desk',
        'Service decision desk',
        'Choose a service by its deliverable, then follow the decision route.',
      ],
      ['delivery-runway', 'Delivery runway', 'A planned stage tracker, expected output packet and handoff blueprint.'],
    ],
  ],
  [
    'solutions',
    '/solutions',
    'Solutions',
    [
      ['systems', 'Systems atlas', 'A prominent flow diagram with scenario detail.'],
      ['compare', 'Solution selector', 'An options matrix followed by the relevant workflow.'],
      ['signals', 'Outcome signals', 'Measured examples lead into the use-case directory.'],
      [
        'triage',
        'Triage console',
        'Start with finding the failing stage and read the case directory beside your options.',
      ],
      [
        'walkthrough',
        'Scenario walkthrough',
        'A stepped list of scenarios with a full-width blueprint and result strip.',
      ],
    ],
  ],
  [
    'faq',
    '/faq',
    'FAQ',
    [
      ['desk', 'Help desk', 'Topic groups sit beside an escalation route.'],
      ['ledger', 'Question ledger', 'A full-width accordion with a contact handoff.'],
      ['topic-index', 'Topic index', 'Topic navigation and independent disclosures expose direct answer links.'],
      ['route-map', 'Support route map', 'A support decision path precedes grouped questions and a contact handoff.'],
    ],
  ],
  [
    'privacy',
    '/privacy',
    'Privacy',
    [
      ['policy', 'Privacy document', 'Readable policy sections, section anchors and a status ledger.'],
      ['notice', 'Notice ledger', 'A reading-first notice with a top section index and explicit privacy contact.'],
      ['data-map', 'Data flow companion', 'A clear data-handling outline beside an unabridged notice.'],
    ],
  ],
  [
    'terms',
    '/terms',
    'Terms',
    [
      ['agreement', 'Terms document', 'A clear clause index and uninterrupted reading column.'],
      ['clauses', 'Clause register', 'A compact clause index above a continuous, numbered document.'],
      [
        'obligations',
        'Obligations route',
        'A responsibility sequence sits alongside the full terms, never replacing them.',
      ],
    ],
  ],
  [
    'book',
    '/book',
    'Book',
    [
      ['agenda', 'Booking agenda', 'The session format and scheduling action come first.'],
      ['intake', 'Booking intake', 'Prep and session fit are prominent beside the host scheduler.'],
      [
        'readiness',
        'Readiness checklist',
        'Read prerequisites, then check session fit and the host scheduling action.',
      ],
      ['sequence', 'Scheduling sequence', 'Follow the first-call route next to the scheduling handoff.'],
    ],
  ],
  [
    'contact',
    '/contact',
    'Contact',
    [
      ['dispatch', 'Contact dispatch', 'A labeled message form beside an inquiry routing guide.'],
      ['directory', 'Contact directory', 'Contact paths and escalation guidance lead; the form follows.'],
      ['routing', 'Routing matrix', 'Choose a topic and expected next step before reaching the form.'],
      ['handoff', 'Message handoff', 'A focused form paired with a diagram of who handles the message.'],
    ],
  ],
  [
    'blog',
    '/blog',
    'Blog',
    [
      ['featured', 'Featured journal', 'One lead story followed by a compact edition of related entries.'],
      ['grid', 'Journal grid', 'Even article cards with an adjacent topic guide.'],
      ['archive', 'Chronological archive', 'Dated entries with an evidence sidebar.'],
      ['edition', 'Edition desk', 'A chronological edition with one focused feature beside a series index.'],
      ['topics', 'Topic shelves', 'Group full article collections by subject with a connected outline.'],
    ],
  ],
  [
    'article',
    '/blog/[slug]',
    'Blog article',
    [
      ['reading', 'Reading view', 'Focus on the article with an inline outline and a diagram in the story.'],
      ['reference', 'Reference view', 'An adjacent chapter index and a structured technical visual.'],
      ['field-note', 'Field note', 'Evidence appears as a panel beside a compact narrative.'],
      [
        'evidence',
        'Evidence notebook',
        'The prose is uninterrupted; an adjacent diagram and evidence guide support review.',
      ],
      ['chaptered', 'Chapter dossier', 'A top chapter index and visible stage annotations organize the narrative.'],
    ],
  ],
];
export const pageGroups = entries.map(([kind, route, label, definitions]) => ({
  kind,
  route,
  label,
  variants: definitions.map(([variant, title, description]) => ({
    kind,
    route,
    label,
    variant,
    title,
    description,
    preview: `/pages/${kind}/${variant}/`,
  })),
}));
export const pageVariants = pageGroups.flatMap((group) => group.variants);
export const defaultVariant = (kind) => pageGroups.find((group) => group.kind === kind)?.variants[0];
export const defaultPreview = (kind) => defaultVariant(kind)?.preview ?? '/pages/';
export const publicationSelectors = {
  Badge: 'badge',
  Button: 'button',
  Navigation: 'navigation',
  TableOfContents: 'table-of-contents',
  SectionFrame: 'section-frame',
  Input: 'input',
  Textarea: 'textarea',
  FormField: 'form-field',
  Timeline: 'timeline',
  Flowchart: 'flowchart',
  FAQ: 'faq',
  ArticleCard: 'article-card',
  LinedMetrics: 'block/lined-metrics',
  LinedTeam: 'block/lined-team',
  LinedJournal: 'block/lined-journal-cards',
  PlatformComparison: 'block/platform-product-comparison',
  PlatformHelp: 'block/platform-help-desk',
  JourneyChoice: 'block/journey-consultation-choose',
  JourneyTracking: 'block/journey-implementation-track',
  JourneyHandoff: 'block/journey-implementation-handoff',
  FeedbackLoop: 'widget-feedback-loop-rail',
  ServiceBlueprint: 'widget-service-blueprint',
};

export const publicationStarter = {
  name: 'publication',
  title: 'Publication site',
  description: 'An Astro site with eleven page types, switchable layouts and a static journal.',
  kind: 'publication',
  detail: 'services',
  additionalRoutes: pageGroups.filter((group) => group.kind !== 'services').map((group) => group.route + '/'),
  selectors: [...Object.values(publicationSelectors)],
  link: 'Services',
  firstProof: 'Make the handoff visible.',
  secondProof: 'What we can build with you.',
  preview: '/pages/',
};
