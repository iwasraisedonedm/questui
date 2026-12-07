import { tuimorphicRecipes } from '../../../../packages/blocks/src/tuimorphic/catalog.mjs';
import { emitThemedRecipe } from './registry-typeui.mjs';

export { tuimorphicRecipes };

/** @param {string} root @param {typeof tuimorphicRecipes[number]} recipe @param {Map<string,string>} names */
export function emitTuimorphicRecipe(root, recipe, names) {
  return emitThemedRecipe(root, recipe, names, {
    source: 'packages/blocks/src/tuimorphic/',
    target: 'src/components/tui/tuimorphic/',
    docs: '/tuimorphic/',
    family: 'Tuimorphic collection',
    description: recipe.description,
    category: recipe.section,
  });
}
