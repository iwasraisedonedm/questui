/** @type {Array<[string,string]>} */
const files = [
  ['Common Formats', 'common'],
  ['Variants', 'variants'],
  ['Sizes', 'sizes'],
  ['Family Glyphs', 'families'],
  ['All Formats', 'all'],
  ['File Browser', 'browser'],
  ['Attachment List', 'attachments'],
  ['Upload Queue', 'queue'],
  ['Resolve From Name', 'resolve'],
  ['Custom Labels', 'labels'],
  ['Custom Colors', 'colors'],
  ['Format Picker', 'picker'],
  ['Locked & Starred', 'locked'],
  ['Restyled Labels', 'restyled'],
  ['Dotfiles & Build Names', 'dotfiles'],
];
export const reuiFileTypeRecipes = files.map(([title, mode], i) => ({
  id: 'reui-file-type-' + (i + 1),
  title,
  spec: { mode },
}));
