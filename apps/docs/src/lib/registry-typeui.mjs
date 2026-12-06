import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { typeuiTerminal } from '../../../../packages/blocks/src/typeui-terminal/catalog.mjs';

export { typeuiTerminal };
export const terminalRecipes = typeuiTerminal.filter(({ recipe }) => recipe);
const source = 'packages/blocks/src/typeui-terminal/';
const target = 'src/components/tui/typeui/';
const local = /^import \w+ from ['"]\.\/(\w[\w-]*\.astro)['"];?$/gm;
const ui = /^import (\w+) from ['"]\.\.\/\.\.\/\.\.\/ui\/src\/components\/(\w+)\.astro['"];?$/gm;

/** @param {string} root @param {typeof terminalRecipes[number]} recipe @param {Map<string,string>} names */
export async function emitTypeuiRecipe(root, recipe, names) {
  const dependencies = new Set(['@questui/theme']);
  const files = new Map();
  async function visit(/** @type {string} */ filename) {
    if (files.has(filename)) return;
    const raw = await readFile(resolve(root, source + filename), 'utf8');
    const content = raw.replace(ui, (_all, binding, exportName) => {
      const slug = names.get(exportName);
      if (!slug) throw new Error('Unknown quesTUI component: ' + exportName);
      dependencies.add('@questui/' + slug);
      return 'import ' + binding + " from '../" + slug + ".astro';";
    });
    files.set(filename, { path: source + filename, type: 'registry:file', target: target + filename, content });
    for (const [, sibling] of raw.matchAll(local)) await visit(sibling);
  }

  await visit(recipe.slug + '.astro');
  return {
    name: recipe.resource, type: 'registry:item', title: recipe.title,
    description: recipe.title + ' terminal recipe in original Astro and quesTUI tokens.',
    categories: ['TypeUI terminal', recipe.category],
    meta: { docsUrl: '/typeui-terminal/' + recipe.slug + '/', referenceUrl: recipe.source },
    registryDependencies: [...dependencies],
    files: [...files.values()],
  };
}
