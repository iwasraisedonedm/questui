import assert from 'node:assert/strict';
import { cpSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const packageRoot = resolve(root, 'packages/ui');
const fixtureRoot = resolve(root, 'tests/consumer-fixture');
const runRoot = mkdtempSync(join(tmpdir(), 'tui-components-packed-consumer-'));
const artifactDir = join(runRoot, 'artifact');
const consumerDir = join(runRoot, 'consumer');
mkdirSync(artifactDir);

function run(command, args, cwd) {
  const result = spawnSync(command, args, { cwd, encoding: 'utf8' });
  if (result.stdout) process.stdout.write(result.stdout);
  if (result.stderr) process.stderr.write(result.stderr);
  if (result.status !== 0) throw new Error(`${command} ${args.join(' ')} failed with status ${result.status}`);
}

run('pnpm', ['build'], packageRoot);
run('pnpm', ['pack', '--pack-destination', artifactDir], packageRoot);
const archives = readdirSync(artifactDir).filter((name) => name.endsWith('.tgz'));
assert.equal(archives.length, 1, 'package pack should produce exactly one tarball');
const archivePath = join(artifactDir, archives[0]);

cpSync(fixtureRoot, consumerDir, { recursive: true });
const manifestPath = join(consumerDir, 'package.json');
const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
manifest.dependencies['tui-components'] = `file:${archivePath}`;
writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);

run('pnpm', ['install', '--no-frozen-lockfile'], consumerDir);
run('pnpm', ['exec', 'astro', 'build'], consumerDir);

const distDir = join(consumerDir, 'dist');
const html = readFileSync(join(distDir, 'index.html'), 'utf8');
assert.match(html, /Packed component consumer passed/, 'Astro output should render an imported package component page');
assert.match(html, /data-tui-theme="dark"/, 'consumer theme markup should render');
assert.match(html, /Open terminal/, 'named Button component should render');

const cssAssets = readdirSync(join(distDir, '_astro')).filter((name) => name.endsWith('.css'));
assert.ok(cssAssets.length > 0, 'Astro output should contain generated CSS');
const css = cssAssets.map((name) => readFileSync(join(distDir, '_astro', name), 'utf8')).join('\n');
assert.match(css, /\.tui-box/, 'packed package component styles should be present in generated CSS');
assert.match(css, /\.border-terminal-accent/, 'component Tailwind utilities should be present in generated CSS');
assert.match(css, /--tui-accent/, 'packed package theme tokens should be present in generated CSS');

console.log(`packed consumer verification passed: Node ${process.version}, Astro ${manifest.dependencies.astro}, Tailwind ${manifest.dependencies.tailwindcss}, static output`);
console.log(`fixture preserved for inspection at ${runRoot}`);
