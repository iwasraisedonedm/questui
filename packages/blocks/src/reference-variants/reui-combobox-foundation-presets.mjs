/** @typedef {{value:string;label:string;description?:string;group?:string;initials?:string;disabled?:boolean}} Option */
/** @typedef {{label:string;placeholder?:string;mode?:string;items:Option[];initial?:string;disabled?:boolean;invalid?:boolean;clear?:boolean;highlight?:boolean;popup?:boolean;portrait?:boolean}} Spec */
/** @param {string} value @param {string} label @param {Partial<Option>} [meta] @returns {Option} */
const item = (value, label, meta) => ({ value, label, ...meta });
const basic = [
  item('next', 'Next.js'),
  item('svelte', 'SvelteKit'),
  item('nuxt', 'Nuxt.js'),
  item('remix', 'Remix'),
  item('astro', 'Astro'),
];
/** @type {Array<[string,Array<[string,string,string]>]>} */
const offsets = [
  [
    'Americas',
    [
      ['new-york', 'New York', '−05:00'],
      ['los-angeles', 'Los Angeles', '−08:00'],
      ['chicago', 'Chicago', '−06:00'],
      ['toronto', 'Toronto', '−05:00'],
      ['vancouver', 'Vancouver', '−08:00'],
      ['sao-paulo', 'São Paulo', '−03:00'],
    ],
  ],
  [
    'Europe',
    [
      ['london', 'London', '+00:00'],
      ['paris', 'Paris', '+01:00'],
      ['berlin', 'Berlin', '+01:00'],
      ['rome', 'Rome', '+01:00'],
      ['madrid', 'Madrid', '+01:00'],
      ['amsterdam', 'Amsterdam', '+01:00'],
    ],
  ],
  [
    'Asia/Pacific',
    [
      ['tokyo', 'Tokyo', '+09:00'],
      ['shanghai', 'Shanghai', '+08:00'],
      ['singapore', 'Singapore', '+08:00'],
      ['dubai', 'Dubai', '+04:00'],
      ['sydney', 'Sydney', '+11:00'],
      ['seoul', 'Seoul', '+09:00'],
    ],
  ],
];
const zones = offsets.flatMap(([group, rows]) =>
  rows.map(([value, label, offset]) => item(value, label + ' · UTC' + offset, { group })),
);
/** @param {string[]} names */
const people = (names) =>
  names.map((label, i) =>
    item('person-' + (i + 1), label, {
      description: label.split(' ')[0].toLowerCase() + '@example.test',
      initials: label
        .split(' ')
        .map((word) => word[0])
        .join(''),
    }),
  );
const frameworks = 'Framework';
const choose = 'Choose a framework';
const common = { label: frameworks, placeholder: choose, items: basic };
/** @type {Array<[number,string,Spec]>} */
const recipes = [
  [1, 'Basic', common],
  [2, 'Disabled', { ...common, disabled: true }],
  [3, 'Invalid', { ...common, invalid: true }],
  [4, 'Clear Button', { ...common, clear: true, initial: 'next' }],
  [5, 'Auto-Highlight', { ...common, highlight: true }],
  [6, 'Grouped Options', { label: 'Timezone', placeholder: 'Choose a fixed offset', items: zones, mode: 'zones' }],
  [7, 'Group Separators', { label: 'Timezone', placeholder: 'Choose a fixed offset', items: zones, mode: 'separated' }],
  [
    8,
    'Large List',
    {
      label: 'Inventory item',
      placeholder: 'Search 100 items',
      items: Array.from({ length: 100 }, (_, i) => item('item-' + (i + 1), 'Item ' + (i + 1))),
    },
  ],
  [9, 'Icon Addon', { ...common, mode: 'icon' }],
  [
    10,
    'Country Picker',
    {
      label: 'Country',
      placeholder: 'Search countries',
      popup: true,
      portrait: true,
      items: [
        item('af', 'Afghanistan', { initials: 'AF' }),
        item('al', 'Albania', { initials: 'AL' }),
        item('dz', 'Algeria', { initials: 'DZ' }),
        item('as', 'American Samoa', { initials: 'AS' }),
        item('ad', 'Andorra', { initials: 'AD' }),
        item('ao', 'Angola', { initials: 'AO' }),
      ],
    },
  ],
  [11, 'In Form', { ...common, mode: 'form' }],
  [
    16,
    'Custom Items',
    {
      label: 'Directory member',
      placeholder: 'Search members',
      popup: true,
      portrait: true,
      items: people([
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
    },
  ],
  [17, 'In Dialog', { ...common, mode: 'dialog' }],
  [18, 'Custom Trigger Icon', { ...common, mode: 'trigger', popup: true, clear: true }],
  [
    21,
    'Status Change',
    {
      label: 'Example status',
      placeholder: 'Set status',
      popup: true,
      highlight: true,
      mode: 'status',
      initial: 'in-progress',
      items: [
        item('backlog', 'Backlog', { description: 'Not scheduled' }),
        item('planned', 'Planned', { description: 'Scheduled' }),
        item('in-progress', 'In progress', { description: 'Active work' }),
        item('paused', 'Paused', { description: 'Temporarily stopped' }),
        item('completed', 'Completed', { description: 'Finished' }),
        item('cancelled', 'Cancelled', { description: 'Closed without completing' }),
      ],
    },
  ],
  [
    22,
    'Priority Change',
    {
      label: 'Example priority',
      placeholder: 'Set priority',
      popup: true,
      highlight: true,
      mode: 'priority',
      initial: 'none',
      items: [
        item('none', 'No priority'),
        item('low', 'Low'),
        item('medium', 'Medium'),
        item('high', 'High'),
        item('urgent', 'Urgent'),
      ],
    },
  ],
  [
    23,
    'Lead Selection',
    {
      label: 'Example lead',
      placeholder: 'No lead',
      popup: true,
      highlight: true,
      portrait: true,
      clear: true,
      items: people([
        'Shuhrat Saipov',
        'Nadia Karimova',
        'Bekzod Rakhimov',
        'Lina Bauer',
        'Omar Haddad',
        'Priya Nand',
        'Kenji Watan',
        'Ava Sinclair',
        'Nia Okafor',
        'Matteo Sosa',
        'Salma Rahman',
        'Jonas Meyer',
      ]),
    },
  ],
  [
    27,
    'Team Selection',
    {
      label: 'Example team',
      placeholder: 'Select team',
      popup: true,
      highlight: true,
      portrait: true,
      clear: true,
      items: [
        item('growth', 'Testo Growth', { initials: 'TG' }),
        item('platform', 'Atlas Platform', { initials: 'AP' }),
        item('studio', 'Nova Studio', { initials: 'NS' }),
        item('support', 'Pulse Support', { initials: 'PS' }),
        item('ops', 'Orbit Ops', { initials: 'OO' }),
      ],
    },
  ],
];
export const reuiComboboxFoundations = recipes.map(([n, title, spec]) => ({ id: 'reui-combobox-' + n, title, spec }));
