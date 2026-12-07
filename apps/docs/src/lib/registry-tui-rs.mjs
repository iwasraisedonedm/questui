import { tuiRsRecipes } from '../../../../packages/blocks/src/tui-rs/catalog.mjs';
import { emitThemedRecipe } from './registry-typeui.mjs';

export { tuiRsRecipes };

/** @param {string} root @param {typeof tuiRsRecipes[number]} recipe @param {Map<string,string>} names */
export function emitTuiRsRecipe(root, recipe, names) {
  return emitThemedRecipe(root, recipe, names, {
    source: 'packages/blocks/src/tui-rs/',
    target: 'src/components/tui/tui-rs/',
    docs: '/tui-rs/',
    family: 'TuiRs collection',
    description: recipe.description,
    category: recipe.section,
  });
}
