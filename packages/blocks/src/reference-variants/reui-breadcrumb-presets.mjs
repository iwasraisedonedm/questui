/** @typedef {{label:string;glyph?:string;detail?:string;count?:number;iconOnly?:boolean}} Crumb */
/** @typedef {{label:string;mode?:string;separator?:string;items:Crumb[];overflow?:string[]}} Spec */
/** @param {string[]} items */
const trail = (items) => items.map((label) => ({ label }));
const base = trail(['Home', 'Components', 'Breadcrumb']);
/** @type {Array<[string,Spec]>} */
const presets = [
  ['Basic', { label: 'Component breadcrumb', items: base }],
  [
    'Dropdown Menu',
    {
      label: 'Component breadcrumb with shortcuts',
      mode: 'dropdown',
      items: base,
      overflow: ['Documentation', 'Themes', 'GitHub'],
    },
  ],
  ['Router Link', { label: 'Workspace route breadcrumb', mode: 'routes', items: base }],
  ['Slash Separator', { label: 'Slash-separated breadcrumb', separator: '/', items: base }],
  [
    'Item Icons',
    {
      label: 'Settings breadcrumb',
      mode: 'decorated',
      items: [
        { label: 'Home', glyph: '⌂' },
        { label: 'Components', glyph: '[ ]' },
        { label: 'Settings', glyph: '*' },
      ],
    },
  ],
  [
    'Static Ellipsis',
    { label: 'Project breadcrumb with omitted levels', mode: 'ellipsis', items: trail(['Home', 'Projects', 'ReUI']) },
  ],
  [
    'Avatars',
    {
      label: 'Workspace avatar breadcrumb',
      mode: 'decorated',
      items: [{ label: 'Vercel', glyph: 'VC' }, { label: 'Quest workspace', glyph: 'QW' }, { label: 'Projects' }],
    },
  ],
  [
    'Double Chevron',
    { label: 'Documentation breadcrumb', separator: '»', items: trail(['Home', 'Resources', 'Documentation']) },
  ],
  ['In Card', { label: 'Checkout card breadcrumb', mode: 'card', items: trail(['Home', 'Products', 'Checkout']) }],
  [
    'Pill In Frame',
    { label: 'Checkout framed breadcrumb', mode: 'frame', items: trail(['Home', 'Products', 'Checkout']) },
  ],
  [
    'Count Badge',
    {
      label: 'Inbox label breadcrumb',
      mode: 'decorated',
      items: [{ label: 'Inbox', count: 3 }, { label: 'Labels' }, { label: 'Important' }],
    },
  ],
  [
    'Home Icon Button',
    {
      label: 'Help center breadcrumb',
      mode: 'decorated',
      items: [{ label: 'Home', glyph: '⌂', iconOnly: true }, { label: 'Help Center' }, { label: 'Getting Started' }],
    },
  ],
  ['Bar Separator', { label: 'Bar-separated breadcrumb', separator: '│', items: base }],
  [
    'Button Style',
    { label: 'Workspace settings path', mode: 'buttons', items: trail(['Home', 'Workspace', 'Settings']) },
  ],
  [
    'Project & Document',
    {
      label: 'Document workspace breadcrumb',
      mode: 'document',
      separator: '/',
      items: [
        { label: 'Workspace', glyph: 'WS', iconOnly: true },
        { label: 'Project', glyph: 'PR', detail: 'project@example.test' },
        { label: 'Document', glyph: '[]', detail: 'agents.md' },
      ],
    },
  ],
];
export const reuiBreadcrumbRecipes = presets.map(([title, spec], i) => ({
  id: 'reui-breadcrumb-' + (i + 1),
  title,
  spec,
}));
