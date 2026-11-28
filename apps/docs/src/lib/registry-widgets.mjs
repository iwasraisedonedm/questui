import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { widgetRecipes } from '../../../../packages/widgets/src/catalog.mjs';

export { widgetRecipes };
const sourceRoot = 'packages/widgets/src/';
const targetRoot = 'src/components/tui/widgets/';
const imports = /^import (\w+) from ['"]\.\.\/\.\.\/\.\.\/ui\/src\/components\/(\w+)\.astro['"];?$/gm;

export function widgetDescriptor(widget) {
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

/** @param {string} root @param {typeof widgetRecipes[number]} widget @param {Map<string,string>} names */
export async function emitWidget(root, widget, names) {
  const descriptor = widgetDescriptor(widget);
  const [recipe, ...support] = await Promise.all(
    descriptor.files.map(async (file) => ({ ...file, content: await readFile(resolve(root, file.path), 'utf8') })),
  );
  const dependencies = new Set(descriptor.registryDependencies);
  let count = 0;
  recipe.content = recipe.content
    .replace(/(['"])\.\.\/WidgetFrame\.astro\1/, "'./WidgetFrame.astro'")
    .replace(imports, (_all, binding, component) => {
      const slug = names.get(component);
      if (!slug || binding !== component) throw Error('Unknown widget primitive: ' + component);
      count++;
      dependencies.add('@tui-components/' + slug);
      return 'import ' + binding + " from '../" + slug + ".astro';";
    });
  if (!count || !recipe.content.includes("'./WidgetFrame.astro'"))
    throw Error('Invalid widget imports: ' + widget.slug);
  return { ...descriptor, registryDependencies: [...dependencies], files: [recipe, ...support] };
}
