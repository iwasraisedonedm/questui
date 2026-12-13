export const hamurMenuPresets = /** @type {const} */ ([
  {
    id: 'hamur-dropdown-menu-1',
    title: 'Account dropdown menu',
    hamurMenu: 'account',
    description: 'A keyboard-operated action menu with groups and a submenu.',
  },
  {
    id: 'hamur-dropdown-menu-2',
    title: 'Checkbox dropdown menu',
    hamurMenu: 'checks',
    description: 'Independent menu options with checked and disabled states.',
  },
  {
    id: 'hamur-dropdown-menu-3',
    title: 'Radio dropdown menu',
    hamurMenu: 'radios',
    description: 'A mutually exclusive set of choices in a keyboard-operated menu.',
  },
  {
    id: 'hamur-context-menu-1',
    title: 'Context action menu',
    hamurMenu: 'context',
    description: 'Open contextual actions by right-click, keyboard, or a visible button.',
  },
  {
    id: 'hamur-menubar-1',
    title: 'Application menubar',
    hamurMenu: 'bar',
    description: 'A keyboard-operated menu bar with four action groups.',
  },
]);

const action = (label) => ({ kind: 'action', label, name: 'menu', value: label });
const check = (label, checked = false, disabled = false) => ({
  kind: 'checkbox',
  label,
  name: 'view',
  value: label,
  checked,
  disabled,
});
const radio = (label, checked = false) => ({ kind: 'radio', label, name: 'position', value: label, checked });
const rule = { kind: 'separator' };
const positions = [radio('Left'), radio('Center', true), radio('Right')];
const checks = [check('Show line numbers', true), check('Wrap long lines'), check('Show hidden fields', false, true)];
const submenu = (label, items) => ({ kind: 'submenu', label, items });
export const hamurMenuDefaults = {
  account: {
    label: 'Account',
    field: 'actions',
    items: [
      action('Profile'),
      action('Preferences'),
      rule,
      submenu('Workspace', [action('Blocks'), action('Reference patterns')]),
    ],
  },
  checks: { label: 'View options', field: 'actions', items: checks },
  radios: { label: 'Panel position', field: 'actions', items: positions },
  context: {
    label: 'Context actions',
    field: 'actions',
    items: [
      action('Inspect'),
      submenu('Browse', [action('Blocks'), action('References')]),
      rule,
      check('Show details', true),
      ...positions,
    ],
  },
  bar: {
    label: 'Editor menubar',
    field: 'actionGroups',
    items: [
      { label: 'File', items: [action('Open library'), action('Stage draft')] },
      { label: 'Edit', items: [action('Select all'), action('Clear selection')] },
      { label: 'View', items: [submenu('Panel position', positions), ...checks] },
      { label: 'Profiles', items: [action('Preview profile')] },
    ],
  },
};
