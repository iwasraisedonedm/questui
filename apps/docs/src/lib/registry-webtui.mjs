import { webtuiRecipes } from '../../../../packages/blocks/src/webtui/catalog.mjs';
import { emitThemedRecipe } from './registry-typeui.mjs';

export { webtuiRecipes };

/** @param {string} root @param {typeof webtuiRecipes[number]} recipe @param {Map<string,string>} names */
export function emitWebTUIRecipe(root, recipe, names) {
  return emitThemedRecipe(root, recipe, names, {
    source: 'packages/blocks/src/webtui/',
    target: 'src/components/tui/webtui/',
    docs: '/webtui/',
    family: 'WebTUI collection',
    description: recipe.description,
    category: recipe.section,
  });
}
