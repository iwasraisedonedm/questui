import { bubbleTeaRecipes } from '../../../../packages/blocks/src/bubble-tea/catalog.mjs';
import { emitThemedRecipe } from './registry-typeui.mjs';

export { bubbleTeaRecipes };

/** @param {string} root @param {typeof bubbleTeaRecipes[number]} recipe @param {Map<string,string>} names */
export function emitBubbleTeaRecipe(root, recipe, names) {
  return emitThemedRecipe(root, recipe, names, {
    source: 'packages/blocks/src/bubble-tea/',
    target: 'src/components/tui/bubble-tea/',
    docs: '/bubble-tea/',
    family: 'Bubble Tea collection',
    description: recipe.title + ' example study in native Astro and quesTUI tokens.',
    category: recipe.section,
  });
}
