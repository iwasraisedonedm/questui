import { writeFileSync } from 'node:fs';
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
