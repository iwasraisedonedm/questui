/** @typedef {{label:string;mode:string;numbered?:boolean;labels?:boolean;last?:boolean;go?:boolean;select?:boolean;size?:boolean;info?:string}} Spec */
/** @type {Array<[string,Spec]>} */
const cases = [
  ['Basic', { label: 'Default pagination', mode: 'basic', labels: true }],
  ['No Labels', { label: 'Icon-only pagination', mode: 'icons' }],
  ['Hover Border', { label: 'Hover-border paging', mode: 'hover', labels: true }],
  ['Circle Buttons', { label: 'Square counter paging', mode: 'counters', labels: true }],
  ['Compact Go-To', { label: 'Compact go-to-page controls', mode: 'compact', go: true }],
  ['In Card', { label: 'Framed pagination', mode: 'card' }],
  ['Arrow Links', { label: 'Previous and next navigation', mode: 'arrows', numbered: false, labels: true }],
  ['Centered Page Info', { label: 'Centered page information', mode: 'center', numbered: false, info: 'center' }],
  ['Left Page Info', { label: 'Left page information', mode: 'left', numbered: false, info: 'left', labels: true }],
  ['Trailing Ellipsis', { label: 'Pagination with trailing ellipsis', mode: 'ellipsis', labels: true, last: false }],
  ['Outline Strip', { label: 'Connected pagination controls', mode: 'strip' }],
  ['Rows Per Page', { label: 'Rows per page controls', mode: 'sizes', numbered: false, size: true, info: 'center' }],
  ['Page Select', { label: 'Choose a page', mode: 'select', numbered: false, select: true }],
  ['Full Width Go-To', { label: 'Wide go-to-page controls', mode: 'wide', go: true }],
  ['Info & Per-Page', { label: 'Record range and page size', mode: 'range', size: true, info: 'left', labels: true }],
];
export const reuiPaginationRecipes = cases.map(([title, spec], i) => ({
  id: 'reui-pagination-' + (i + 1),
  title,
  spec,
}));
