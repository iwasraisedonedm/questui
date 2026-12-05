import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { aspectPresets } from '../../../../packages/blocks/src/reference-variants/aspect-presets.mjs';
import { emitRegistryModules } from './registry-dependencies.mjs';

const target = 'src/components/tui/variants/';
const source = 'packages/blocks/src/reference-variants/';
const componentPath = source + 'AspectFrame.astro';

export const variantRecipes = aspectPresets.map((preset) => ({ ...preset, name: 'variant-' + preset.id }));
/** @type {Map<string, typeof variantRecipes[number]>} */
const byId = new Map(variantRecipes.map((recipe) => [recipe.id, recipe]));

/** @param {string} id */
export function referenceVariantRegistry(id) {
  const recipe = byId.get(id);
  return recipe ? '/r/' + recipe.name + '.json' : undefined;
}

/** @param {typeof variantRecipes[number]} recipe */
export function referenceVariantDescriptor(recipe) {
  return {
    name: recipe.name,
    title: recipe.title + ' aspect-ratio frame',
    type: 'registry:block',
    categories: ['reference-variants'],
    description: 'A square-edged ' + recipe.width + ':' + recipe.height + ' frame for caller-provided media.',
    registryDependencies: ['@questui/theme'],
    files: [{
      path: 'packages/blocks/generated/reference-variants/' + recipe.id + '.astro',
      target: target + recipe.id + '.astro',
      type: 'registry:file',
    }],
  };
}

/** @param {string} root @param {typeof variantRecipes[number]} recipe @param {Map<string,string>} names */
export async function emitReferenceVariant(root, recipe, names) {
  const descriptor = referenceVariantDescriptor(recipe);
  const [entry] = descriptor.files;
  const raw = await readFile(resolve(root, componentPath), 'utf8');
  const modules = await emitRegistryModules(root, 'AspectRatio', names);
  return {
    ...descriptor,
    files: [
      {
        ...entry,
        content: [
          '---',
          "import type { HTMLAttributes } from 'astro/types';",
          "import AspectFrame from './AspectFrame.astro';",
          "type Props = HTMLAttributes<'div'>;",
          '---',
          '<AspectFrame {...Astro.props} ratio={' + recipe.width + '/' + recipe.height + '}><slot /></AspectFrame>',
          '',
        ].join('\n'),
      },
      {
        path: componentPath,
        target: target + 'AspectFrame.astro',
        type: 'registry:file',
        content: raw.replace('../../../ui/src/components/AspectRatio.astro', '../aspect-ratio.astro'),
      },
      ...modules,
    ],
  };
}
