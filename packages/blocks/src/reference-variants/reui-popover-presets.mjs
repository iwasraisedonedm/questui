/** @type {Record<string,Array<[string,string]>>} */
const families = {
  popover: [
    ['Basic', 'basic'],
    ['Opening Sides', 'sides'],
    ['Inline Form', 'form'],
    ['Alignment', 'align'],
    ['In Dialog', 'dialog'],
    ['Profile Card', 'profile'],
    ['Feature Pitch', 'pitch'],
    ['Media Preview', 'media'],
    ['Relative Time', 'time'],
    ['Controls', 'controls'],
    ['Step Tour', 'tour'],
  ],
  'hover-card': [
    ['Basic', 'basic'],
    ['Positions', 'sides'],
    ['Profile', 'profile'],
    ['Icon', 'icon'],
    ['Image & Text', 'media'],
    ['In Dialog', 'dialog'],
    ['Live Timestamp', 'time'],
    ['Release Notes', 'release'],
  ],
};
export const reuiPopoverRecipes = Object.entries(families).flatMap(([family, entries]) =>
  entries.map(([title, mode], i) => ({ id: 'reui-' + family + '-' + (i + 1), title, spec: { mode, family } })),
);
