/** @typedef {{title:string;body:string|Array<[string,string]>}} Panel */
/** @typedef {{label:string;description?:string;mode:string;panels:Panel[];footer?:string}} Spec */
/** @param {string} title @param {Panel['body']} body @returns {Panel} */
const panel = (title, body) => ({ title, body });
const generic = [panel('Panel A', 'First sample summary.'), panel('Panel B', 'Second sample summary.')];
/** @type {Array<[string,Spec]>} */
const cases = [
  [
    'Basic',
    {
      label: 'Section header',
      description: 'Description for the section',
      mode: 'basic',
      panels: [panel('Panel heading', 'A single working frame body.')],
      footer: 'Section footer',
    },
  ],
  [
    'Separated Panels',
    {
      label: 'Separated section',
      description: 'Each panel has a visible boundary.',
      mode: 'separate',
      panels: generic,
    },
  ],
  [
    'Stacked Panels',
    { label: 'Stacked section', description: 'Two panels share a frame and a seam.', mode: 'stack', panels: generic },
  ],
  [
    'Stacked Dense',
    {
      label: 'Dense stacked section',
      description: 'Packing related rows together.',
      mode: 'stack-dense',
      panels: generic,
    },
  ],
  [
    'Collapsible Panels',
    {
      label: 'Start',
      mode: 'collapse',
      panels: [panel('Run description', 'Read the local run instructions. This example does not start a job.')],
    },
  ],
  [
    'Ghost Variant',
    {
      label: 'No outer border',
      description: 'A quiet frame grouped by its headings.',
      mode: 'ghost',
      panels: [panel('Surface', 'The inner panel retains a visible outline.')],
    },
  ],
  [
    'Dense Layout',
    {
      label: 'Inventory check',
      description: 'Illustrative stock monitoring.',
      mode: 'dense',
      panels: [
        panel('Stock summary', [
          ['Available', '24 units'],
          ['Allocated', '8 units'],
          ['Restock', 'Pending'],
        ]),
      ],
    },
  ],
  [
    'Stacked Rows',
    {
      label: 'Server logs',
      description: 'Sample activity and errors.',
      mode: 'logs',
      panels: [panel('12:04', 'Build queued'), panel('12:05', 'Checks passed'), panel('12:06', 'Preview ready')],
    },
  ],
  [
    'Extra Small Spacing',
    {
      label: 'Project configuration',
      description: 'Review the example environment.',
      mode: 'xs',
      panels: [
        panel('Runtime', [
          ['Target', 'Browser'],
          ['Mode', 'Preview'],
        ]),
      ],
      footer: 'Local example',
    },
  ],
  [
    'Small Spacing',
    {
      label: 'Database overview',
      description: 'A compact fixture summary.',
      mode: 'sm',
      panels: [
        panel('Database', [
          ['Tables', '12'],
          ['Connections', '3'],
        ]),
      ],
      footer: 'Preview metrics',
    },
  ],
  [
    'Default Spacing',
    {
      label: 'User profile',
      description: 'A sample directory card.',
      mode: 'default',
      panels: [
        panel('Profile', [
          ['Display name', 'Alex Rivera'],
          ['Role', 'Editor'],
        ]),
      ],
      footer: 'No changes pending',
    },
  ],
  [
    'Large Spacing',
    {
      label: 'System analytics',
      description: 'Illustrative traffic and usage.',
      mode: 'lg',
      panels: [
        panel('Activity', [
          ['Requests', '1.2k'],
          ['Latency', '94 ms'],
        ]),
      ],
      footer: 'Last 24 hours',
    },
  ],
  [
    'Small Radius',
    {
      label: 'Network diagnostics',
      description: 'A tight square diagnostic surface.',
      mode: 'edge-xs',
      panels: [
        panel('Network', [
          ['Latency', '16 ms'],
          ['Packet loss', '0%'],
        ]),
      ],
      footer: 'Last test complete',
    },
  ],
  [
    'Medium Radius',
    {
      label: 'Media library',
      description: 'Review local assets and downloads.',
      mode: 'edge-sm',
      panels: [
        panel('Library', [
          ['Images', '18'],
          ['Exports', '4'],
        ]),
      ],
      footer: 'Library ready',
    },
  ],
  [
    'Large Radius',
    {
      label: 'Team collaboration',
      description: 'Sample team members and invitations.',
      mode: 'edge-lg',
      panels: [
        panel('Workspace', [
          ['Active members', '24'],
          ['Draft invites', '2'],
        ]),
      ],
      footer: 'No invitations sent',
    },
  ],
  [
    'Default Radius',
    {
      label: 'Default layout',
      description: 'Standard square frame geometry.',
      mode: 'edge-default',
      panels: [
        panel('Layout', [
          ['Columns', '2'],
          ['Spacing', 'Standard'],
        ]),
      ],
      footer: 'Default frame',
    },
  ],
  [
    'Extra Large Radius',
    {
      label: 'Creative portfolio',
      description: 'A roomy square presentation frame.',
      mode: 'edge-xl',
      panels: [panel('Gallery view', 'A portfolio preview that follows terminal geometry.')],
      footer: 'Browse 12 sample projects',
    },
  ],
  [
    'Content-Only Panels',
    {
      label: 'Separated account panels',
      mode: 'content',
      panels: [
        panel('Account snapshot', 'Sample seats and billing limits are ready for review.'),
        panel('Team activity', '24 sample members were active this week.'),
      ],
    },
  ],
  [
    'Stacked Content-Only',
    {
      label: 'Stacked account panels',
      mode: 'content-stack',
      panels: [
        panel('Account snapshot', 'Sample seats and billing limits are ready for review.'),
        panel('Team activity', '24 sample members were active this week.'),
      ],
    },
  ],
];
export const reuiFrameRecipes = cases.map(([title, spec], i) => ({ id: 'reui-frame-' + (i + 1), title, spec }));
