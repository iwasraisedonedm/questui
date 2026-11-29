import { lstatSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import {
  applicationStarters,
  serviceInventorySelectors,
  starterRoutePaths,
} from '../templates/application-catalog.mjs';
import { collectProfile } from './lib/infrastructure-css.mjs';
import { blocks } from '../packages/blocks/src/catalog.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const sourceComponents = new Set([
  'terminal-output',
  'command-palette',
  'staged-form',
  ...Object.values(serviceInventorySelectors),
]);
const knownBlocks = new Set(blocks.map((entry) => 'block/' + entry.slug));
const read = (path) => readFileSync(join(root, path), 'utf8');
const json = (value) => JSON.stringify(value, null, 2) + '\n';
const slug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const href = (path) => (path ? '/' + path + '/' : '/');
const sourceLayout = {
  'infrastructure-console': 'ConsoleLayout.astro',
  'ai-operations': 'Workspace.astro',
  'developer-workbench': 'Workbench.astro',
};

function scaffold(starter, lean = false) {
  for (const selector of starter.selectors)
    if (!knownBlocks.has(selector) && !(starter.kind === 'source' && sourceComponents.has(selector)))
      throw Error('Unknown starter selector: ' + selector);
  if (starter.kind === 'source') {
    const files = [
      'README.md',
      'package.json',
      'astro.config.mjs',
      'src/layouts/' + sourceLayout[starter.name],
      'src/pages/index.astro',
      'src/pages/' + starter.detail + '.astro',
    ];
    const result = new Map(files.map((path) => [path, read('templates/' + starter.name + '/' + path)]));
    if (starter.name === 'infrastructure-console') {
      for (const path of [
        'src/components/ServiceSettings.astro',
        'src/pages/services/index.astro',
        'src/pages/services/[service].astro',
      ])
        result.set(path, read('templates/infrastructure-console/' + path));
      const data = 'src/lib/service-inventory.ts';
      result.set(data, read('apps/docs/' + data));
      for (const filename of ['ServiceInventory.astro', 'ServiceDetails.astro']) {
        const source = read('apps/docs/src/components/flagships/' + filename);
        const packageImport = /import \{([^}]+)\} from 'astro-tui-components';/;
        if (!packageImport.test(source)) throw Error('Missing Service Inventory registry import in ' + filename);
        result.set(
          'src/components/services/' + filename,
          source.replace(packageImport, (_, names) =>
            names
              .split(',')
              .map((name) => {
                const component = name.trim();
                if (!Object.hasOwn(serviceInventorySelectors, component))
                  throw Error('Unknown Service Inventory registry component: ' + component);
                return `import ${component} from '../tui/${serviceInventorySelectors[component]}.astro';`;
              })
              .join('\n'),
          ),
        );
      }
      if (lean) {
        const folder = 'templates/infrastructure-console/';
        result.set('astro.config.mjs', read(folder + 'astro.lean.config.mjs'));
        result.set('src/layouts/ConsoleLayout.astro', read(folder + 'src/layouts/ConsoleLayoutLean.astro'));
        result.set('tui-css-profile.mjs', read(folder + 'tui-css-profile.mjs'));
        result.set('tui-css-profile.sha256', read(folder + 'tui-css-profile.sha256'));
        const styles = read('packages/ui/src/styles.css')
          .replace('@source "./components"', '@source "../components/tui"')
          .replace('@import "./components.css"', '@import "./tui-starter-lean-components.css"');
        result.set('src/styles/tui-starter-lean.css', styles);
        result.set(
          'src/styles/tui-starter-lean-components.css',
          collectProfile(read('packages/ui/src/components.css')),
        );
      }
    }
    return result;
  }
  const expected = starter.routes.map((route) => route.path);
  if (expected.length !== 2 || expected[0] !== '' || expected[1] !== starter.detail || !slug.test(expected[1]))
    throw Error('Invalid starter routes.');
  const shell = JSON.parse(read('templates/infrastructure-console/package.json'));
  const result = new Map([
    ['package.json', json({ ...shell, name: 'tui-' + starter.name })],
    ['astro.config.mjs', read('templates/infrastructure-console/astro.config.mjs')],
    [
      'tsconfig.json',
      json({ extends: 'astro/tsconfigs/strict', include: ['.astro/types.d.ts', '**/*'], exclude: ['dist'] }),
    ],
    ['src/layouts/StarterLayout.astro', read('templates/_shared/StarterLayout.astro')],
  ]);
  for (const route of starter.routes) {
    const label = route.path || 'index';
    const data = {
      title: route.title,
      notice: starter.notice,
      destinations: starter.routes.map((other) => ({
        label: other.label,
        href: href(other.path),
        current: route.path === other.path,
      })),
      props: route.blocks.map((block) => block.props),
    };
    const references = route.blocks.map(({ selector }, index) => {
      if (!knownBlocks.has(selector)) throw Error('Invalid page component selector: ' + selector);
      return 'import Block' + index + " from '../components/tui/blocks/" + selector.slice(6) + ".astro';";
    });
    const dataImports = references.map((reference) => reference.replace('import Block', 'import type Block'));
    const componentTypes = references.map((_, index) => 'ComponentProps<typeof Block' + index + '>');
    result.set(
      'src/data/' + label + '.ts',
      [
        "import type { ComponentProps } from 'astro/types';",
        ...dataImports,
        '',
        'export default ' + JSON.stringify(data, null, 2) + ' satisfies {',
        '  title:string; notice:string; destinations:{label:string;href:string;current:boolean}[];',
        '  props:[' + componentTypes.join(', ') + '];',
        '};',
        '',
      ].join('\n'),
    );
    result.set(
      'src/pages/' + label + '.astro',
      [
        '---',
        "import Layout from '../layouts/StarterLayout.astro';",
        "import data from '../data/" + label + ".ts';",
        ...references,
        '---',
        '<Layout title={data.title} notice={data.notice} destinations={data.destinations}>',
        ...references.map((_, index) => '  <Block' + index + ' {...data.props[' + index + ']} />'),
        '</Layout>',
        '',
      ].join('\n'),
    );
  }
  result.set(
    'README.md',
    [
      '# ' + starter.title,
      '',
      starter.description,
      '',
      starter.notice,
      '',
      'These two routes are caller-owned:',
      ...starter.routes.map((route) => '- ' + href(route.path) + ' — ' + route.title),
      '',
      'From the provider checkout, build the registry with pnpm build. Then review these commands',
      'using the generated folder as TARGET. Repeat with --apply after reviewing each diff.',
      '',
      ...starter.selectors.map(
        (selector) => '    pnpm tui add ' + selector + ' --target TARGET --registry apps/docs/dist/r --diff',
      ),
      '',
      'In TARGET, install the pinned dependencies, then run pnpm dev or pnpm build.',
      'Edit src/data to supply your own authorized inputs. No services or credentials are included.',
      '',
    ].join('\n'),
  );
  return result;
}

