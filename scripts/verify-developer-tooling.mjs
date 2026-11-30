import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { blocks } from '../packages/blocks/src/catalog.mjs';
import { applicationStarters } from '../templates/application-catalog.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const dist = join(root, 'apps/docs/dist');
const registry = join(dist, 'r');
const cli = join(root, 'scripts/tui-workflow.mjs');
const bridge = join(root, 'scripts/tui-registry-mcp.mjs');
const temp = mkdtempSync(join(tmpdir(), 'tui-developer-tooling-'));
const run = (script, args, { input, status = 0 } = {}) => {
  const result = spawnSync(process.execPath, [script, ...args], {
    cwd: root,
    encoding: 'utf8',
    input,
    timeout: 15_000,
    maxBuffer: 4_000_000,
  });
  assert.equal(result.error, undefined, result.error?.message);
  assert.equal(result.status, status, result.stderr + '\n' + result.stdout);
  return result;
};
const readJson = (path) => JSON.parse(readFileSync(path, 'utf8'));
const expected = readJson(join(registry, 'registry.json')).items;
const blockCatalog = readJson(join(dist, 'block-catalog.json'));
const starterCatalog = readJson(join(dist, 'starter-catalog.json'));
assert.equal(blockCatalog.count, blocks.length);
assert.deepEqual(
  blockCatalog.blocks.map(({ name, route }) => [name, route]),
  blocks.map(({ name, route }) => [name, route]),
);
assert.equal(starterCatalog.count, applicationStarters.length);
assert.deepEqual(
  starterCatalog.starters.map(({ name, selectors }) => [name, selectors]),
  applicationStarters.map(({ name, selectors }) => [name, selectors]),
);
const infrastructure = starterCatalog.starters.find(({ name }) => name === 'infrastructure-console');
assert.deepEqual(infrastructure.routes, ['/', '/incidents/', '/services/']);
for (const entry of applicationStarters) {
  for (const selector of entry.selectors)
    assert.ok(
      expected.some((item) => item.name === selector.replace(/^block\//, 'block-')),
      selector,
    );
}
const llms = readFileSync(join(dist, 'llms.txt'), 'utf8');
const llmsLinks = [...llms.matchAll(/\]\(([^)]+)\)/g)].map(([, href]) => href);
for (const page of [
  '/component-catalog.json',
  '/block-catalog.json',
  '/starter-catalog.json',
  '/ui-catalog.json',
  '/catalog/',
  '/r/registry.json',
  '/widgets/',
  '/docs/components/AI-CODING-GUIDE.md',
])
  assert.equal(
    llmsLinks.filter((href) => href === page || (href.startsWith('https://') && href.endsWith(page))).length,
    1,
    page,
  );

const planned = join(temp, 'new-starter');
const output = (args, options) => run(cli, args, options).stdout;
const listed = JSON.parse(output(['starter', 'list']));
assert.equal(listed.length, applicationStarters.length);
assert.deepEqual(listed.find(({ name }) => name === infrastructure.name).routes, infrastructure.routes);
assert.match(output(['starter', 'create', 'analytics-platform', '--out', planned]), /"apply": false/);
assert(!existsSync(planned));
assert.match(output(['starter', 'create', 'analytics-platform', '--out', planned, '--apply']), /"apply": true/);
assert(existsSync(join(planned, 'src/pages/quality.astro')));
assert.match(
  run(cli, ['starter', 'create', 'analytics-platform', '--out', planned, '--apply'], { status: 1 }).stderr,
  /already exists/,
);
assert.match(
  run(cli, ['starter', 'create', 'analytics-platform', '--out', planned, '--apply', '--dry-run'], { status: 1 }).stderr,
  /not both/,
);
const naturalSearch = JSON.parse(output(['search', 'command palette', '--registry', registry]));
assert.ok(naturalSearch.items.some(({ name }) => name === 'command-palette'));
const widgetSearch = JSON.parse(output(['search', 'trace waterfall', '--registry', registry]));
assert.ok(widgetSearch.items.some(({ name }) => name === 'widget-trace-waterfall'));

const inspected = JSON.parse(output(['inspect', 'block/service-health', '--registry', registry]));
assert.deepEqual(inspected.dependencies, ['@questui/theme']);
assert.equal(inspected.docsUrl, '/blocks/service-health/');

