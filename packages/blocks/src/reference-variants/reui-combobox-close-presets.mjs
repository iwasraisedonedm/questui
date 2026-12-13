/** @typedef {{value:string;label:string;description?:string;initials?:string}} Option */
/** @typedef {{label:string;mode:string;items:Option[];initial?:string[];disabled?:boolean;invalid?:boolean;noRemove?:boolean;limit?:number}} Spec */
const frameworks = ['Next.js', 'SvelteKit', 'Nuxt.js', 'Remix', 'Astro'].map((label, i) => ({
  label,
  value: ['next', 'svelte', 'nuxt', 'remix', 'astro'][i],
}));
/** @param {string[]} names */
const people = (names) =>
  names.map((label, i) => ({
    value: 'member-' + (i + 1),
    label,
    description: label.split(' ')[0].toLowerCase() + '@example.test',
    initials: label
      .split(' ')
      .map((x) => x[0])
      .join(''),
  }));
const members = people([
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
]);
const team = people([
  'Alex Morgan',
  'Emma Carter',
  'Ryan Mitchell',
  'Olivia Bennett',
  'Ethan Brooks',
  'Sophia Reed',
  'Lucas Hayes',
  'Ava Sinclair',
  'Mia Parker',
  'Noah Foster',
  'Grace Collins',
  'Jack Turner',
]);
/** @type {Array<[number,string,Spec]>} */
const cases = [
  [12, 'Multi-Select', { label: 'Frameworks', mode: 'chips', items: frameworks, initial: ['next'] }],
  [
    13,
    'Disabled Multi-Select',
    { label: 'Disabled frameworks', mode: 'chips', items: frameworks, initial: ['next', 'svelte'], disabled: true },
  ],
  [
    14,
    'Invalid Multi-Select',
    { label: 'Frameworks', mode: 'chips', items: frameworks, initial: ['next', 'svelte'], invalid: true },
  ],
  [
    15,
    'Non-Removable Chips',
    { label: 'Frameworks', mode: 'chips', items: frameworks, initial: ['next', 'svelte'], noRemove: true },
  ],
  [19, 'User Tags', { label: 'Directory members', mode: 'tags', items: members, initial: ['member-1', 'member-2'] }],
  [
    20,
    'Invisible Tags',
    { label: 'Directory members', mode: 'quiet', items: members, initial: ['member-6', 'member-10', 'member-4'] },
  ],
  [
    24,
    'Member Selection',
    { label: 'Project members', mode: 'member', items: team, initial: team.slice(0, 5).map((x) => x.value), limit: 4 },
  ],
  [
    25,
    'Date Selection',
    {
      label: 'Example start date',
      mode: 'date',
      items: [
        { value: 'none', label: 'No date' },
        { value: 'tomorrow', label: 'Tomorrow' },
        { value: 'week-end', label: 'End of week' },
        { value: 'week', label: 'In one week' },
        { value: 'month-end', label: 'End of month' },
        { value: 'month', label: 'In one month' },
        { value: 'custom', label: 'Custom date' },
      ],
    },
  ],
  [
    26,
    'Label Selection',
    {
      label: 'Project labels',
      mode: 'labels',
      items: [
        { value: 'feature', label: 'Feature', description: 'Product enhancement' },
        { value: 'bug', label: 'Bug', description: 'Issue or defect' },
        { value: 'improvement', label: 'Improvement', description: 'Polish or optimization' },
        { value: 'design', label: 'Design', description: 'Creative and visual' },
      ],
      initial: ['feature'],
      limit: 3,
    },
  ],
  [
    28,
    'Assignee Selection',
    {
      label: 'Example assignee',
      mode: 'assignee',
      items: [{ value: 'none', label: 'No assignee' }, ...team.slice(0, 5)],
      initial: ['none'],
    },
  ],
];
export const reuiComboboxCloseout = cases.map(([n, title, spec]) => ({ id: 'reui-combobox-' + n, title, spec }));
