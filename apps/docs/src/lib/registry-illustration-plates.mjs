import { illustrationFamilies } from '../../../../packages/blocks/src/illustrations/illustration-catalog.mjs';
import { blockDescriptor, emitBlockFiles } from './registry-blocks.mjs';

export const illustrationPlates = illustrationFamilies.flatMap(family =>
  family.entries.flatMap(plate => {
    if (!plate.scene) return [];
    const slug = 'illustration-' + family.slug + '-' + plate.plateId;
    return [{
      name: 'variant-' + slug,
      slug,
      kind: 'TerminalIllustration',
      title: plate.name,
      description: '',
      category: 'Illustration plates',
      scene: plate.scene,
      docsUrl: family.route + '#' + plate.plateId,
    }];
  }),
);
const byName = new Set(illustrationPlates.map(plate=>plate.name));

/** @param {string} family @param {string} plate */
export function illustrationPlateRegistry(family, plate) {
  const name = 'variant-illustration-' + family + '-' + plate;
  return byName.has(name) ? '/r/' + name + '.json' : undefined;
}

/** @param {typeof illustrationPlates[number]} plate */
export function illustrationPlateDescriptor(plate) {
  // Use the same native closure as custom scene blocks, with the exact authored plate as default.
  return { ...blockDescriptor(plate), description: 'Static native quesTUI illustration with caller-owned scene and caption overrides.',
    categories: ['illustration-plates'], meta: { docsUrl: plate.docsUrl } };
}

/** @param {string} root @param {typeof illustrationPlates[number]} plate @param {Map<string,string>} names */
export async function emitIllustrationPlate(root, plate, names) {
  const files = await emitBlockFiles(root, plate, names);
  const entry = files[0];
  entry.content = entry.content.replace('{...values} {scene} />', '{...values} {scene} caption={values.caption ?? false} />');
  return { ...illustrationPlateDescriptor(plate), files };
}
