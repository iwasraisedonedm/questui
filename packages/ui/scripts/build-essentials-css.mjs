import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import postcss from 'postcss';

const root = fileURLToPath(new URL('../', import.meta.url));
const source = join(root, 'src', 'components.css');
const rules = postcss.parse(readFileSync(source, 'utf8'), { from: source });
const profile = postcss.root();
for (const node of rules.nodes) {
  if (node.type !== 'atrule' || node.name !== 'layer' || node.params !== 'components') continue;
  const layer = postcss.atRule({ name: 'layer', params: 'components' });
  let include = false;
  let start = 0;
  for (const child of node.nodes ?? []) {
    if (child.type === 'comment' && child.text === 'essentials:start') {
      if (include) throw child.error('Nested Essentials ranges are not supported');
      start = layer.nodes?.length ?? 0;
      include = true;
    } else if (child.type === 'comment' && child.text === 'essentials:end') {
      if (!include || layer.nodes?.length === start) throw child.error('Unexpected or empty Essentials range');
      include = false;
    } else if (include) {
      layer.append(child.clone());
    }
  }
  if (include) throw node.error('Unclosed Essentials range');
  if (layer.nodes?.length) profile.append(layer);
}
if (!profile.nodes.length) throw rules.error('No authored rules assigned to Essentials');

const dist = join(root, 'dist');
mkdirSync(dist, { recursive: true });
const temporary = mkdtempSync(join(dist, '.essentials-'));
try {
  const input = join(temporary, 'input.css');
  const components = ['Box', 'Button', 'Badge', 'DatePicker'];
  writeFileSync(
    input,
    [
      '@import "tailwindcss" source(none);',
      '@import "../../src/theme.css";',
      '@import "../../src/contract.css";',
      ...components.map((name) => `@source "../../src/components/${name}.astro";`),
      profile.toString(),
    ].join('\n'),
  );
  const build = spawnSync('tailwindcss', ['-i', input, '-o', join(dist, 'styles-essentials.css'), '--minify'], {
    cwd: root,
    stdio: 'inherit',
  });
  if (build.error) throw build.error;
  if (build.status !== 0) throw new Error(`Essentials CSS build failed (${build.status ?? build.signal})`);
} finally {
  rmSync(temporary, { recursive: true, force: true });
}
