import { chartGalleryRecipes } from '../../../../packages/blocks/src/chart-gallery/catalog.mjs';
import { emitThemedRecipe } from './registry-typeui.mjs';

export { chartGalleryRecipes };

/** @param {string} root @param {typeof chartGalleryRecipes[number]} recipe @param {Map<string,string>} names */
export function emitChartGalleryRecipe(root, recipe, names) {
  return emitThemedRecipe(root, recipe, names, {
    source: 'packages/blocks/src/chart-gallery/',
    target: 'src/components/tui/chart-gallery/',
    docs: '/chart-gallery/',
    family: 'ChartGallery collection',
    description: recipe.description,
    category: recipe.section,
  });
}
