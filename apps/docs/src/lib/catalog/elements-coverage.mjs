import snapshot from '../../../../../packages/blocks/src/elements/inventory.json';
import { elementsRecipes } from '../registry-elements.mjs';

export const elementsCoverage = {
  ...snapshot,
  recipes: elementsRecipes.map(({ slug, resource, ...recipe }) => ({
    ...recipe, slug,
    preview: '/elements/' + slug + '/',
    registry: '/r/' + resource + '.json',
    screenshot: '/catalog-visuals/elements/' + slug + '.webp',
  })),
};
