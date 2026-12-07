import { termcnRecipes } from '../../../../packages/blocks/src/termcn/catalog.mjs';
import { emitThemedRecipe } from './registry-typeui.mjs';

export { termcnRecipes };

/** @param {string} root @param {typeof termcnRecipes[number]} recipe @param {Map<string,string>} names */
export function emitTermCNRecipe(root, recipe, names) {
  return emitThemedRecipe(root, recipe, names, {
    source: 'packages/blocks/src/termcn/',
    target: 'src/components/tui/termcn/',
    docs: '/termcn/',
    family: 'TermCN collection',
    description: recipe.description,
    category: recipe.section,
  });
}
