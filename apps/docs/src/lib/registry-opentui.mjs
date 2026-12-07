import { openTuiRecipes } from '../../../../packages/blocks/src/opentui/catalog.mjs';
import { emitThemedRecipe } from './registry-typeui.mjs';

export { openTuiRecipes };

/** @param {string} root @param {typeof openTuiRecipes[number]} recipe @param {Map<string,string>} names */
export function emitOpenTuiRecipe(root, recipe, names) {
  return emitThemedRecipe(root, recipe, names, {
    source: 'packages/blocks/src/opentui/',
    target: 'src/components/tui/opentui/',
    docs: '/opentui/',
    family: 'OpenTUI collection',
    description: recipe.title + ' example study in native Astro and quesTUI tokens.',
    category: recipe.section,
  });
}
