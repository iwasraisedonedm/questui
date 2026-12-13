import assert from 'node:assert/strict';
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { checkFrameRecipe, proposeDesignRepair, scanDesignSource } from './design-audit.mjs';

const file = 'fixture.astro';
const valid = [
  '---',
  'const variant = "rounded";',
  '---',
  '<!-- <button class="rounded"></button> -->',
  '<button class="rounded-none bg-terminal-panel">Ready</button>',
  '<button aria-label="Close"></button>',
  '<p role="status">No readings</p>',
  '<p role="status"></p>',
  '<i aria-hidden="true" tabindex="-1">●</i>',
  '<style>.card { border-radius: var(--tui-test-radius); }</style>',
].join('\n');
const tokens = new Set(['var(--tui-test-radius)']);
assert.deepEqual(scanDesignSource(file, valid, tokens), []);
const drift = [
  '<button class="rounded-md bg-[#112233] p-[7px]"></button>',
  '<i aria-hidden="true" tabindex="0">●</i>',
  '<p role="alert"></p>',
  '<div data-class="rounded" class:list={["sm:rounded-lg"]}>end</div>',
  '<style>.card { border-start-start-radius: 3px; color: #bbb; }</style>',
].join('\n');
const findings = scanDesignSource(file, drift, tokens);
assert.deepEqual(
  findings.map(({ line, rule }) => [line, rule]),
  [
    [1, 'arbitrary-spacing'],
    [1, 'empty-control'],
    [1, 'literal-color'],
    [1, 'radius'],
    [2, 'hidden-focus'],
    [3, 'empty-state'],
    [4, 'radius'],
    [5, 'literal-color'],
    [5, 'radius'],
  ],
);
const repaired = proposeDesignRepair(drift, findings);
assert.equal(repaired, drift.replace('rounded-md', 'rounded-none'));
assert.equal(scanDesignSource(file, repaired, tokens).length, findings.length - 1);
assert.throws(() => proposeDesignRepair('drifted', findings), /Source changed/);
const shape = '<span class:list={["tui-spinner rounded-full"]}></span>';
const spinner = 'packages/ui/src/components/Spinner.astro';
const [allowed, notAllowed] = scanDesignSource(spinner, shape + '\n' + shape);
assert.equal(allowed.severity, 'exception');
assert.match(allowed.reason, /decorative/);
assert.equal(notAllowed.severity, 'warning');
assert.equal(scanDesignSource(file, shape)[0].severity, 'warning');
const css = readFileSync(new URL('../packages/ui/src/contract.css', import.meta.url), 'utf8');
const borders = Object.fromEntries(
  Object.entries({
    normal: '1px',
    workspace: '6px',
    'workspace-rail': '2px',
    'workspace-gap': '2px',
    region: '1.5px',
  }).map(([k, v]) => ['--tui-semantic-border-' + k, v]),
);
assert.deepEqual(checkFrameRecipe(css, 'contract.css', borders), []);
assert.equal(
  checkFrameRecipe(
    css.replace('inset: var(--tui-semantic-border-workspace-gap)', 'inset: 1px'),
    'contract.css',
    borders,
  )[0].rule,
  'frame-recipe',
);
assert.equal(checkFrameRecipe(css, 'contract.css', { ...borders, '--tui-semantic-border-workspace': '3px' }).length, 1);
const scratch = mkdtempSync(join(tmpdir(), 'tui-audit-plan-'));
try {
  const generator = 'scripts/generate-design-tokens.mjs';
  for (const path of [generator, 'packages/ui/src/design-tokens.json']) {
    const target = join(scratch, path);
    mkdirSync(dirname(target), { recursive: true });
    copyFileSync(new URL('../' + path, import.meta.url), target);
  }
  const command = (...args) => spawnSync(process.execPath, [join(scratch, generator), ...args], { encoding: 'utf8' });
  assert.equal(command().status, 0);
  assert.match(command('--plan').stdout, /No generated token drift/);
  const cssPath = join(scratch, 'packages/ui/src/tokens.css');
  const original = readFileSync(cssPath, 'utf8');
  writeFileSync(cssPath, original.replace('0px;', '9px;'));
  const drifted = readFileSync(cssPath, 'utf8');
  const plan = command('--plan');
  assert.equal(plan.status, 0);
  assert.match(plan.stdout, /tokens\.css:\d+/);
  assert.match(plan.stdout, /- .*9px;\n\+ .*0px;/);
  assert.equal(readFileSync(cssPath, 'utf8'), drifted);
  assert.equal(command('--check').status, 1);
  assert.equal(command().status, 0);
  assert.equal(readFileSync(cssPath, 'utf8'), original);
  const manifest = join(scratch, 'packages/ui/src/design-tokens.json');
  const clean = readFileSync(manifest, 'utf8');
  for (const [value, reason] of [
    ['{invalid.missing}', /Missing token/],
    ['{semantic.border.region}', /Token cycle/],
  ]) {
    const changed = JSON.parse(clean);
    changed.semantic.border.region = value;
    writeFileSync(manifest, JSON.stringify(changed));
    const invalid = command();
    assert.notEqual(invalid.status, 0);
    assert.match(invalid.stderr, reason);
    assert.equal(readFileSync(cssPath, 'utf8'), original, 'invalid token graph changed generated CSS');
  }
} finally {
  rmSync(scratch, { recursive: true, force: true });
}
console.log(
  'Design audit fixtures passed: clean source, line evidence, scoped exceptions, no-write repair, stale replacements and frame drift.',
);

const { assessPalette, contrastRatio, normalizePalette } = await import('../packages/ui/src/internal/palette.mjs');
const stock = JSON.parse(readFileSync(new URL('../packages/ui/src/design-tokens.json', import.meta.url), 'utf8'));
assert.equal(contrastRatio('#000', '#ffffff'), 21);
assert.equal(contrastRatio('#111', '#111111'), 1);
assert.equal(contrastRatio('rgb(0 0 0)', '#fff'), null);
for (const name of stock.themes) {
  const palette = normalizePalette(stock.palettes[name], stock.roles);
  assert.ok(palette);
  assert.equal(assessPalette(palette).length, 23);
  assert.ok(assessPalette(palette).every((check) => check.pass));
}
assert.equal(normalizePalette({ ...stock.palettes.dark, line: 'transparent' }, stock.roles), null);
assert.equal(normalizePalette({ ...stock.palettes.dark, extra: '#fff' }, stock.roles), null);
assert.ok(assessPalette({ ...stock.palettes.dark, fg: stock.palettes.dark.bg }).some((check) => !check.pass));
