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
    ],
  ],
  [
    'about',
    '/about',
    'About',
    [
      ['roster', 'Studio roster', 'A team-first page with a connected roster and compact history.'],
      ['chronicle', 'Studio chronicle', 'A chronological story with people and principles beside the timeline.'],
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
    ],
  ],
  [
    'faq',
    '/faq',
    'FAQ',
    [
      ['desk', 'Help desk', 'Topic groups sit beside an escalation route.'],
      ['ledger', 'Question ledger', 'A full-width accordion with a contact handoff.'],
    ],
  ],
  [
    'privacy',
    '/privacy',
    'Privacy',
    [['policy', 'Privacy document', 'Readable policy sections, section anchors and a status ledger.']],
  ],
  [
    'terms',
    '/terms',
    'Terms',
    [['agreement', 'Terms document', 'A clear clause index and uninterrupted reading column.']],
  ],
  [
    'book',
    '/book',
    'Book',
    [
      ['agenda', 'Booking agenda', 'The session format and scheduling action come first.'],
      ['intake', 'Booking intake', 'Prep and session fit are prominent beside the host scheduler.'],
    ],
  ],
  [
    'contact',
    '/contact',
    'Contact',
    [
      ['dispatch', 'Contact dispatch', 'A labeled message form beside an inquiry routing guide.'],
      ['directory', 'Contact directory', 'Contact paths and escalation guidance lead; the form follows.'],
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
