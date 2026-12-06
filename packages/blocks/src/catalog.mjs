import { tuileWidgetBlocks } from './tuile-recipes/catalog.mjs';
import { instrumentBlocks } from './instrument-catalog.mjs';
import { terminalTemplateBlocks } from './terminal-template-catalog.mjs';
import { signalStudyBlock } from './signal-study-catalog.mjs';
import { illustrationBlocks } from './illustrations/illustration-catalog.mjs';
import { fieldBlocks, operatorBlock } from './field-catalog.mjs';
import { ariaBlocks } from './aria-catalog.mjs';
import { journeyBlocks } from './journey-catalog.mjs';
import { readoutBlocks } from './readout-catalog.mjs';
import { platformBlocks } from './platform-catalog.mjs';
import { roadmap } from './roadmap.mjs';
import { studioBlocks } from './studio-catalog.mjs';
import { tuileBlocks, tuileComposerBlocks, tuileMonitorBlock } from './tuile-catalog.mjs';
import { workbenchBlocks } from './workbench-catalog.mjs';

/** Each entry is a task-specific composition of shared primitives, not a new UI export. */
const entries = [
  [
    'workspace-navigation',
    'Application shells',
    'Workspace navigation',
    'Switch between workspace destinations without hiding the current route.',
    'Nav',
    'Destinations and current route',
  ],
  [
    'agent-review-queue',
    'AI & agents',
    'Agent review queue',
    'Inspect caller-owned review items. Decisions remain with the host.',
    'Queue',
    'Review items and exact state',
  ],
  [
    'service-health',
    'Infrastructure & DevOps',
    'Service health',
    'Filter a service snapshot by name or health.',
    'Records',
    'Service, health and latency',
  ],
  [
    'kpi-comparison',
    'Dashboards & analytics',
    'KPI comparison',
    'Compare one measurement across periods without mixing units.',
    'Measure',
    'Period observations and unit',
  ],
  [
    'developer-commands',
    'Developer tools',
    'Developer commands',
    'Find documented actions and their shortcuts. This block does not execute commands.',
    'Records',
    'Command, shortcut and availability',
  ],
  [
    'resource-index',
    'Navigation',
    'Resource index',
    'Browse a named group of entry points and identify the current destination.',
    'Nav',
    'Labeled destinations',
  ],
  [
    'session-access',
    'Authentication',
    'Session access',
    'Explain the current session state and link to host-provided access routes. No authentication runs here.',
    'Nav',
    'Access guidance and destination links',
  ],
  [
    'settings-review',
    'Settings & administration',
    'Settings review',
    'Inspect configured values and pending changes without mutating settings.',
    'Queue',
    'Settings summaries and their state',
  ],
  [
    'data-quality',
    'Data management',
    'Data quality',
    'Filter validation findings by field, source and severity.',
    'Records',
    'Field issues and severity',
  ],
  [
    'release-highlights',
    'Marketing & websites',
    'Release highlights',
    'Read a product release sequence with detail on each shipped milestone.',
    'History',
    'Release timestamps and notes',
  ],
  [
    'billing-spend',
    'Commerce & billing',
    'Billing spend',
    'Compare caller-supplied spend in one currency across periods. No checkout is performed.',
    'Measure',
    'Period costs and currency',
  ],
  [
    'message-triage',
    'Communication',
    'Message triage',
    'Inspect message summaries and triage state without sending a reply.',
    'Queue',
    'Message summaries and state',
  ],
  [
    'schedule-agenda',
    'Scheduling & productivity',
    'Schedule agenda',
    'Read a dated list of upcoming and completed events.',
    'History',
    'Event date, description and state',
  ],
  [
    'access-review',
    'Security & governance',
    'Access review',
    'Filter the recorded scope and status of access reviews. No permissions are changed.',
    'Records',
    'Subject, scope and review status',
  ],
  [
    'incident-updates',
    'System & feedback',
    'Incident updates',
    'Read an incident timeline, including pending follow-ups.',
    'History',
    'Timestamped incident events',
  ],
  [
    'editorial-profile',
    'Editorial & portfolio',
    'Editorial profile',
    'A ruled identity masthead with facts and a linked directory.',
    'EditorialProfile',
    'Profile identity, facts and destinations',
  ],
  [
    'editorial-work-ledger',
    'Editorial & portfolio',
    'Editorial work ledger',
    'Scan dated work and open native disclosures for additional context.',
    'EditorialWork',
    'Dated work entries, states, links and details',
  ],
  [
    'editorial-activity',
    'Editorial & portfolio',
    'Editorial activity',
    'Show supplied activity with exact numeric cells and a source note.',
    'EditorialActivity',
    'Activity labels and values, optional provenance link',
  ],
  [
    'editorial-colophon',
    'Editorial & portfolio',
    'Editorial colophon',
    'Close a page with a compact publication record and resource links.',
    'EditorialColophon',
    'Publication key/value details and accessible destinations',
  ],
  [
    'lined-hero',
    'Lined marketing',
    'Lined hero',
    'A two-pane introduction paired with an original terminal topology diagram.',
    'LinedHero',
    'Headline, actions and optional node diagram',
  ],
  [
    'lined-partner-rail',
    'Lined marketing',
    'Partner rail',
    'Browse a single, keyboard-scrollable strip of partners without autoplay.',
    'LinedPartners',
    'Partner names, optional logo sources and destinations',
    'rail',
  ],
  [
    'lined-partner-groups',
    'Lined marketing',
    'Partner groups',
    'Expand labeled groups of partners using native disclosures.',
    'LinedPartners',
    'Named partner groups and their members',
    'groups',
  ],
  [
    'lined-social-links',
    'Lined marketing',
    'Social links grid',
    'Navigate a joined grid of labeled destinations with short channel details.',
    'LinedSocial',
    'Destination labels, links and optional marks',
  ],
  [
    'lined-metrics',
    'Lined marketing',
    'Metrics and trend',
    'Read headline numbers, a line chart and its exact underlying values.',
    'LinedMetrics',
    'Metric values, timed observations and optional provenance',
  ],
  [
    'lined-team',
    'Lined marketing',
    'Team roster',
    'Browse a compact team directory with square monograms, roles and bios.',
    'LinedTeam',
    'Member names, roles, monograms and optional links',
  ],
  [
    'lined-testimonial-ledger',
    'Lined marketing',
    'Testimonial ledger',
    'Read attributed quotes in a continuous ruled column.',
    'LinedTestimonials',
    'Quotes, attributions and optional role labels',
    'ledger',
  ],
  [
    'lined-testimonial-rails',
    'Lined marketing',
    'Testimonial rails',
    'Browse up to two independently scrollable quote lanes without autoplay.',
    'LinedTestimonials',
    'One or two lists of attributed quotes',
    'rails',
  ],
  [
    'lined-journal-cards',
    'Lined marketing',
    'Journal cards',
    'Show article metadata and optional cover images in a responsive card grid.',
    'LinedJournal',
    'Article titles, links, dates and optional cover images',
    'cards',
  ],
  [
    'lined-journal-index',
    'Lined marketing',
    'Journal index',
    'Scan an image-free publication index with shared row rules.',
    'LinedJournal',
    'Article titles, links, dates and optional categories',
    'index',
  ],
  [
    'lined-route-recovery',
    'Lined application',
    'Route recovery',
    'Recover from a missing route with home navigation and an optional choose-your-route diagnostic.',
    'LinedRecovery',
    'Requested path, home link and destination hints',
  ],
  [
    'lined-sign-in',
    'Lined application',
    'Sign-in panel',
    'Use a native form with a caller-owned endpoint, or a disabled static preview.',
    'LinedSignIn',
    'Trusted same-origin POST target, recovery link and optional hidden fields',
  ],
];
const base = entries.map(([slug, category, title, description, kind, input, layout]) => ({
  slug,
  category,
  title,
  description,
  kind,
  input,
  ...(layout ? { layout } : {}),
}));
export const blocks = [
  ...base,
  ...roadmap,
  ...platformBlocks,
  ...workbenchBlocks,
  ...tuileBlocks,
  ...tuileComposerBlocks,
  tuileMonitorBlock,
  ...tuileWidgetBlocks,
  ...studioBlocks,
  ...readoutBlocks,
  ...journeyBlocks,
  ...ariaBlocks,
  ...fieldBlocks,
  operatorBlock,
  signalStudyBlock,
  ...terminalTemplateBlocks,
  ...instrumentBlocks,
  ...illustrationBlocks,
].map(({ slug, category, title, description, kind, input, layout, ...extras }) => ({
  slug,
  category,
  title,
  description,
  kind,
  input,
  ...(layout ? { layout } : {}),
  ...('scene' in extras ? { scene: extras.scene } : {}),
  ...('preset' in extras ? { preset: extras.preset } : {}),
  ...('upstreamModule' in extras ? { upstreamModule: extras.upstreamModule } : {}),
  name: 'block-' + slug,
  route: '/blocks/' + slug + '/',
}));
export const categories = [...new Set(blocks.map((block) => block.category))];
const slug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const expansions = new Set(['Editorial & portfolio', 'Lined marketing', 'Lined application']);
const established = [...base, ...roadmap].filter((block) => !expansions.has(block.category));
const establishedCategories = new Set(established.map((block) => block.category));
if (
  new Set(blocks.map((block) => block.name)).size !== blocks.length ||
  !blocks.every((block) => slug.test(block.slug)) ||
  established.length !== 150 ||
  establishedCategories.size !== 15 ||
  ![...establishedCategories].every(
    (category) => established.filter((block) => block.category === category).length === 10,
  )
) {
  throw Error('Block slugs must be unique and the original fifteen ten-block categories must remain intact.');
}
