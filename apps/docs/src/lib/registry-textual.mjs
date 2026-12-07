import { textualWidgets } from '../../../../packages/blocks/src/textual/catalog.mjs';
import { emitThemedRecipe } from './registry-typeui.mjs';

export { textualWidgets };

/** @param {string} root @param {typeof textualWidgets[number]} recipe @param {Map<string,string>} names */
export function emitTextualRecipe(root, recipe, names) {
  return emitThemedRecipe(root, recipe, names, {
    source: 'packages/blocks/src/textual/',
    target: 'src/components/tui/textual/',
    docs: '/textual/',
    family: 'Textual widgets',
    description: recipe.title + ' widget study in native Astro and quesTUI tokens.',
    category: recipe.section,
  });
}
