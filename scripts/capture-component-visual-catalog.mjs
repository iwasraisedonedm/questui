import { mkdirSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const source = readFileSync(resolve(root, 'apps/docs/src/lib/registry-components.ts'), 'utf8');
const slugs = [...source.matchAll(/\{ name: '([^']+)', exportName: '[^']+' \}/g)].map((match) => match[1]);
const baseUrl = process.argv[2] ?? 'http://localhost:4321/components/';
const outputDir = resolve(root, 'apps/docs/public/screenshots/components');
const session = 'tui-component-catalog';

if (slugs.length !== 45 || new Set(slugs).size !== 45) {
  throw new Error(`Expected 45 unique component slugs; found ${slugs.length}.`);
}

mkdirSync(outputDir, { recursive: true });

function run(args) {
  const result = spawnSync('agent-browser', ['--session', session, ...args], {
    cwd: root,
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  if (result.status !== 0) {
    throw new Error(`agent-browser ${args.join(' ')} failed:\n${result.stdout}${result.stderr}`);
  }
  process.stdout.write(result.stdout);
}

run(['open', baseUrl]);
run(['set', 'viewport', '1280', '900', '1']);
run(['set', 'media', 'dark', 'reduced-motion']);
run(['wait', '1200']);
run(['eval', 'document.fonts.ready.then(() => "fonts ready")']);

for (const slug of slugs) {
  const output = resolve(outputDir, `${slug}.png`);
  run(['screenshot', `[data-preview-frame="${slug}"]`, output]);
}

console.log(`captured ${slugs.length} component screenshots at ${baseUrl}`);
