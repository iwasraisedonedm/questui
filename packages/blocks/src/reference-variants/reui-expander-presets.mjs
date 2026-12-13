/** @type {Array<[string,string]>} */
const accordion = [
  ['Single Expand', 'single'],
  ['Plus Minus Icons', 'plus'],
  ['Bordered Rounded', 'border'],
  ['In Card', 'card'],
  ['Disabled Items', 'disabled'],
  ['Icons & Badges', 'badges'],
  ['In Frame', 'frame'],
  ['Nested', 'nested'],
  ['User List', 'users'],
  ['Rotating Arrow', 'arrow'],
  ['Setup Steps', 'setup'],
];
/** @type {Array<[string,string]>} */
const collapsible = [
  ['Basic', 'basic'],
  ['Checkbox Settings', 'settings'],
  ['Animated Card', 'animated'],
  ['Bottom Trigger', 'bottom'],
  ['Form Fields', 'fields'],
  ['In Frame', 'inside'],
  ['Nested List', 'list'],
  ['User Profile', 'profile'],
  ['Multi-Level Menu', 'menu'],
  ['File Tree', 'tree'],
];
export const reuiExpanderRecipes = [
  ...accordion.map(([title, mode], i) => ({
    id: 'reui-accordion-' + (i + 1),
    title,
    spec: { mode, family: 'accordion' },
  })),
  ...collapsible.map(([title, mode], i) => ({
    id: 'reui-collapsible-' + (i + 1),
    title,
    spec: { mode, family: 'collapsible' },
  })),
];
