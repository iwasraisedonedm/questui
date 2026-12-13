const nav = [
  ['1', 'Basic navigation menu', 'basic', 'Navigate through native grouped link disclosures.'],
  ['2', 'Grid navigation menu', 'grid', 'Organize descriptive destinations in a responsive two-column disclosure.'],
  ['3', 'Navigation with icons', 'icons', 'Pair descriptive link names with decorative status marks.'],
  [
    '4',
    'Navigation with a follow-up link',
    'followup',
    'Expose a distinct learn-more link next to a group of destinations.',
  ],
];
const sidebar = [
  ['1', 'Workspace switcher sidebar', 'switcher', 'Switch local workspace navigation with a named native select.'],
  ['2', 'Sidebar icon rail', 'rail', 'A compact rail with named links and a distinct current location.'],
  ['3', 'Documentation sidebar', 'docs', 'Use native nested disclosures to browse documentation.'],
  ['4', 'Inspector sidebar', 'inspector', 'Expose caller-supplied project metadata in a named aside.'],
  [
    '5',
    'Filter and loading sidebar',
    'filter',
    'Filter local links from an ordinary search field or show caller-owned loading state.',
  ],
];
const menubar = [
  ['1', 'Basic application menubar', 'menu-basic', 'File and Edit groups with keyboard-operated commands.'],
  ['2', 'Application menubar with submenus', 'menu-submenus', 'Nested command groups with keyboard focus restoration.'],
  ['3', 'Menubar checkbox and radio choices', 'menu-choices', 'Independent checkbox and exclusive radio values.'],
  ['4', 'Application menubar with icons', 'menu-icons', 'Named native commands with decorative visual markers.'],
  [
    '5',
    'Formatting and media menubar',
    'menu-media',
    'Formatting and media command groups with toggles and nested choices.',
  ],
];
export const reuiNavigationPresets = [
  ...nav.map((row) => ['navigation-menu', ...row]),
  ...sidebar.map((row) => ['sidebar', ...row]),
  ...menubar.map((row) => ['menubar', ...row]),
].map(([family, i, title, kind, description]) => ({
  id: 'reui-' + family + '-' + i,
  title,
  kind,
  family,
  description,
}));

const action = (label, marker) => ({
  kind: 'action',
  label,
  name: 'action',
  value: label,
  ...(marker ? { marker } : {}),
});
const submenu = (label, items) => ({ kind: 'submenu', label, items });
const check = (label, checked = false) => ({ kind: 'checkbox', label, name: 'display', value: label, checked });
const radio = (label, checked = false) => ({ kind: 'radio', label, name: 'theme', value: label, checked });
const rule = { kind: 'separator' };
export const reuiMenuDefaults = {
  'menu-basic': [
    { label: 'File', items: [action('New draft'), action('Open recent'), rule, action('Save draft')] },
    { label: 'Edit', items: [action('Undo'), action('Redo'), rule, action('Cut'), action('Copy'), action('Paste')] },
  ],
  'menu-submenus': [
    { label: 'File', items: [action('New draft'), submenu('Recent', [action('Release notes'), action('Checklist')])] },
    {
      label: 'Edit',
      items: [action('Undo'), submenu('Find', [action('Find text'), action('Find next'), action('Find previous')])],
    },
  ],
  'menu-choices': [
    { label: 'View', items: [check('Show sidebar', true), check('Show status bar'), check('Wrap lines', true)] },
    { label: 'Theme', items: [radio('Light'), radio('Dark'), radio('System', true)] },
  ],
  'menu-icons': [
    {
      label: 'File',
      items: [action('Open document', '↗'), action('Save draft', '↓'), rule, action('Discard draft', '×')],
    },
    { label: 'Tools', items: [action('Inspect', '>'), action('Search', '?')] },
  ],
  'menu-media': [
    { label: 'Format', items: [check('Bold', true), check('Italic'), check('Underline')] },
    { label: 'Insert', items: [submenu('Media', [action('Image'), action('Video')]), rule, action('Link')] },
    { label: 'Help', items: [action('Formatting guide')] },
  ],
};
