const node = (id, label, detail) => ({ id, label, detail });
const edge = (from, to) => ({ from, to });
export default [
  {
    slug: 'release-event-timeline',
    title: 'Release event timeline',
    summary: 'Read ordered checkpoints with their calendar dates.',
    fixture: {
      events: [
        { title: 'Freeze content', date: '2026-11-23', state: 'complete' },
        { title: 'Review preview', date: '2026-11-26', state: 'active' },
        { title: 'Approve cutover', date: '2026-11-30', state: 'pending' },
      ],
      note: 'Dates are supplied by the publisher.',
    },
  },
  {
    slug: 'release-calendar-gantt',
    title: 'Release calendar Gantt',
    summary: 'Compare task lengths and see which intervals overlap.',
    fixture: {
      tasks: [
        { label: 'Draft content', start: '2026-11-21', end: '2026-11-25' },
        { label: 'Review references', start: '2026-11-24', end: '2026-11-27' },
        { label: 'Stage release', start: '2026-11-28', end: '2026-11-30' },
      ],
    },
  },
  {
    slug: 'source-tree-map',
    title: 'Source tree map',
    summary: 'Show levels of a documentation tree with native expandable branches.',
    fixture: {
      nodes: [
        {
          name: 'handbook',
          open: true,
          children: [
            { name: 'start.md' },
            { name: 'architecture', open: true, children: [{ name: 'overview.md' }, { name: 'decisions.md' }] },
            { name: 'reference', children: [{ name: 'tokens.md' }] },
          ],
        },
      ],
    },
  },
  {
    slug: 'team-routing-chart',
    title: 'Team routing chart',
    summary: 'Show reporting relationships and ownership roles.',
    fixture: {
      nodes: [
        node('lead', 'Editorial lead', 'Accountable'),
        node('docs', 'Documentation', 'Draft'),
        node('quality', 'Quality desk', 'Review'),
      ],
      edges: [edge('lead', 'docs'), edge('lead', 'quality')],
    },
  },
  {
    slug: 'git-branch-ledger',
    title: 'Git branch ledger',
    summary: 'Read parent links and inspect a two-parent merge.',
    fixture: {
      commits: [
        { id: 'a841c2d', message: 'Base snapshot', parents: [], branch: 'main' },
        { id: 'b442ef1', message: 'Add sample', parents: ['a841c2d'], branch: 'docs' },
        { id: 'c31390a', message: 'Refresh index', parents: ['a841c2d'], branch: 'main' },
        { id: 'd54aa7f', message: 'Merge notes', parents: ['b442ef1', 'c31390a'], branch: 'main' },
      ],
    },
  },
  {
    slug: 'read-only-access-matrix',
    title: 'Read-only access matrix',
    summary: 'Compare what each role can do without offering an update.',
    fixture: {
      roles: ['Reader', 'Author', 'Reviewer'],
      permissions: [
        { id: 'read', label: 'Read', granted: ['Reader', 'Author', 'Reviewer'] },
        { id: 'draft', label: 'Draft', granted: ['Author'] },
        { id: 'review', label: 'Review', granted: ['Reviewer'] },
      ],
      note: 'Recorded policy only. No permissions are changed.',
    },
  },
  {
    slug: 'document-data-flow',
    title: 'Document data flow',
    summary: 'Trace an input record through validation to storage.',
    fixture: {
      nodes: [
        node('in', 'Copy draft', 'Input'),
        node('check', 'Validate fields', 'Transform'),
        node('store', 'Record index', 'Storage'),
      ],
      edges: [edge('in', 'check'), edge('check', 'store')],
    },
  },
  {
    slug: 'platform-integration-hub',
    title: 'Platform integration hub',
    summary: 'Map sources and downstream consumers around an integration hub.',
    fixture: {
      nodes: [
        node('api', 'Authoring API', 'Producer'),
        node('csv', 'CSV import', 'Producer'),
        node('hub', 'Mapping service', 'Hub'),
        node('docs', 'Docs site', 'Consumer'),
        node('logs', 'Audit log', 'Consumer'),
      ],
      edges: [edge('api', 'hub'), edge('csv', 'hub'), edge('hub', 'docs'), edge('hub', 'logs')],
    },
  },
];
