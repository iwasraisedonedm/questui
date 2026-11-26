import { mkdirSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const source = readFileSync(resolve(root, 'apps/docs/src/lib/registry-components.ts'), 'utf8');
const slugs = [...source.matchAll(/\{ name: '([^']+)', exportName: '[^']+' \}/g)].map((match) => match[1]);
const baseUrl = process.argv[2] ?? 'http://localhost:4321/components/';
const requestedSlugs = process.argv.slice(3);
const unknownSlugs = requestedSlugs.filter((slug) => !slugs.includes(slug));
if (unknownSlugs.length) throw new Error(`Unknown component slugs: ${unknownSlugs.join(', ')}`);
const targets = requestedSlugs.length ? slugs.filter((slug) => requestedSlugs.includes(slug)) : slugs;
const outputDir = resolve(root, 'apps/docs/public/screenshots/components');
const session = 'tui-component-catalog';

if (slugs.length === 0 || new Set(slugs).size !== slugs.length) {
  throw new Error(`Expected unique component slugs; found ${slugs.length}.`);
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

for (const slug of targets) {
  const output = resolve(outputDir, `${slug}.png`);
  run(['screenshot', `[data-preview-frame="${slug}"]`, output]);
}

console.log(`captured ${targets.length} component screenshots at ${baseUrl}`);