const rpc = (id, method, params) => ({ jsonrpc: '2.0', id, method, ...(params === undefined ? {} : { params }) });
const call = (id, name, args) => rpc(id, 'tools/call', { name, arguments: args });
const init = (id) =>
  rpc(id, 'initialize', {
    protocolVersion: '2025-11-25',
    capabilities: {},
    clientInfo: { name: 'tui-test-client', version: '1' },
  });
const ready = { jsonrpc: '2.0', method: 'notifications/initialized' };
const transcript = [
  rpc(0, 'tools/list'),
  init(1),
  ready,
  rpc(2, 'tools/list'),
  rpc(3, 'ping'),
  call(4, 'tui_registry_search', { kind: 'block', query: 'Infrastructure & DevOps', limit: 3, offset: 2 }),
  call(5, 'tui_registry_inspect', { name: 'block/service-health' }),
  call(6, 'tui_starter_list', {}),
  call(7, 'tui_starter_inspect', { name: 'analytics-platform' }),
  call(8, 'tui_registry_inspect', { name: '../outside' }),
  call(9, 'tui_registry_search', { limit: 51 }),
  call(10, 'tui_registry_search', { registry: '/unrelated' }),
  call(11, 'tui_starter_create', { name: 'analytics-platform' }),
  rpc(12, 'resources/list'),
];
const input =
  transcript.map((value) => JSON.stringify(value)).join('\n') +
  '\n{broken\n' +
  'x'.repeat(66000) +
  '\n' +
  JSON.stringify(rpc(13, 'ping')) +
  '\n';
const result = run(bridge, ['--registry', registry], { input });
assert.equal(result.stderr, '');
const messages = result.stdout
  .trim()
  .split('\n')
  .map((line) => JSON.parse(line));
const replies = new Map(messages.filter((message) => message.id !== null).map((message) => [message.id, message]));
assert.equal(replies.size, 14, 'unexpected notification response or missing response');
assert.equal(replies.get(0).error.code, -32002);
assert.equal(replies.get(1).result.protocolVersion, '2025-11-25');
const compatibility = init(1);
compatibility.params.protocolVersion = '2025-06-18';
const older = run(bridge, ['--registry', registry], {
  input:
    [compatibility, ready, call(2, 'tui_registry_inspect', { name: 'theme' })]
      .map((value) => JSON.stringify(value))
      .join('\n') + '\n',
});
const [olderInit, olderTool] = older.stdout
  .trim()
  .split('\n')
  .map((line) => JSON.parse(line));
assert.equal(olderInit.result.protocolVersion, '2025-06-18');
assert.equal(olderTool.result.structuredContent.name, 'theme');
assert.deepEqual(replies.get(3).result, {});
assert.equal(replies.get(2).result.tools.length, 4);
assert.ok(replies.get(2).result.tools.every((tool) => tool.annotations.readOnlyHint));
const found = replies.get(4).result.structuredContent;
assert.equal(found.count, 10);
assert.equal(found.nextOffset, 5);
assert.equal(found.items.length, 3);
const got = replies.get(5).result.structuredContent;
for (const key of ['name', 'dependencies', 'files', 'docsUrl']) assert.deepEqual(got[key], inspected[key]);
assert.equal(replies.get(6).result.structuredContent.items.length, applicationStarters.length);
assert.deepEqual(
  replies.get(6).result.structuredContent.items.find(({ name }) => name === infrastructure.name).routes,
  infrastructure.routes,
);
assert.deepEqual(replies.get(7).result.structuredContent.routes, ['/', '/quality/']);
for (const id of [8, 9, 10]) assert.equal(replies.get(id).result.isError, true);
assert.equal(replies.get(11).error.code, -32602);
assert.equal(replies.get(12).error.code, -32601);
assert.deepEqual(replies.get(13).result, {});
assert.deepEqual(
  messages.filter((message) => message.id === null).map((message) => message.error.code),
  [-32700, -32700],
);

const guarded = join(temp, 'blocked-registry');
const linkMarker = join(temp, 'marker.json');
writeFileSync(linkMarker, '{"untouched":true}');
mkdirSync(guarded);
symlinkSync(linkMarker, join(guarded, 'registry.json'));
assert.match(run(bridge, ['--registry', guarded], { status: 1 }).stderr, /Registry file must not be a symbolic link/);
assert.equal(readFileSync(linkMarker, 'utf8'), '{"untouched":true}');
console.log(
  `Developer tooling: ${blocks.length} blocks, ${applicationStarters.length} starters, CLI create/inspect, read-only MCP handshake and four tools, no-write and invalid input checks passed.`,
);
