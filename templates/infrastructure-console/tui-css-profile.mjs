import { createHash } from 'node:crypto';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const sha = (contents) => createHash('sha256').update(contents).digest('hex');
const profile = 'src/styles/tui-starter-lean.css';
const full = 'src/styles/tui-theme.css';
// Programs may switch the palette without changing which CSS rules are needed.
const themeChoice = 'src/components/tui/tui-theme.json';

export function snapshot(root) {
  const files = [];
  function scan(dir) {
    for (const entry of readdirSync(join(root, dir), { withFileTypes: true })) {
      const path = dir + '/' + entry.name;
      if (entry.isDirectory()) scan(path);
      else if (entry.isFile()) {
        if (path !== themeChoice) files.push([path, sha(readFileSync(join(root, path)))]);
      } else throw Error('Unexpected link or special file in starter source');
    }
  }
  scan('src');
  const { items } = JSON.parse(readFileSync(join(root, '.tui-install.json'), 'utf8'));
  if (!Array.isArray(items) || !items.every((x) => typeof x === 'string')) throw Error('Invalid registry ledger');
  return sha(JSON.stringify([items.slice().sort(), files.sort(([a], [b]) => (a < b ? -1 : a === b ? 0 : 1))]));
}

export function stylesheet(root, mode = process.env.TUI_CSS_PROFILE, warn = console.warn) {
  if (mode !== 'lean') return join(root, full);
  try {
    const expected = readFileSync(join(root, 'tui-css-profile.sha256'), 'utf8').trim();
    if (/^[0-9a-f]{64}$/.test(expected) && snapshot(root) === expected) return join(root, profile);
  } catch {
    // A missing/invalid ledger, altered source, or incomplete profile is not an optimized build.
  }
  warn('TUI lean CSS is not verified for this install; using the full stylesheet.');
  return join(root, full);
}
