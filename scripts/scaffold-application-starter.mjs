import { lstatSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { applicationStarters, starterRoutePaths } from '../templates/application-catalog.mjs';
import { scaffoldProject } from './lib/scaffold-project.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const json = (value) => JSON.stringify(value, null, 2) + '\n';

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
    const files = scaffoldProject(starter, root, values['lean-css']);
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
