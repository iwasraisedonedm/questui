/** @type {Array<[number,string,{mode:string;label:string}]>} */
const rows = [
  [22, 'CRUD Admin', { mode: 'admin', label: 'Admin directory' }],
  [23, 'CRUD in Frame', { mode: 'frame', label: 'Framed user directory' }],
  [27, 'Local Infinite Scroll', { mode: 'local', label: 'Local employee stream' }],
  [28, 'Remote Infinite Scroll', { mode: 'remote', label: 'Sample remote employee stream' }],
  [32, 'Column Virtualization', { mode: 'matrix', label: 'Performance matrix' }],
  [33, 'Localized Labels', { mode: 'locale', label: 'Orders' }],
  [34, 'Server-Side Pagination', { mode: 'server', label: 'Sample server pages' }],
];
export const reuiGridData = rows.map(([n, title, spec]) => ({ id: 'reui-data-grid-' + n, title, spec }));
