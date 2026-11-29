import { assessPalette, normalizePalette } from '../packages/ui/src/internal/palette.mjs';
import { readFileSync, readdirSync } from 'node:fs';
import { relative, resolve, sep } from 'node:path';
import { spawnSync } from 'node:child_process';
import { checkFrameRecipe, proposeDesignRepair, scanDesignSource } from './design-audit.mjs';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('../', import.meta.url));
const read = (p) => readFileSync(resolve(root, p), 'utf8');
const tokens = JSON.parse(read('packages/ui/src/design-tokens.json'));
const css = read('packages/ui/src/tokens.css');
const errors = [],
  findings = [];
const strict = process.argv.includes('--strict');
for (const prefix of ['geometry', 'space', 'type', 'rhythm', 'control', 'motion'])
  for (const [key, value] of Object.entries(tokens[prefix]))
    if (!css.includes('--tui-' + prefix + '-' + key + ': ' + value + ';'))
      errors.push('Missing token ' + prefix + '/' + key);
for (const [density, values] of Object.entries(tokens.density)) {
  const selector = '[data-tui-density="' + density + '"]';
  const start = css.indexOf(selector),
    end = css.indexOf('}', start);
  const block = css.slice(start, end);
  for (const [key, value] of Object.entries(values))
    if (start < 0 || !block.includes('--tui-density-' + key + ': ' + value + ';'))
      errors.push('Missing density ' + density + '/' + key);
}
for (const name of tokens.themes) {
  const selector = '[data-tui-theme="' + name + '"]';
  const start = css.indexOf(selector),
    end = css.indexOf('}', start);
  const block = css.slice(start, end);
  for (const role of tokens.roles)
    if (start < 0 || !block.includes('--tui-' + role + ':')) errors.push('Missing theme role ' + name + '/' + role);
}
// Validate additive token layers and their CSS aliases.
const flatten = (obj, path = [], out = []) => {
  for (const [key, value] of Object.entries(obj)) {
    const next = [...path, key];
    if (value && typeof value === 'object' && !Array.isArray(value)) flatten(value, next, out);
    else out.push([next, value]);
  }
  return out;
};
const cssName = (path) => '--tui-' + path.map((key) => key.replace(/[A-Z]/g, (c) => '-' + c.toLowerCase())).join('-');
const reference = (value) => (typeof value === 'string' && /^\{[^}]+\}$/.test(value) ? value.slice(1, -1) : null);
const resolveAlias = (value, seen = new Set()) => {
  const ref = reference(value);
  if (!ref) return value;
  if (seen.has(ref)) throw Error('Token alias cycle: ' + ref);
  const target = ref
    .split('.')
    .reduce((node, key) => (node && Object.hasOwn(node, key) ? node[key] : undefined), tokens);
  if (target === undefined) throw Error('Missing alias: ' + ref);
  return resolveAlias(target, new Set([...seen, ref]));
};
for (const layer of ['primitive', 'semantic', 'component']) {
  if (!tokens[layer]) {
    errors.push('Missing token layer ' + layer);
    continue;
  }
  for (const [path, value] of flatten(tokens[layer], [layer])) {
    try {
      resolveAlias(value);
    } catch (error) {
      errors.push(error.message);
    }
    const ref = reference(value);
    const expected = Array.isArray(value)
      ? value.map((x) => (x.includes(' ') ? '"' + x + '"' : x)).join(', ')
      : ref
        ? 'var(' + cssName(ref.split('.')) + ')'
        : String(value);
    if (!css.includes(cssName(path) + ': ' + expected + ';'))
      errors.push('Missing layered CSS token ' + path.join('.'));
  }
}
// Stock themes and the interactive theme authoring workbench share this gate.
let contrastPairs = 0;
for (const name of tokens.themes) {
  const palette = normalizePalette(tokens.palettes[name], tokens.roles);
  if (!palette) {
    errors.push('Invalid role set or hex for ' + name);
    continue;
  }
  for (const { ink, surface, minimum, ratio, pass } of assessPalette(palette)) {
    contrastPairs++;
    if (!pass)
      errors.push(
        'Contrast ' +
          name +
          '/' +
          ink +
          ' on ' +
          surface +
          ': ' +
          (ratio?.toFixed(2) ?? 'invalid') +
          ':1 < ' +
          minimum +
          ':1',
      );
  }
}
const exports = [...read('packages/ui/src/index.ts').matchAll(/export \{ default as (\w+)/g)].map((m) => m[1]);
const sources = readdirSync(resolve(root, 'packages/ui/src/components'))
  .filter((p) => p.endsWith('.astro'))
  .map((p) => p.slice(0, -6));
if (
  new Set(exports).size !== exports.length ||
  JSON.stringify([...exports].sort()) !== JSON.stringify([...sources].sort())
)
  errors.push('Export/source inventory mismatch');
const sourceFiles = ['packages/ui/src', 'packages/widgets/src', 'packages/blocks/src', 'apps/docs/src', 'templates']
  .flatMap((dir) =>
    readdirSync(resolve(root, dir), { recursive: true, withFileTypes: true })
      .filter((entry) => entry.isFile() && /\.(astro|css)$/.test(entry.name))
      .map((entry) => relative(root, resolve(entry.parentPath, entry.name)).split(sep).join('/')),
  )
  .filter((path) => path !== 'packages/ui/src/tokens.css')
  .sort();
const resolved = Object.fromEntries(
  flatten(tokens.semantic, ['semantic']).map(([path, value]) => [cssName(path), resolveAlias(value)]),
);
findings.push(...checkFrameRecipe(read('packages/ui/src/contract.css'), 'packages/ui/src/contract.css', resolved));
const squareTokens = new Set(
  ['geometry', 'semantic', 'component'].flatMap((layer) =>
    flatten(tokens[layer], [layer])
      .filter(
        ([path, value]) => path.some((key) => key === 'radius') && /^0(?:px|em|rem|%)?$/.test(resolveAlias(value)),
      )
      .map(([path]) => 'var(' + cssName(path) + ')'),
  ),
);
for (const path of sourceFiles) findings.push(...scanDesignSource(path, read(path), squareTokens));

const inventory = spawnSync(process.execPath, [resolve(root, 'scripts/verify-component-inventory.mjs')], {
  encoding: 'utf8',
});
if (inventory.status !== 0)
  errors.push(inventory.error?.message || inventory.stderr.trim() || 'Catalog inventory check failed.');
const flagged = findings.filter((f) => f.severity === 'error' || (strict && f.severity === 'warning'));
for (const finding of flagged)
  errors.push(finding.path + ':' + finding.line + ' ' + finding.rule + ' ' + finding.value);
const format = (f) =>
  f.path +
  ':' +
  f.line +
  ' [' +
  f.severity +
  ' / static / ' +
  f.rule +
  '] ' +
  f.value +
  ' — ' +
  (f.reason ?? f.remediation);
const repairPlan = [];
if (process.argv.includes('--repair-plan')) {
  for (const path of sourceFiles) {
    const scoped = findings.filter((f) => f.path === path && f.fix);
    if (!scoped.length) continue;
    // Validate the exact replacements against the current source, but never write.
    proposeDesignRepair(read(path), scoped);
    repairPlan.push(...scoped.map((f) => ({ path, line: f.line, before: f.fix.before, after: f.fix.after })));
  }
}
const summary = {
  exports: exports.length,
  sourceFiles: sourceFiles.length,
  themes: tokens.themes.length,
  contrastPairs,
  catalogInventory: inventory.status === 0,
};
if (process.argv.includes('--json')) console.log(JSON.stringify({ summary, findings, repairPlan, errors }, null, 2));
else {
  console.log(
    'Design contract: ' +
      summary.exports +
      ' exports, ' +
      summary.sourceFiles +
      ' source files scanned, ' +
      summary.themes +
      ' themes, ' +
      contrastPairs +
      ' static contrast pairs; catalog inventory ' +
      (summary.catalogInventory ? 'matches.' : 'failed.'),
  );
  if (findings.length) console.warn(findings.map(format).join('\n'));
  if (process.argv.includes('--repair-plan'))
    console.log(
      repairPlan.length
        ? repairPlan.map((f) => f.path + ':' + f.line + '\n- ' + f.before + '\n+ ' + f.after).join('\n')
        : 'No mechanical repairs proposed. Review remaining findings manually.',
    );
  if (errors.length) console.error(errors.join('\n'));
}
if (errors.length) process.exitCode = 1;
