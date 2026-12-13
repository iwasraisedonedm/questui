/** @type {Array<[string,string]>} */
const commands = [
  ['Basic', 'basic'],
  ['Shortcuts', 'shortcuts'],
  ['Groups', 'groups'],
  ['Many Groups', 'many'],
  ['File Search', 'files'],
  ['User Search', 'users'],
  ['Action Palette', 'actions'],
  ['Recent & Favorites', 'recent'],
];
export const reuiCommandRecipes = commands.map(([title, mode], i) => ({
  id: 'reui-command-' + (i + 1),
  title,
  spec: { mode },
}));
