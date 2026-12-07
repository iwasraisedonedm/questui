import { rockawayRecipes } from '../../../../packages/blocks/src/rockaway/catalog.mjs';
import { emitThemedRecipe } from './registry-typeui.mjs';

export { rockawayRecipes };

/** @param {string} root @param {typeof rockawayRecipes[number]} recipe @param {Map<string,string>} names */
export function emitRockawayRecipe(root, recipe, names) {
  return emitThemedRecipe(root, recipe, names, {
    source: 'packages/blocks/src/rockaway/',
    target: 'src/components/tui/rockaway/',
    docs: '/rockaway/',
    family: 'Rockaway collection',
    description: recipe.title + ' reference study in native Astro and quesTUI tokens.',
    category: recipe.section,
  });
}
