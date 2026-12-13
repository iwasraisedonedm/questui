/** @type {Record<string,Array<[string,string]>>} */
const families = {
  item: [
    ['Variants', 'variants'],
    ['Icon & Actions', 'icons'],
    ['User Follow', 'follow'],
    ['Navigation Links', 'navigation'],
    ['Status Badges', 'status'],
    ['File Rows', 'files'],
    ['Keyboard Shortcuts', 'keys'],
    ['Small Count Badges', 'counts'],
    ['Team Roles', 'roles'],
    ['Header & Footer', 'framed'],
    ['Integrations', 'integrations'],
    ['Activity Feed', 'activity'],
  ],
  marker: [
    ['Basic Variants', 'variants'],
    ['Tool Call Log', 'tools'],
    ['Run Status', 'runs'],
    ['Phase Separators', 'phases'],
    ['Changed Files', 'changed'],
    ['Links & Action', 'links'],
  ],
};
export const reuiItemRecipes = Object.entries(families).flatMap(([family, entries]) =>
  entries.map(([title, mode], i) => ({ id: 'reui-' + family + '-' + (i + 1), title, spec: { mode, family } })),
);
