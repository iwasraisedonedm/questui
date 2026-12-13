/** @typedef {{value:string;label:string;glyph?:string;detail?:string;disabled?:boolean}} Option */
/** @typedef {{label:string;placeholder?:string;mode?:string;items?:Option[];groups?:Array<{label:string;items:Option[]}>;selected?:string;compact?:boolean;disabled?:boolean;invalid?:boolean;showLabel?:boolean;clear?:boolean}} SelectSpec */
/** @param {string} value @param {string} label @param {Partial<Option>} [meta] @returns {Option} */
const option = (value, label, meta) => ({ value, label, ...meta });
const fruit = [
  option('apple', 'Apple'),
  option('banana', 'Banana'),
  option('blueberry', 'Blueberry'),
  option('grapes', 'Grapes'),
  option('pineapple', 'Pineapple'),
];
const selectedFruit = [...fruit.slice(0, 3), option('grapes', 'Grapes', { disabled: true }), fruit[4]];
const fruitsAndVegetables = [
  { label: 'Fruits', items: fruit.slice(0, 3) },
  {
    label: 'Vegetables',
    items: [option('carrot', 'Carrot'), option('broccoli', 'Broccoli'), option('spinach', 'Spinach')],
  },
];
const numbered = [option('1', 'Option 1'), option('2', 'Option 2')];
const fruits = 'Choose a fruit';
/** @type {Array<[number,string,SelectSpec]>} */
const choices = [
  [1, 'Basic', { label: 'Fruit', placeholder: fruits, items: fruit }],
  [
    2,
    'Icons',
    {
      label: 'Workspace view',
      placeholder: 'Choose a view',
      mode: 'rich',
      items: [
        option('dashboard', 'Dashboard', { glyph: '[=]' }),
        option('activity', 'Activity', { glyph: '~' }),
        option('security', 'Security', { glyph: '#' }),
        option('settings', 'Settings', { glyph: '*' }),
      ],
    },
  ],
  [3, 'Grouped Labels', { label: 'Produce', placeholder: 'Choose produce', groups: fruitsAndVegetables }],
  [
    4,
    'Large List',
    {
      label: 'Inventory item',
      placeholder: 'Choose an item',
      items: Array.from({ length: 100 }, (_, n) => option('item-' + n, 'Item ' + n)),
    },
  ],
  [5, 'Small Trigger', { label: 'Fruit', placeholder: fruits, items: fruit.slice(0, 3), compact: true }],
  [
    6,
    'Plan Picker',
    {
      label: 'Subscription plan',
      mode: 'plan',
      selected: 'starter',
      items: [
        option('starter', 'Starter', { detail: 'For an individual workspace.' }),
        option('professional', 'Professional', { detail: 'For a growing team.' }),
        option('enterprise', 'Enterprise', { detail: 'For an organization with several teams.' }),
      ],
    },
  ],
  [7, 'Disabled Item', { label: 'Available fruit', placeholder: fruits, items: selectedFruit }],
  [8, 'Field With Label', { label: 'Favorite fruit', placeholder: fruits, items: fruit, showLabel: true }],
  [9, 'Invalid', { label: 'Required fruit', placeholder: fruits, items: fruit, invalid: true }],
  [10, 'Disabled', { label: 'Unavailable fruit picker', placeholder: fruits, items: selectedFruit, disabled: true }],
  [
    13,
    'Inline With Input',
    {
      label: 'Account status',
      placeholder: 'Filter',
      mode: 'filter',
      items: [option('all', 'All'), option('active', 'Active'), option('inactive', 'Inactive')],
    },
  ],
  [14, 'With Button', { label: 'Fruit', placeholder: fruits, mode: 'submit', items: fruit.slice(0, 3) }],
  [
    22,
    'Custom Chevrons',
    {
      label: 'Fruit',
      placeholder: 'Choose an option',
      mode: 'chevrons',
      items: [...fruit, option('strawberry', 'Strawberry')],
      clear: true,
    },
  ],
  [
    24,
    'Grouped Separators',
    {
      label: 'Framework',
      placeholder: 'Choose a framework',
      mode: 'separators',
      groups: [
        { label: 'Frontend', items: [option('react', 'React'), option('vue', 'Vue'), option('angular', 'Angular')] },
        { label: 'Backend', items: [option('nodejs', 'Node.js'), option('python', 'Python'), option('go', 'Go')] },
      ],
    },
  ],
  [
    33,
    'Size Scale',
    {
      label: 'Item size',
      placeholder: 'Choose a size',
      compact: true,
      mode: 'scale',
      items: [option('sm', 'Small'), option('md', 'Medium'), option('lg', 'Large'), option('xl', 'Extra large')],
    },
  ],
];
/** @type {Array<[number,string,SelectSpec]>} */
const native = [
  [1, 'Basic', { label: 'Native fruit picker', placeholder: fruits, items: selectedFruit }],
  [2, 'Grouped Options', { label: 'Native produce picker', placeholder: 'Choose a food', groups: fruitsAndVegetables }],
  [3, 'Small', { label: 'Small native picker', placeholder: 'Choose an option', items: numbered, compact: true }],
  [
    4,
    'Field With Label',
    {
      label: 'Country',
      placeholder: 'Choose a country',
      showLabel: true,
      items: [option('us', 'United States'), option('uk', 'United Kingdom'), option('ca', 'Canada')],
    },
  ],
  [
    5,
    'Disabled',
    { label: 'Disabled native picker', placeholder: 'Not available', disabled: true, items: numbered.slice(0, 1) },
  ],
  [
    6,
    'Invalid',
    { label: 'Required option', placeholder: 'Choose an option', invalid: true, items: numbered.slice(0, 1) },
  ],
];
export const reuiSelectFoundations = [
  ...choices.map(([n, title, spec]) => ({ id: 'reui-select-' + n, title, spec })),
  ...native.map(([n, title, spec]) => ({ id: 'reui-native-select-' + n, title, spec })),
];
