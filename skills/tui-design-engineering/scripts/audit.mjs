import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parseArgs } from 'node:util';
import { inventory } from './inventory.mjs';
import { scanDesignSource } from './verify-source-design.mjs';

const { values } = parseArgs({ options: { root: { type: 'string', default: '.' }, strict: { type: 'boolean' } } });
const view = inventory(values.root);
const candidates = view.files.filter((path) => /^src\/.+\.(?:astro|css)$/.test(path));
const findings = candidates.flatMap((path) =>
  scanDesignSource(
    path,
    readFileSync(join(values.root, path), 'utf8'),
    new Set(['var(--tui-geometry-radius)', 'var(--tui-semantic-radius-surface)', 'var(--tui-component-widget-radius)']),
  ),
);
console.log(JSON.stringify({ layer: 'static', files: candidates.length, findings }, null, 2));
if (values.strict && findings.some((f) => f.severity !== 'exception')) process.exitCode = 1;