try {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: {
      out: { type: 'string' },
      apply: { type: 'boolean' },
      help: { type: 'boolean' },
      'lean-css': { type: 'boolean' },
    },
  });
  const [name, ...extra] = positionals;
  if (values.help) {
    console.log(
      'Usage: node scripts/scaffold-application-starter.mjs list | NAME --out NEW_DIRECTORY [--lean-css] [--apply]',
    );
  } else if (!name || name === 'list') {
    if (values.apply || values.out || values['lean-css'] || extra.length)
      throw Error('Listing is read-only and takes no output path.');
    console.log(
      json(
        applicationStarters.map(({ name, title, description, detail, additionalRoutes, selectors }) => ({
          name,
          title,
          description,
          routes: starterRoutePaths({ detail, additionalRoutes }),
          selectors,
        })),
      ),
    );
  } else {
    const starter = applicationStarters.find((entry) => entry.name === name);
    if (!starter || extra.length) throw Error('Choose an exact starter name. Run list to discover names.');
    if (!values.out) throw Error('Supply --out with a new output directory.');
    const out = resolve(values.out);
    if (values['lean-css'] && name !== 'infrastructure-console')
      throw Error('--lean-css is only available for the Infrastructure Console.');
    const files = scaffold(starter, values['lean-css']);
    if (values.apply) {
      // Exclusive directory creation is the write boundary; no existing directory,
      // file or symlink is replaced. Write only the trusted paths above.
      try {
        lstatSync(out);
        throw Error('Output already exists; nothing written.');
      } catch (error) {
        if (error.code !== 'ENOENT') throw error;
      }
      mkdirSync(out);
      for (const [path, body] of files) {
        const target = join(out, path);
        mkdirSync(dirname(target), { recursive: true });
        writeFileSync(target, body, { flag: 'wx' });
      }
    }
    console.log(
      json({
        starter: name,
        out,
        apply: !!values.apply,
        routes: starterRoutePaths(starter),
        selectors: starter.selectors,
        files: [...files.keys()],
      }),
    );
  }
} catch (error) {
  console.error('starter: ' + error.message);
  process.exitCode = 1;
}
