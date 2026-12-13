/** @type {Array<[string,string]>} */
const notices = [
  ['Basic', 'basic'],
  ['With Description', 'description'],
  ['Positions', 'positions'],
  ['Variant Icons', 'variants'],
  ['Durations', 'duration'],
  ['Action Button', 'undo'],
  ['Promise', 'promise'],
  ['Action & Cancel', 'confirm'],
  ['Rich Content', 'rich'],
  ['Upload Progress', 'progress'],
  ['Status Alert', 'status'],
  ['Accent Border', 'accent'],
  ['Invert Success', 'success'],
  ['Invert Error', 'error'],
  ['Invert Info', 'info'],
  ['Invert Warning', 'warning'],
  ['Invert Avatar Group', 'avatars'],
  ['Close Top Right', 'corner'],
  ['Custom Icon', 'icons'],
  ['Integration', 'integration'],
  ['Updatable', 'updatable'],
];
export const reuiSonnerRecipes = notices.map(([title, mode], i) => ({
  id: 'reui-sonner-' + (i + 1),
  title,
  spec: { mode },
}));
