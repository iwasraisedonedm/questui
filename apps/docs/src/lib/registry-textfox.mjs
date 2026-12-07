import { textfoxRecipes } from '../../../../packages/blocks/src/textfox/catalog.mjs';
import { emitThemedRecipe } from './registry-typeui.mjs';

export { textfoxRecipes };

/** @param {string} root @param {typeof textfoxRecipes[number]} recipe @param {Map<string,string>} names */
export function emitTextfoxRecipe(root, recipe, names) {
  return emitThemedRecipe(root, recipe, names, {
    source: 'packages/blocks/src/textfox/',
    target: 'src/components/tui/textfox/',
    docs: '/textfox/',
    family: 'Textfox collection',
    description: 'Interactive local browser workspace in native Astro and quesTUI tokens.',
    category: recipe.section,
  });
}
