import type { FieldConsoleProps } from '../../../../packages/blocks/src/field-console-types';

type Example = Omit<FieldConsoleProps, 'title' | 'description' | 'layout'>;
const slugs = ['field-reference-console', 'field-operations-console', 'field-theme-console'];
const labels = ['Reference', 'Operations', 'Theme & type'];
const viewLinks = (active: string, isGuidePage = false) =>
  slugs.map((slug, index) => ({
    label: labels[index] ?? slug,
    href: isGuidePage && index === 0 ? '/terminal-field-guide/' : '/widgets/' + slug + '/',
    current: slug === active,
  }));
const guide = {
  transcript: [
    { label: 'PATH', value: 'library / field console / reference' },
    { label: 'KIT', value: 'Astro and the canonical TUI tokens' },
    { label: 'MODE', value: 'Static first; open a real link to navigate' },
    { label: 'STATE', value: 'Reference examples, no connected service' },
  ],
  sections: [
    {
      title: 'Start with a surface',
      text: 'The left rail is for finding an area of work. The center is for understanding or acting. Keep the right outline local to the current view.',
    },
    {
      title: 'Show one active route',
      text: 'Mark one destination in each navigation set. Focus, current location and status have different jobs, even when they share an accent.',
    },
    {
      title: 'Keep density readable',
      text: 'Compact labels and thin rules create rhythm. Keep prose at the body size and let it wrap before reducing type.',
    },
  ],
};
const status: Example['status'] = [
  { label: 'MODE', value: 'Reference data' },
  { label: 'LAYOUT', value: 'Responsive' },
  { label: 'RUNTIME', value: 'Astro static' },
];
const nav = (active: string, isGuidePage = false): NonNullable<Example['nav']> => [
  { label: 'Field consoles', links: viewLinks(active, isGuidePage) },
  {
    label: 'Component library',
    links: [
      { label: 'Browse components', href: '/components/browse/' },
      { label: 'Installable blocks', href: '/widgets/' },
      { label: 'Interaction workbench', href: '/interaction-workbench/' },
    ],
  },
  {
    label: 'Design rules',
    links: [
      { label: 'TUI design system', href: '/design-system/' },
      { label: 'Comparison workbench', href: '/comparison-workbench/' },
    ],
  },
];
export const fieldExamples: Record<string, Example> = {
  'field-reference-console': {
    ...guide,
    views: viewLinks('field-reference-console'),
    nav: nav('field-reference-console'),
    status,
  },
  'field-operations-console': {
    views: viewLinks('field-operations-console'),
    nav: nav('field-operations-console'),
    records: [
      { name: 'Package assembly', stage: 'Ready', detail: 'Index matched the source bundle.' },
      { name: 'Review packet', stage: 'Under review', detail: 'Two checks remain before acceptance.' },
      { name: 'Output inventory', stage: 'Pending', detail: 'Wait for the review reference.' },
    ],
    trend: { label: 'Recorded checks per window', values: [2, 3, 3, 5, 4, 6, 7, 6, 8] },
    progress: { label: 'Completed checks', value: 8, max: 10 },
    status: [
      { label: 'DATA', value: 'Sample snapshot' },
      { label: 'ALERTS', value: 'None recorded' },
      { label: 'WRITE', value: 'Unavailable' },
    ],
    sections: [
      {
        title: 'Read the exact values',
        text: 'Open the sparkline’s data disclosure for the exact series. The progress label and records remain readable without color.',
      },
    ],
  },
  'field-theme-console': {
    views: viewLinks('field-theme-console'),
    nav: nav('field-theme-console'),
    status,
    sections: [
      {
        title: 'Separate selection and focus',
        text: 'A selected route gets a persistent mark and fill. The keyboard focus outline is temporary and stays visible on either surface.',
      },
      {
        title: 'Separate chrome and prose',
        text: 'Use the project mono stack, compact metadata, and readable body text. Use the palette selector to inspect the same roles in light and dark.',
      },
    ],
  },
};
export const fieldGuideExample: Example = {
  ...guide,
  views: viewLinks('field-reference-console', true),
  nav: nav('field-reference-console', true),
  status,
};
