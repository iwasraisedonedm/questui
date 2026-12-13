/** @type {Array<[string,string]>} */
const recipes = [
  ['Guided Setup', 'guided'],
  ['Multi-Select', 'multi'],
  ['Write-In Answer', 'write'],
  ['Segmented Progress', 'segments'],
  ['Optional Skip', 'skip'],
  ['Cross-Question Rule', 'cross'],
  ['Conditional Branch', 'branch'],
];
export const reuiQuestionnaireRecipes = recipes.map(([title, mode], i) => ({
  id: 'reui-questionnaire-' + (i + 1),
  title,
  spec: { mode },
}));
