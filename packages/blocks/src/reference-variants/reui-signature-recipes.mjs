/** @type {Array<[string,string]>} */
const signatures = [
  ['Pinned Actions', 'pinned'],
  ['Undo & Redo', 'history'],
  ['Form Validation', 'validation'],
  ['Signing Workspace', 'workspace'],
  ['Export Formats', 'export'],
  ['Draw or Type', 'type'],
  ['Agreement Card', 'agreement'],
  ['In Dialog', 'dialog'],
  ['Stylus Mode', 'stylus'],
  ['Clause Initials', 'clauses'],
  ['Proof of Delivery', 'delivery'],
  ['File Upload', 'upload'],
];
export const reuiSignatureRecipes = signatures.map(([title, mode], i) => ({
  id: 'reui-signature-pad-' + (i + 1),
  title,
  spec: { mode },
}));
