/** @typedef {{value:string;label:string;glyph?:string;status?:'ready'|'pending'|'unavailable'}} Choice */
/** @typedef {{label:string;mode:string;items?:Choice[];groups?:Array<{label:string;items:Choice[]}>;selected?:string;initial?:string[]}} Spec */
/** @param {string} value @param {string} label @param {Omit<Choice,'value'|'label'>} [meta] @returns {Choice} */
const use = (value, label, meta) => ({ value, label, ...meta });
const fruit = ['Apple', 'Banana', 'Blueberry', 'Grapes', 'Pineapple', 'Strawberry', 'Watermelon'].map((x) =>
  use(x.toLowerCase(), x),
);
const fruits = [use('', 'Choose a fruit'), ...fruit.slice(0, 5)];
const states = [
  use('1', 'In progress', { status: 'pending' }),
  use('2', 'Completed', { status: 'ready' }),
  use('3', 'Pending', { status: 'pending' }),
  use('4', 'Cancelled', { status: 'unavailable' }),
  use('5', 'Rejected', { status: 'unavailable' }),
];
const deploy = [
  use('ready', 'Ready', { status: 'ready' }),
  use('error', 'Error', { status: 'unavailable' }),
  use('building', 'Building', { status: 'pending' }),
  use('queued', 'Queued'),
  use('initializing', 'Initializing', { status: 'pending' }),
  use('canceled', 'Canceled', { status: 'unavailable' }),
];
const team = (/** @type {string[]} */ names) =>
  names.map((name) =>
    use(name.toLowerCase().replaceAll(' ', '-'), name, {
      glyph: name
        .split(' ')
        .map((part) => part[0])
        .join(''),
    }),
  );
/** @type {Array<[number,string,Spec]>} */
const rows = [
  [11, 'In Dialog', { label: 'Fruit', mode: 'dialog', items: fruits }],
  [12, 'Multiple Selection', { label: 'Fruit choices', mode: 'multiple', items: fruit, initial: [] }],
  [15, 'Item Aligned', { label: 'Aligned fruit picker', mode: 'aligned', items: fruits, selected: 'apple' }],
  [
    16,
    'Access Levels',
    {
      label: 'Example access level',
      mode: 'details',
      selected: 'read_write',
      items: [
        use('full_access', 'Full access — manage access'),
        use('read_write', 'Read and write — edit and publish'),
        use('read_only', 'Read only — view the list'),
        use('no_access', 'No access — cannot view the list'),
      ],
    },
  ],
  [17, 'Status Bullets', { label: 'Workflow status', mode: 'bullets', items: states, selected: '2' }],
  [
    18,
    'User Avatars',
    {
      label: 'Example user',
      mode: 'avatar',
      items: team([
        'Alex Johnson',
        'Sarah Chen',
        'Michael Rodriguez',
        'Emma Wilson',
        'David Kim',
        'Aron Thompson',
        'James Brown',
        'Maria Garcia',
        'Nick Johnson',
        'Liam Thompson',
      ]),
      selected: 'michael-rodriguez',
    },
  ],
  [19, 'Status Badges', { label: 'Review state', mode: 'badges', items: states, selected: '3' }],
  [
    20,
    'Left Indicator',
    {
      label: 'Select an option',
      mode: 'leading',
      items: [use('', 'Choose an option'), use('1', 'Option 1'), use('2', 'Option 2'), use('3', 'Option 3')],
    },
  ],
  [
    21,
    'Clear Button',
    {
      label: 'Framework',
      mode: 'clear',
      items: [
        use('', 'Choose a framework'),
        use('next', 'Next.js'),
        use('svelte', 'SvelteKit'),
        use('nuxt', 'Nuxt.js'),
        use('remix', 'Remix'),
        use('astro', 'Astro'),
      ],
    },
  ],
  [
    23,
    'Overlapping Dots',
    { label: 'Deployment statuses', mode: 'marks', items: deploy, initial: deploy.slice(0, 5).map((d) => d.value) },
  ],
  [
    25,
    'Country Flags',
    {
      label: 'Country or region',
      mode: 'flags',
      selected: 'us',
      items: [
        use('us', 'United States', { glyph: 'US' }),
        use('gb', 'United Kingdom', { glyph: 'GB' }),
        use('de', 'Germany', { glyph: 'DE' }),
        use('fr', 'France', { glyph: 'FR' }),
        use('jp', 'Japan', { glyph: 'JP' }),
        use('au', 'Australia', { glyph: 'AU' }),
      ],
    },
  ],
  [
    26,
    'Status Filter',
    {
      label: 'Account status filter',
      mode: 'filter',
      selected: 'all',
      items: [
        use('all', 'All statuses'),
        use('active', 'Active', { status: 'ready' }),
        use('inactive', 'Inactive', { status: 'unavailable' }),
        use('pending', 'Pending', { status: 'pending' }),
        use('archived', 'Archived'),
      ],
    },
  ],
  [
    27,
    'Option Descriptions',
    {
      label: 'Workspace plan',
      mode: 'details',
      selected: 'startup',
      items: [
        use('startup', 'Startup — up to 10 people'),
        use('business', 'Business — growing teams'),
        use('enterprise', 'Enterprise — larger organizations'),
      ],
    },
  ],
  [
    28,
    'Timezone Offsets',
    {
      label: 'Fixed timezone offset',
      mode: 'zones',
      groups: [
        {
          label: 'Americas',
          items: [use('est', 'EST (UTC−05:00)'), use('cst', 'CST (UTC−06:00)'), use('pst', 'PST (UTC−08:00)')],
        },
        { label: 'Europe', items: [use('gmt', 'GMT (UTC+00:00)'), use('cet', 'CET (UTC+01:00)')] },
        { label: 'Asia', items: [use('ist', 'IST (UTC+05:30)'), use('jst', 'JST (UTC+09:00)')] },
      ],
    },
  ],
  [
    29,
    'Team Assignment',
    {
      label: 'Assign to',
      mode: 'team',
      items: team(['Sarah Chen', 'Alex Kim', 'Maria Garcia', 'James Wilson']),
      selected: 'sarah-chen',
    },
  ],
  [
    30,
    'Priority Badges',
    {
      label: 'Priority',
      mode: 'badges',
      selected: 'none',
      items: [
        use('none', 'No priority'),
        use('urgent', 'Urgent', { status: 'unavailable' }),
        use('high', 'High', { status: 'pending' }),
        use('medium', 'Medium', { status: 'pending' }),
        use('low', 'Low', { status: 'ready' }),
      ],
    },
  ],
  [
    31,
    'Font Preview',
    {
      label: 'Typeface preview',
      mode: 'font',
      selected: 'sans',
      items: [use('sans', 'Sans'), use('mono', 'Mono'), use('serif', 'Serif')],
    },
  ],
  [
    32,
    'Category Icons',
    {
      label: 'Asset category',
      mode: 'icons',
      selected: 'documents',
      items: [
        use('documents', 'Documents', { glyph: '[D]' }),
        use('images', 'Images', { glyph: '[I]' }),
        use('archives', 'Archives', { glyph: '[A]' }),
      ],
    },
  ],
];
export const reuiSelectAdvanced = rows.map(([n, title, spec]) => ({ id: 'reui-select-' + n, title, spec }));
