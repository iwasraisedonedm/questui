import { pixelUiRecipes } from '../../../../packages/blocks/src/pixel-ui/catalog.mjs';
import { emitThemedRecipe } from './registry-typeui.mjs';

export { pixelUiRecipes };

/** @param {string} root @param {typeof pixelUiRecipes[number]} recipe @param {Map<string,string>} names */
export function emitPixelUiRecipe(root, recipe, names) {
  return emitThemedRecipe(root, recipe, names, {
    source: 'packages/blocks/src/pixel-ui/',
    target: 'src/components/tui/pixel-ui/',
    docs: '/pixel-ui/',
    family: 'Pixel UI',
    description: recipe.title + ' rendered with native Astro, Tailwind and quesTUI tokens.',
    category: recipe.section,
  });
}
