import { srclRecipes } from '../../../../packages/blocks/src/srcl/catalog.mjs';
import { emitThemedRecipe } from './registry-typeui.mjs';

export { srclRecipes };

/** @param {string} root @param {typeof srclRecipes[number]} recipe @param {Map<string,string>} names */
export function emitSrclRecipe(root, recipe, names) {
  return emitThemedRecipe(root, recipe, names, {
    source: 'packages/blocks/src/srcl/',
    target: 'src/components/tui/srcl/',
    docs: '/srcl/',
    family: 'SRCL collection',
    description: recipe.description,
    category: recipe.section,
  });
}
