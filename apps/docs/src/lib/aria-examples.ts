export const ariaCollectionNavigation = {
  label: 'Reference library navigation',
  currentHref: '/blocks/aria-collection-desk/',
  nodes: [
    {
      name: 'Workspace',
      href: '/blocks/',
      children: [
        { name: 'Collection desk', href: '/blocks/aria-collection-desk/' },
        { name: 'Interaction workbench', href: '/interaction-workbench/' },
        { name: 'Scheduling window', href: '/blocks/aria-scheduling-window/' },
      ],
    },
    { name: 'Design system', href: '/design-system/' },
  ],
};

export const ariaExamples: Record<string, object> = {
  'aria-palette-controls': {
    channels: { label: 'HSL channels', appearance: 'plane', value: { hue: 218, saturation: 72, lightness: 62 } },
    exactColor: { label: 'Hex value', value: '#2497BC' },
  },
  'aria-scheduling-window': {
    schedule: {
      month: '2026-12',
      start: '2026-12-03',
      end: '2026-12-06',
      min: '2026-12-02',
      max: '2026-12-22',
      unavailableDates: ['2026-12-10'],
      label: 'Sample maintenance window',
    },
  },
  'aria-collection-desk': {
    navigation: ariaCollectionNavigation,
    collection: {
      label: 'Artifacts',
      layout: 'rows',
      selection: { name: 'artifact', values: ['manifest'] },
      items: [
        { title: 'Release manifest', value: 'manifest', detail: 'A named record of the proposed release.' },
        {
          title: 'Review packet',
          value: 'review',
          detail: 'Inspect the proof before forwarding the record.',
          href: '/blocks/journey-releases-review/',
        },
        { title: 'Archived proof', value: 'archive', detail: 'Retained for inspection only.', disabled: true },
      ],
    },
  },
};
