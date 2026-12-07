import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { typeuiTerminal } from '../../../../packages/blocks/src/typeui-terminal/catalog.mjs';

export { typeuiTerminal };
export const terminalRecipes = typeuiTerminal.filter(({ recipe }) => recipe);
const local = /^import \w+ from ['"]\.\/(\w[\w-]*\.astro)['"];?$/gm;
const ui = /^import (\w+) from ['"]\.\.\/\.\.\/\.\.\/ui\/src\/components\/(\w+)\.astro['"];?$/gm;

/** @param {string} root @param {typeof terminalRecipes[number]} recipe @param {Map<string,string>} names */
export function emitTypeuiRecipe(root, recipe, names) {
  return emitThemedRecipe(root, recipe, names, {
    source: 'packages/blocks/src/typeui-terminal/',
    target: 'src/components/tui/typeui/',
    docs: '/typeui-terminal/',
    family: 'TypeUI terminal',
    description: recipe.title + ' terminal recipe in original Astro and quesTUI tokens.',
    category: recipe.category,
  });
}

/**
 * @param {string} root
 * @param {{slug: string, title: string, resource: string, source: string}} recipe
 * @param {Map<string,string>} names
 * @param {{source: string, target: string, docs: string, family: string, description: string, category: string}} config
 */
export async function emitThemedRecipe(root, recipe, names, config) {
  const { source, target, docs, family, description, category } = config;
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
    description,
    categories: [family, category],
    meta: { docsUrl: docs + recipe.slug + '/', referenceUrl: recipe.source },
    registryDependencies: [...dependencies],
    files: [...files.values()],
  };
}
