import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { widgetRecipes } from '../../../../packages/widgets/src/catalog.mjs';

export { widgetRecipes };
const sourceRoot = 'packages/widgets/src/';
const targetRoot = 'src/components/tui/widgets/';
const imports = /^import (\w+) from ['"]\.\.\/\.\.\/\.\.\/ui\/src\/components\/(\w+)\.astro['"];?$/gm;

function widgetDescriptor(widget) {
  const batchRoot = sourceRoot + 'batch-' + widget.batch + '/';
  return {
    name: widget.name,
    type: 'registry:item',
    title: widget.title,
    description: widget.summary,
    categories: ['Widget recipes', widget.category],
    meta: { docsUrl: widget.route },
    registryDependencies: ['@tui-components/theme'],
    files: [
      {
        path: batchRoot + widget.slug + '.astro',
        type: 'registry:file',
        target: targetRoot + widget.slug + '.astro',
      },
      {
        path: sourceRoot + 'WidgetFrame.astro',
        type: 'registry:file',
        target: targetRoot + 'WidgetFrame.astro',
      },
      ...(widget.supportFiles ?? []).map((file) => ({
        path: batchRoot + file,
        type: 'registry:file',
        target: targetRoot + file,
      })),
    ],
  };
}

const frameImport = /(['"])\.\.\/WidgetFrame\.astro\1/;

/** @param {string} root @param {typeof widgetRecipes[number]} widget @param {Map<string,string>} names */
async function readWidgetRecipe(root, widget, names) {
  const descriptor = widgetDescriptor(widget);
  const content = await readFile(resolve(root, descriptor.files[0].path), 'utf8');
  const dependencies = new Set(descriptor.registryDependencies);
  const matches = [...content.matchAll(imports)];
  for (const [, binding, component] of matches) {
    const slug = names.get(component);
    if (!slug || binding !== component) throw Error('Unknown widget primitive: ' + component);
    dependencies.add('@tui-components/' + slug);
  }
  if (!matches.length || (!frameImport.test(content) && !content.includes("'./WidgetFrame.astro'")))
    throw Error('Invalid widget imports: ' + widget.slug);
  return { descriptor: { ...descriptor, registryDependencies: [...dependencies] }, content };
}

/** @param {string} root @param {typeof widgetRecipes[number]} widget @param {Map<string,string>} names */
export async function indexWidget(root, widget, names) {
  const { descriptor } = await readWidgetRecipe(root, widget, names);
  return descriptor;
}

/** @param {string} root @param {typeof widgetRecipes[number]} widget @param {Map<string,string>} names */
export async function emitWidget(root, widget, names) {
  const { descriptor, content } = await readWidgetRecipe(root, widget, names);
  const [recipe, ...support] = descriptor.files;
  const files = await Promise.all(
    support.map(async (file) => ({ ...file, content: await readFile(resolve(root, file.path), 'utf8') })),
  );
  const rewritten = content
    .replace(frameImport, "'./WidgetFrame.astro'")
    .replace(imports, (_all, binding) => 'import ' + binding + " from '../" + names.get(binding) + ".astro';");
  return { ...descriptor, files: [{ ...recipe, content: rewritten }, ...files] };
}
