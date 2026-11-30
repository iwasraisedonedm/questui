export const ariaBlocks = [
  {
    slug: 'aria-palette-controls',
    title: 'Palette control bench',
    category: 'Interaction workspaces',
    description: 'Adjust HSL visually or by keyboard, with a separate exact hex field.',
    input: 'Caller-owned channel and exact-color field options',
    kind: 'AriaWorkspace',
    layout: 'palette',
  },
  {
    slug: 'aria-scheduling-window',
    title: 'Scheduling window',
    category: 'Interaction workspaces',
    description: 'Choose a date range with a keyboard-operable month and native typed dates.',
    input: 'Caller month, current range, availability bounds and optional month links',
    kind: 'AriaWorkspace',
    layout: 'schedule',
  },
  {
    slug: 'aria-collection-desk',
    title: 'Collection selection desk',
    category: 'Interaction workspaces',
    description: 'Browse an expandable route index beside a collection with native selection.',
    input: 'Caller navigation tree, current destination and independently selectable records',
    kind: 'AriaWorkspace',
    layout: 'collection',
  },
];
