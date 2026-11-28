export default [
  {
    slug: 'request-sequence',
    title: 'Request sequence',
    summary: 'Follow time-ordered messages between terminal, catalog, and storage lifelines.',
    fixture: {
      participants: [
        { id: 'terminal', label: 'Terminal' },
        { id: 'catalog', label: 'Catalog' },
        { id: 'storage', label: 'Storage' },
      ],
      messages: [
        { from: 'terminal', to: 'catalog', label: 'List bundles' },
        { from: 'catalog', to: 'storage', label: 'Read manifest' },
        { from: 'storage', to: 'catalog', label: 'Manifest', kind: 'reply' },
        { from: 'catalog', to: 'terminal', label: 'Bundle list', kind: 'reply' },
      ],
    },
  },
  {
    slug: 'review-state-machine',
    title: 'Review state machine',
    summary: 'Inspect valid review transitions, including an explicit return to draft.',
    fixture: {
      states: [
        { id: 'draft', label: 'Draft', kind: 'initial' },
        { id: 'review', label: 'Review' },
        { id: 'published', label: 'Published', kind: 'terminal' },
      ],
      transitions: [
        { from: 'draft', to: 'review', event: 'Submit draft' },
        { from: 'review', to: 'draft', event: 'Request changes' },
        { from: 'review', to: 'published', event: 'Approve' },
      ],
      current: 'review',
    },
  },
  {
    slug: 'handoff-swimlanes',
    title: 'Handoff swimlanes',
    summary: 'Track responsibilities and explicit handoffs across shared phases.',
    fixture: {
      lanes: [
        { id: 'design', label: 'Design' },
        { id: 'build', label: 'Build' },
        { id: 'release', label: 'Release' },
      ],
      phases: [
        { id: 'plan', label: '01 / Plan' },
        { id: 'make', label: '02 / Make' },
        { id: 'check', label: '03 / Check' },
      ],
      tasks: [
        { lane: 'design', phase: 'plan', label: 'Confirm layout', handoff: 'build' },
        { lane: 'build', phase: 'make', label: 'Assemble preview', handoff: 'release' },
        { lane: 'release', phase: 'check', label: 'Verify catalog' },
      ],
    },
  },
  {
    slug: 'intake-process',
    title: 'Intake process',
    summary: 'Trace what goes in and comes out of each stage, with explicit acceptance gates.',
    fixture: {
      stages: [
        {
          title: 'Capture',
          input: 'Widget request',
          action: 'Name the job and audience',
          output: 'Scoped brief',
          gate: 'Has one primary task',
        },
        {
          title: 'Review',
          input: 'Scoped brief',
          action: 'Check existing patterns',
          output: 'Build or reuse decision',
          gate: 'No duplicate pattern',
        },
        {
          title: 'Queue',
          input: 'Build decision',
          action: 'Attach sample data',
          output: 'Ready for design',
        },
      ],
    },
  },
  {
    slug: 'onboarding-journey',
    title: 'Onboarding journey',
    summary: 'Map a user’s path through touchpoints, moments of friction, and improvements.',
    fixture: {
      persona: 'First-time widget author',
      moments: [
        { stage: 'Discover', action: 'Scan example layouts', touchpoint: 'Gallery', mood: 'neutral' },
        {
          stage: 'Adopt',
          action: 'Copy a widget into a starter',
          touchpoint: 'Registry',
          mood: 'friction',
          opportunity: 'Show required imports before copy.',
        },
        {
          stage: 'Verify',
          action: 'Compare light and dark modes',
          touchpoint: 'Workbench',
          mood: 'confidence',
          opportunity: 'Link straight to the preview fixture.',
        },
      ],
    },
  },
  {
    slug: 'service-blueprint',
    title: 'Service blueprint',
    summary: 'Separate the user-facing experience from operational work and supporting systems.',
    fixture: {
      touchpoints: [
        {
          stage: 'Request',
          evidence: 'Request receipt',
          customer: 'Submit a widget brief',
          frontstage: 'Confirm receipt',
          backstage: 'Deduplicate requests',
          support: 'Intake queue',
        },
        {
          stage: 'Review',
          evidence: 'Review note',
          customer: 'Read proposed scope',
          frontstage: 'Explain acceptance criteria',
          backstage: 'Assign a reviewer',
          support: 'Pattern catalog',
        },
        {
          stage: 'Deliver',
          evidence: 'Preview link',
          customer: 'Try the widget',
          frontstage: 'Share the preview',
          backstage: 'Verify both themes',
          support: 'Static preview build',
        },
      ],
    },
  },
  {
    slug: 'event-model',
    title: 'Event model',
    summary: 'Follow what triggers each command, what event records it, and which read model changes.',
    fixture: {
      slices: [
        { trigger: 'Author submits a draft', command: 'Submit draft', event: 'Draft submitted', view: 'Review inbox' },
        {
          trigger: 'Reviewer approves the draft',
          command: 'Approve draft',
          event: 'Draft approved',
          view: 'Release queue',
        },
        {
          trigger: 'Publisher selects release',
          command: 'Publish widget',
          event: 'Widget published',
          view: 'Widget index',
        },
      ],
    },
  },
  {
    slug: 'procedure-rail',
    title: 'Procedure rail',
    summary: 'Show procedure status and the exact next step without implying live execution.',
    fixture: {
      steps: [
        {
          label: 'Choose a base widget',
          detail: 'Start from the catalog example closest to your use case.',
          status: 'done',
        },
        { label: 'Add your own values', detail: 'Replace the fixture with your own measurements.', status: 'current' },
        {
          label: 'Check both themes',
          detail: 'Verify labels, emphasis, and contrast in light and dark modes.',
          status: 'pending',
        },
      ],
    },
  },
];
