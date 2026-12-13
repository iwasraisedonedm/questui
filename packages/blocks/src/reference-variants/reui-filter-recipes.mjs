/** @type {Array<[number,string,string]>} */
const recipes = [
  [2, 'Nested Attributes', 'nested'],
  [3, 'Status Badges', 'badges'],
  [4, 'Avatars & Paging', 'people'],
  [6, 'Slider Editor', 'slider'],
  [8, 'Choice Controls', 'choices'],
  [9, 'Typed Inputs', 'typed'],
  [11, 'Inline Builder', 'builder'],
  [12, 'Controlled & Translated', 'locale'],
];
export const reuiFilterRecipes = recipes.map(([n, title, mode]) => ({
  id: 'reui-filters-' + n,
  title,
  spec: { mode },
}));
