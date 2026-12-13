/** @typedef {{label:string;mode:string;columns:[string,string][]}} Spec */
/** @type {Array<[number,string,Spec]>} */
const recipes = [
  [
    8,
    'Expandable Rows',
    {
      label: 'People and profile details',
      mode: 'details',
      columns: [
        ['name', 'Name'],
        ['email', 'Email'],
        ['city', 'Location'],
        ['status', 'Status'],
      ],
    },
  ],
  [
    9,
    'Sub Table',
    {
      label: 'Orders and line items',
      mode: 'subtable',
      columns: [
        ['name', 'Customer'],
        ['items', 'Items'],
        ['balance', 'Order total'],
        ['status', 'Status'],
      ],
    },
  ],
  [
    12,
    'Movable Columns',
    {
      label: 'Staff directory',
      mode: 'columns',
      columns: [
        ['name', 'Staff'],
        ['company', 'Company'],
        ['role', 'Occupation'],
        ['status', 'Status'],
      ],
    },
  ],
  [
    13,
    'Draggable Columns',
    {
      label: 'Reorder contacts by column',
      mode: 'drag-columns',
      columns: [
        ['name', 'Name'],
        ['email', 'Email'],
        ['status', 'Status'],
      ],
    },
  ],
  [
    14,
    'Draggable Rows',
    {
      label: 'Contact priority order',
      mode: 'drag-rows',
      columns: [
        ['name', 'Name'],
        ['email', 'Email'],
        ['city', 'Location'],
      ],
    },
  ],
  [
    29,
    'Row Pinning',
    {
      label: 'Team members',
      mode: 'pin',
      columns: [
        ['name', 'User'],
        ['role', 'Role'],
        ['status', 'Status'],
        ['balance', 'Balance'],
      ],
    },
  ],
  [
    30,
    'Tree Rows',
    {
      label: 'Organization directory',
      mode: 'tree',
      columns: [
        ['name', 'Name'],
        ['role', 'Role'],
        ['city', 'Location'],
        ['status', 'Status'],
      ],
    },
  ],
];
export const reuiGridStructure = recipes.map(([n, title, spec]) => ({ id: 'reui-data-grid-' + n, title, spec }));
