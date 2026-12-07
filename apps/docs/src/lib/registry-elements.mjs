import { elementsRecipes } from '../../../../packages/blocks/src/elements/catalog.mjs';
import { emitThemedRecipe } from './registry-typeui.mjs';

export { elementsRecipes };

/** @param {string} root @param {typeof elementsRecipes[number]} recipe @param {Map<string,string>} names */
export function emitElementsRecipe(root, recipe, names) {
  return emitThemedRecipe(root, recipe, names, {
    source: 'packages/blocks/src/elements/',
    target: 'src/components/tui/elements/',
    docs: '/elements/',
    family: 'Elements collection',
    description: recipe.description,
    category: recipe.section,
  });
}
