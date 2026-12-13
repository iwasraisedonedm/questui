/** @type {Record<string,Array<[string,string]>>} */
const families = {
  tree: [
    ['Basic', 'basic'],
    ['Indent Lines', 'indent'],
    ['Folder File Icons', 'icons'],
    ['Plus Minus Toggles', 'toggle'],
    ['File Explorer', 'explorer'],
    ['Org Chart', 'org'],
    ['Permissions', 'permissions'],
  ],
  sortable: [
    ['File List', 'files'],
    ['Grid Layout', 'grid'],
    ['Nested Layout', 'nested'],
    ['Playlist', 'playlist'],
    ['Settings Priority', 'priority'],
    ['Sidebar Navigation', 'sidebar'],
    ['Image Gallery', 'gallery'],
    ['Persisted Order', 'persist'],
  ],
  kanban: [
    ['Placeholder Overlay', 'placeholder'],
    ['Dynamic Overlay', 'dynamic'],
    ['Frame Columns', 'frames'],
    ['Stacked Frame', 'stacked'],
    ['Feature Roadmap', 'roadmap'],
    ['Persisted Moves', 'persist'],
  ],
};
export const reuiArrangeRecipes = Object.entries(families).flatMap(([family, entries]) =>
  entries.map(([title, mode], i) => ({ id: 'reui-' + family + '-' + (i + 1), title, spec: { mode, family } })),
);
