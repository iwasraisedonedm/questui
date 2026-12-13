/** @type {Array<[string,string]>} */
const skeletons = [
  ['Avatar Info', 'avatar'],
  ['Card', 'card'],
  ['Text Paragraphs', 'paragraphs'],
  ['Form', 'form'],
  ['Data Table', 'table'],
  ['Stats Row', 'stats'],
  ['List With Actions', 'actions'],
  ['Card Grid', 'grid'],
  ['Profile Page', 'profile'],
  ['Chat Messages', 'chat'],
];
/** @type {Array<[string,string]>} */
const stacks = [
  ['Isometric', 'iso'],
  ['Sizes', 'sizes'],
  ['Colors', 'colors'],
  ['Badge Overlay', 'badge'],
  ['Empty State', 'empty'],
  ['Item Media', 'item'],
];
export const reuiVisualRecipes = [
  ...skeletons.map(([title, mode], i) => ({
    id: 'reui-skeleton-' + (i + 1),
    title,
    spec: { mode, family: 'skeleton' },
  })),
  ...stacks.map(([title, mode], i) => ({
    id: 'reui-icon-stack-' + (i + 1),
    title,
    spec: { mode, family: 'icon-stack' },
  })),
];
