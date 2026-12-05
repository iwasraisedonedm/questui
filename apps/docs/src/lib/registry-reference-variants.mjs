import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { aspectPresets } from '../../../../packages/blocks/src/reference-variants/aspect-presets.mjs';
import { separatorPresets } from '../../../../packages/blocks/src/reference-variants/separator-presets.mjs';
import { alertPresets } from '../../../../packages/blocks/src/reference-variants/alert-presets.mjs';
import { emitRegistryModules } from './registry-dependencies.mjs';

const target = 'src/components/tui/variants/';
const source = 'packages/blocks/src/reference-variants/';
export const variantRecipes = [
  ...aspectPresets.map((preset) => ({ ...preset, name: 'variant-' + preset.id })),
  ...separatorPresets.map((preset) => ({ ...preset, name: 'variant-' + preset.id })),
  ...alertPresets.map((preset) => ({
    ...preset,
    title: preset.key.replaceAll('-', ' '),
    name: 'variant-' + preset.id,
  })),
];
/** @type {Map<string, typeof variantRecipes[number]>} */
const byId = new Map(variantRecipes.map((recipe) => [recipe.id, recipe]));

/** @param {string} id */
export function referenceVariantRegistry(id) {
  const recipe = byId.get(id);
  return recipe ? '/r/' + recipe.name + '.json' : undefined;
}

/** @param {typeof variantRecipes[number]} recipe */
export function referenceVariantDescriptor(recipe) {
  const aspect = 'width' in recipe;
  const alert = 'key' in recipe;
  return {
    name: recipe.name,
    title: recipe.title + (aspect ? ' aspect-ratio frame' : alert ? ' notice' : ' separator composition'),
    type: 'registry:block',
    categories: ['reference-variants'],
    meta: { docsUrl: '/reference-variants/#' + recipe.id },
    description: aspect
      ? 'A square-edged ' + recipe.width + ':' + recipe.height + ' frame for caller-provided media.'
      : alert ? 'A native notice layout with caller-owned labels, links and form actions.'
      : 'A native separator composition using caller-provided content and destinations.',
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
  if ('key' in recipe) {
    const descriptor = referenceVariantDescriptor(recipe);
    const raw = await readFile(resolve(root, source + 'NoticePanel.astro'), 'utf8');
    const baseline = "{tone:'info',icon:false,framing:'standalone',content:'both'}";
    if (!raw.includes(baseline)) throw Error('Missing original notice defaults');
    const {tone,icon,framing,content} = recipe;
    return {
      ...descriptor,
      files: [{ ...descriptor.files[0], content: raw.replace(baseline, JSON.stringify({tone,icon,framing,content})) }],
    };
  }
  const aspect = 'width' in recipe;
  const component = aspect ? 'AspectFrame' : 'SeparatorLayout';
  const binding = aspect ? 'AspectFrame' : 'Composition';
  const primitive = aspect ? 'AspectRatio' : 'Separator';
  const componentPath = source + component + '.astro';
  const descriptor = referenceVariantDescriptor(recipe);
  const [entry] = descriptor.files;
  const raw = await readFile(resolve(root, componentPath), 'utf8');
  const modules = await emitRegistryModules(root, primitive, names);
  const props = aspect
    ? "import type { HTMLAttributes } from 'astro/types';\ntype Props = HTMLAttributes<'div'>;"
    : "import type { ComponentProps } from 'astro/types';\ntype Props = Omit<Extract<ComponentProps<typeof Composition>, { layout: " + JSON.stringify(recipe.layout) + " }>, 'layout'>;";
  const markup = aspect
    ? '<AspectFrame {...Astro.props} ratio={' + recipe.width + '/' + recipe.height + '}><slot /></AspectFrame>'
    : '<Composition {...Astro.props} layout=' + JSON.stringify(recipe.layout) + '><slot name="heading" slot="heading" /><slot /></Composition>';
  return {
    ...descriptor,
    files: [
      {
        ...entry,
        content: [
          '---',
          "import " + binding + " from './" + component + ".astro';",
          props,
          '---',
          markup,
          '',
        ].join('\n'),
      },
      {
        path: componentPath,
        target: target + component + '.astro',
        type: 'registry:file',
        content: raw.replace('../../../ui/src/components/' + primitive + '.astro', '../' + names.get(primitive) + '.astro'),
      },
      ...modules,
    ],
  };
}
