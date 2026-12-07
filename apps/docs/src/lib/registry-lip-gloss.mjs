import { lipGlossRecipes } from '../../../../packages/blocks/src/lip-gloss/catalog.mjs';
import { emitThemedRecipe } from './registry-typeui.mjs';

export { lipGlossRecipes };

/** @param {string} root @param {typeof lipGlossRecipes[number]} recipe @param {Map<string,string>} names */
export function emitLipGlossRecipe(root, recipe, names) {
  return emitThemedRecipe(root, recipe, names, {
    source: 'packages/blocks/src/lip-gloss/',
    target: 'src/components/tui/lip-gloss/',
    docs: '/lip-gloss/',
    family: 'Lip Gloss collection',
    description: recipe.title + ' example study in native Astro and quesTUI tokens.',
    category: recipe.section,
  });
}
