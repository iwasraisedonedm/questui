/** @type {Array<[string,string]>} */
const modes = [
  ['Attribute Picker', 'attribute'],
  ['Multi-Select Cap', 'cap'],
  ['Deep Search', 'search'],
  ['Footer Flyout', 'footer'],
  ['Avatar Rows', 'avatars'],
  ['Path Formatting', 'paths'],
  ['Embedded Panel', 'embedded'],
  ['Flat Data', 'flat'],
  ['Controlled State', 'controlled'],
  ['Translated Labels', 'localized'],
  ['Two-Line Rows', 'twoLine'],
  ['Native Form Field', 'form'],
  ['Columns Mode', 'columns'],
  ['Tree Mode', 'tree'],
  ['Async Loading', 'async'],
  ['Virtualized List', 'virtual'],
  ['Removable Chips', 'chips'],
  ['Tree Multi-Select', 'treeMulti'],
  ['Color Dots', 'colors'],
  ['Inherited Colors', 'inherit'],
  ['Global Search', 'global'],
];
export const reuiCascaderRecipes = modes.map(([title, mode], i) => ({
  id: 'reui-cascader-' + (i + 1),
  title,
  spec: { mode },
}));
