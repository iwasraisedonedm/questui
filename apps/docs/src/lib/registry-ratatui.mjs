import { ratatuiRecipes } from '../../../../packages/blocks/src/ratatui/catalog.mjs';
import { emitThemedRecipe } from './registry-typeui.mjs';

export { ratatuiRecipes };

/** @param {string} root @param {typeof ratatuiRecipes[number]} recipe @param {Map<string,string>} names */
export function emitRatatuiRecipe(root, recipe, names) {
  return emitThemedRecipe(root, recipe, names, {
    source: 'packages/blocks/src/ratatui/',
    target: 'src/components/tui/ratatui/',
    docs: '/ratatui/',
    family: 'Ratatui collection',
    description: 'One official built-in widget study in native Astro and quesTUI tokens.',
    category: recipe.section,
  });
}
