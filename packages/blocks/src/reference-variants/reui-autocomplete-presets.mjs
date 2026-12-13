/** @typedef {{label:string;mode?:string;items?:string[];groups?:Array<{label:string;options:Array<{value:string;description:string}>}>;initial?:string;highlight?:boolean;clear?:boolean;trigger?:boolean;size?:'sm'|'lg'}} Spec */
const items = [
  'Feature',
  'Fix',
  'Bug',
  'Docs',
  'Internal',
  'Mobile',
  'component: Accordion',
  'component: Alert Dialog',
  'component: Autocomplete',
  'component: Avatar',
  'component: Checkbox',
  'component: Checkbox Group',
  'component: Collapsible',
  'component: Combobox',
  'component: Context Menu',
];
const ordinary = { label: 'Search items', items };
/** @type {Array<[number,string,Spec]>} */
const list = [
  [1, 'Basic', ordinary],
  [2, 'Disabled', { ...ordinary, mode: 'disabled' }],
  [3, 'Auto Highlight', { ...ordinary, highlight: true }],
  [4, 'Labeled', { ...ordinary, label: 'Feature label', highlight: true }],
  [5, 'Clear Button', { ...ordinary, clear: true }],
  [6, 'Trigger Button', { ...ordinary, trigger: true }],
  [7, 'Clear & Trigger', { ...ordinary, clear: true, trigger: true }],
  [
    8,
    'Groups & Labels',
    {
      label: 'People directory',
      mode: 'people',
      groups: [
        {
          label: 'Development Team',
          options: [
            { value: 'John Doe', description: 'Senior frontend developer · Development' },
            { value: 'Jane Smith', description: 'Full stack developer · Development' },
            { value: 'Mike Wilson', description: 'Backend developer · Development' },
          ],
        },
        {
          label: 'Design Team',
          options: [
            { value: 'Ava Lee', description: 'Product designer · Design' },
            { value: 'Rory Patel', description: 'UX researcher · Design' },
          ],
        },
        {
          label: 'Marketing Team',
          options: [
            { value: 'Emily Clark', description: 'Content strategist · Marketing' },
            { value: 'Sam Morgan', description: 'Marketing analyst · Marketing' },
          ],
        },
      ],
    },
  ],
  [9, 'Search Results', { label: 'Developer directory', mode: 'async' }],
  [10, 'Small', { ...ordinary, size: 'sm', trigger: true, clear: true }],
  [11, 'Large', { ...ordinary, size: 'lg', trigger: true, clear: true }],
  [12, 'Form Integration', { label: 'Feature', mode: 'form', items }],
];
export const reuiAutocompleteRecipes = list.map(([n, title, spec]) => ({ id: 'reui-autocomplete-' + n, title, spec }));
