/** @type {Record<string,Array<[string,string]>>} */
const families = {
  'dropdown-menu': [
    ['Basic', 'basic'],
    ['Opening Positions', 'position'],
    ['Icons', 'icons'],
    ['Keyboard Shortcuts', 'shortcuts'],
    ['Nested Submenus', 'nested'],
    ['Checkboxes', 'checks'],
    ['Radio Groups', 'radios'],
    ['All Item Types', 'types'],
    ['User Profile', 'account'],
    ['Workspace Switcher', 'workspace'],
    ['Notification Feed', 'feed'],
    ['Record Actions', 'records'],
    ['Share & Export', 'share'],
    ['Theme & Status', 'theme'],
    ['User & Create', 'userCreate'],
    ['Quick Actions', 'quick'],
    ['Notification Items', 'alerts'],
    ['AI Model Selector', 'models'],
  ],
  'context-menu': [
    ['Basic', 'basic'],
    ['Icons', 'icons'],
    ['Shortcuts', 'shortcuts'],
    ['Nested Submenus', 'nested'],
    ['Labels & Separators', 'labels'],
    ['Checkbox Items', 'checks'],
    ['Radio Items', 'radios'],
    ['Destructive Actions', 'destructive'],
    ['Alignment Sides', 'position'],
    ['Inside Dialog', 'dialog'],
  ],
};
export const reuiMenuRecipes = Object.entries(families).flatMap(([family, entries]) =>
  entries.map(([title, mode], i) => ({ id: 'reui-' + family + '-' + (i + 1), title, spec: { mode, family } })),
);
