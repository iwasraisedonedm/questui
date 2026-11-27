import { lstatSync, readdirSync, realpathSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';

const ignored = new Set([
  '.git',
  '.astro',
  '.vercel',
  'node_modules',
  'dist',
  'coverage',
  'playwright-report',
  'test-results',
]);
export function projectFiles(root) {
  const rootPath = realpathSync(root);
  function visit(location) {
    return readdirSync(location, { withFileTypes: true })
      .sort((a, b) => a.name.localeCompare(b.name))
      .flatMap((item) => {
        if (item.isSymbolicLink() || ignored.has(item.name)) return [];
        const path = join(location, item.name);
        if (item.isDirectory()) return visit(path);
        if (!item.isFile() || !/\.(?:astro|css|md|[cm]?[jt]sx?|json)$/.test(path)) return [];
        if (item.name.startsWith('.') || /(?:^|[.-])(?:env|secrets?|credentials|lockfile)(?:[.-]|$)/i.test(item.name))
          return [];
        return [relative(rootPath, path).split('\\').join('/')];
      });
  }
  return visit(rootPath);
}

export function inventory(root) {
  const files = projectFiles(root);
  return {
    files,
    routes: files.filter((path) => /(?:^|\/)src\/pages\/.+\.(?:astro|md|ts|js)$/.test(path)),
    layouts: files.filter((path) => /(?:^|\/)src\/layouts\/.+\.astro$/.test(path)),
    styles: files.filter((path) => path.endsWith('.css')),
  };
}

if (process.argv[1] && realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { values } = parseArgs({ options: { root: { type: 'string', default: '.' } } });
  if (!lstatSync(values.root).isDirectory()) throw Error('Pass a real target directory.');
  console.log(JSON.stringify(inventory(values.root), null, 2));
}
