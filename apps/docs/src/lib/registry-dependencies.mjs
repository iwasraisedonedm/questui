import { readFile } from 'node:fs/promises';
import { dirname, posix, relative, resolve, sep } from 'node:path';

const pathFromRoot = (root, path) => relative(root, path).split(sep).join('/');
const imports = /((?:\bfrom\s*|\bimport\s*(?:\(\s*)?))(["'])(\.{1,2}\/[^"'\r\n]+)\2/g;

/**
 * Copy just the static internal Astro/TS/CSS closure. Remap local imports
 * to the installed targets without changing their bindings or other source text.
 * @param {string} root
 * @param {string} exportName
 * @param {Map<string,string>} slugs
 */
export async function emitRegistryModules(root, exportName, slugs) {
  const ui = resolve(root, 'packages/ui/src');
  const visitFile = (candidate) => {
    const rel = pathFromRoot(ui, candidate);
    if (!/^(?:components|internal)\/(?:[A-Za-z0-9_-]+\/)*[A-Za-z0-9_-]+\.(?:astro|ts|mjs|js|css)$/.test(rel)) {
      throw Error('Unsupported registry source path: ' + rel);
    }
    const component = rel.match(/^components\/([A-Za-z0-9_-]+)\.astro$/);
    const slug = component && slugs.get(component[1]);
    const pathname = slug ? slug + '.astro' : rel.startsWith('components/') ? rel.slice(11) : rel;
    return { path: 'packages/ui/src/' + rel, type: 'registry:file', target: 'src/components/tui/' + pathname };
  };
  /** @type {Map<string, ReturnType<typeof visitFile> & {content:string}>} */
  const seen = new Map();
  /** @param {string} path @param {string} source */
  async function visit(path, source) {
    if (seen.has(path)) return;
    const current = { ...visitFile(path), content: source };
    seen.set(path, current);
    const replacements = new Map();
    for (const [, , , specifier] of source.matchAll(imports)) {
      if (replacements.has(specifier)) continue;
      const raw = resolve(dirname(path), specifier);
      const options = /\.[a-z]+$/i.test(raw)
        ? [raw]
        : [raw + '.ts', raw + '.astro', raw + '.mjs', raw + '.js', raw + '.css'];
      let ok = false;
      for (const dependency of options) {
        const metadata = visitFile(dependency);
        let content;
        try {
          content = await readFile(dependency, 'utf8');
        } catch (error) {
          if (/** @type {NodeJS.ErrnoException} */ (error).code === 'ENOENT') continue;
          throw error;
        }
        let installed = posix.relative(posix.dirname(current.target), metadata.target);
        if (!installed.startsWith('.')) installed = './' + installed;
        replacements.set(specifier, installed);
        await visit(dependency, content);
        ok = true;
        break;
      }
      if (!ok) throw Error('Missing registry dependency ' + specifier + ' in ' + current.path);
    }
    current.content = source.replace(
      imports,
      (_all, prefix, quote, specifier) => prefix + quote + replacements.get(specifier) + quote,
    );
  }
  const path = resolve(ui, 'components', exportName + '.astro');
  await visit(path, await readFile(path, 'utf8'));
  const files = [...seen.values()];
  if (new Set(files.map((file) => file.target.toLowerCase())).size !== files.length)
    throw Error('Registry install path collision');
  return files;
}
