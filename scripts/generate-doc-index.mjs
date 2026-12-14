import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const index = [
  '# QuestUI',
  '',
  'Astro-native terminal interface components with CSS and Tailwind CSS v4.',
  '',
  '## Start here',
  '',
  '- [Framework overview](/)',
  '- [Design system](/design-system/)',
  '- [Component directory](/components/browse/)',
  '- [Pixel UI studies](/pixel-ui/)',
  '- [Monochrome diagram atlas](/widgets/monochrome-atlas/)',
  '- [Installation and usage](https://github.com/iwasraisedonedm/quesTUI#readme)',
  '',
  'Each collection page is the source of truth for its own previews. There are no generated registry or catalog manifests.',
].join('\n');

writeFileSync(resolve(root, 'apps/docs/public/llms.txt'), index + '\n');

const componentIndex = readFileSync(resolve(root, 'apps/docs/src/lib/component-index.ts'), 'utf8');
const sourceDirectory = resolve(root, 'apps/docs/public/component-source');
rmSync(sourceDirectory, { recursive: true, force: true });
mkdirSync(sourceDirectory, { recursive: true });
for (const [, slug, exportName] of componentIndex.matchAll(/\{ name: '([^']+)', exportName: '(\w+)' \}/g)) {
  const source = readFileSync(resolve(root, `packages/ui/src/components/${exportName}.astro`), 'utf8');
  writeFileSync(resolve(sourceDirectory, `${slug}.astro.txt`), source);
}
