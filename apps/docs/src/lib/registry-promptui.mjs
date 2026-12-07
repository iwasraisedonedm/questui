import { promptuiRecipes } from '../../../../packages/blocks/src/promptui/catalog.mjs';
import { emitThemedRecipe } from './registry-typeui.mjs';

export { promptuiRecipes };

/** @param {string} root @param {typeof promptuiRecipes[number]} recipe @param {Map<string,string>} names */
export function emitPromptuiRecipe(root, recipe, names) {
  return emitThemedRecipe(root, recipe, names, {
    source: 'packages/blocks/src/promptui/',
    target: 'src/components/tui/promptui/',
    docs: '/promptui/',
    family: 'Promptui collection',
    description: recipe.description,
    category: recipe.section,
  });
}
