import { applicationStarters } from '../../../../templates/application-catalog.mjs';
import { pageVariants } from '../../../../templates/publication/catalog.mjs';
import { scaffoldProject } from '../../../../scripts/lib/scaffold-project.mjs';

const starters = new Map(applicationStarters.map((starter) => ['starter-' + starter.name, starter]));
const pages = new Map(pageVariants.map((page) => ['page-' + page.kind + '-' + page.variant, page]));
export const projectCodeNames = [...starters.keys(), ...pages.keys()];

/** @param {string} root @param {string} name @param {(selector: string) => Promise<{name:string, files:{target:string,content:string}[],registryDependencies?:string[]}>} registry */
export async function emitProjectCode(root, name, registry) {
  const page = pages.get(name);
  if (page) {
    const publication = starters.get('starter-publication');
    if (!publication) throw Error('Publication starter missing');
    const generated = scaffoldProject(publication, root);
    const configPath = 'src/components/publication/config.ts';
    const original = generated.get(configPath);
    const empty = 'const selectedLayouts: Record<string, string> = {};';
    if (!original || !original.includes(empty)) throw Error('Cannot find the native page configuration');
    return {
      name,
      extends: '/code/starter-publication.json',
      title: page.title,
      layout: page.variant,
      files: [{
        target: configPath,
        content: original.replace(empty, 'const selectedLayouts: Record<string, string> = ' + JSON.stringify({ [page.kind]: page.variant }) + ';'),
      }],
      route: page.route === '/home' ? '/' : page.route + '/',
    };
  }
  const starter = starters.get(name);
  if (!starter) throw Error('Unknown project resource');
  const files = scaffoldProject(starter, root);
  const visited = new Set();
  function put(path, content) {
    if (!/^[A-Za-z0-9_\[\]-]+(?:\/[A-Za-z0-9_\[\]-]+)*\.[a-z]+$/i.test(path)) throw Error('Unsupported project path ' + path);
    if (files.has(path) && files.get(path) !== content) throw Error('Conflicting project source: ' + path);
    files.set(path, content);
  }
  async function include(selector) {
    if (visited.has(selector)) return;
    visited.add(selector);
    const data = await registry(selector);
    if (data.name !== selector) throw Error('Unavailable project dependency: ' + selector);
    for (const dependency of data.registryDependencies ?? []) {
      if (!/^@questui\/[a-z0-9-]+$/.test(dependency)) throw Error('Project dependency is not native quesTUI');
      await include(dependency.slice('@questui/'.length));
    }
    for (const file of data.files) put(file.target, file.content);
  }
  await include('theme');
  for (const selector of starter.selectors) await include(selector.startsWith('block/') ? 'block-' + selector.slice(6) : selector);
  put('src/components/tui/TuiTheme.astro', [
    '---',
    "import '../../styles/tui-theme.css';",
    '---',
    '<div data-tui-contract data-tui-theme="tokyo-night-night"><slot /></div>',
    '',
  ].join('\n'));
  return {
    name,
    title: starter.title,
    route: '/',
    files: [...files].map(([target, content]) => ({ target, content })),
  };
}
