export default [
  {
    slug: 'feedback-loop-rail',
    title: 'Feedback loop rail',
    summary: 'Show a deliberate return edge independently from a simple sequence.',
    fixture: {
      stages: [
        { label: 'Observe', detail: 'Read the draft' },
        { label: 'Adjust', detail: 'Resolve an ambiguity' },
        { label: 'Verify', detail: 'Check the result' },
      ],
      returnLabel: 'Repeat for the next unresolved item.',
    },
  },
  {
    slug: 'exploded-module-stack',
    title: 'Exploded module stack',
    summary: 'Separate the layers of an object while preserving their order.',
    fixture: {
      layers: [
        { label: 'Cover', detail: 'Orientation and window' },
        { label: 'Readout layer', detail: 'Labels and measurements' },
        { label: 'Base', detail: 'Support and mounting' },
      ],
    },
  },
  {
    slug: 'axonometric-room-plan',
    title: 'Axonometric room plan',
    summary: 'Project a floor grid and label each zone in a matching legend.',
    fixture: {
      zones: [
        { label: 'Studio', x: 0, y: 0, width: 4, depth: 5 },
        { label: 'Reading room', x: 5, y: 0, width: 5, depth: 4 },
        { label: 'Meeting room', x: 5, y: 5, width: 4, depth: 5 },
      ],
    },
  },
  {
    slug: 'priority-pyramid',
    title: 'Priority pyramid',
    summary: 'Communicate a ranked hierarchy without implying proportional data.',
    fixture: {
      levels: [{ label: 'Release decision' }, { label: 'Reviewed evidence' }, { label: 'Recorded observations' }],
    },
  },
  {
    slug: 'platform-overview-stack',
    title: 'Platform overview stack',
    summary: 'Orient readers with deliberate system bands and their units.',
    fixture: {
      audience: 'New contributors',
      environment: 'Local docs build',
      bands: [
        { label: 'Interface', components: ['Catalog', 'Search'] },
        { label: 'Build', components: ['Astro', 'Registry'] },
        { label: 'Sources', components: ['Docs', 'Tokens'] },
      ],
    },
  },
  {
    slug: 'medallion-data-pipeline',
    title: 'Medallion data pipeline',
    summary: 'Mark the purpose of each Bronze, Silver, and Gold data tier.',
    fixture: {
      tiers: [
        { tier: 'Bronze', dataset: 'Raw notes', rule: 'Preserve originals' },
        { tier: 'Silver', dataset: 'Validated records', rule: 'Check schema and provenance' },
        { tier: 'Gold', dataset: 'Published summary', rule: 'Aggregate accepted rows' },
      ],
    },
  },
  {
    slug: 'release-story-map',
    title: 'Release story map',
    summary: 'Cross user activities with release slices and leave omissions explicit.',
    fixture: {
      steps: ['Discover', 'Inspect', 'Reuse'],
      slices: [
        { label: 'First release', stories: ['Browse examples', 'Open preview', 'Copy registry source'] },
        { label: 'Next release', stories: ['Filter recipes', null, 'Compare upgrades'] },
      ],
    },
  },
  {
    slug: 'process-description-map',
    title: 'Biological process description',
    summary: 'Explain input, process and product in a simple biochemical flow.',
    fixture: {
      compartment: 'Cell cytosol',
      steps: [{ entityIn: 'Glucose', process: 'Glycolysis', entityOut: 'Pyruvate' }],
    },
  },
];
