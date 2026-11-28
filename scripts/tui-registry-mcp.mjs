import { parseArgs } from 'node:util';
import { readRegistry, searchRegistry, inspectRegistry } from './lib/registry-discovery.mjs';
import { applicationStarters, starterRoutePaths } from '../templates/application-catalog.mjs';

const preferredVersion = '2025-11-25';
const supported = new Set([preferredVersion, '2025-06-18']);
const serverInfo = { name: 'tui-registry', version: '1.0.0' };
const kinds = ['block', 'component', 'theme'];
const annotation = { readOnlyHint: true, openWorldHint: false };
const schema = (properties, required = []) => ({ type: 'object', properties, required, additionalProperties: false });
const tools = [
  {
    name: 'tui_registry_search',
    description: 'Search names, descriptions and categories in the built local TUI registry.',
    inputSchema: schema({
      query: { type: 'string', maxLength: 200 },
      kind: { type: 'string', enum: kinds },
      limit: { type: 'integer', minimum: 1, maximum: 50 },
      offset: { type: 'integer', minimum: 0, maximum: 5000 },
    }),
    annotations: annotation,
  },
  {
    name: 'tui_registry_inspect',
    description: 'Describe one local item, its dependencies and managed paths. Does not return or install source.',
    inputSchema: schema({ name: { type: 'string', maxLength: 100 } }, ['name']),
    annotations: annotation,
  },
  {
    name: 'tui_starter_list',
    description: 'List the ten offline Astro application starters and their entry routes.',
    inputSchema: schema({}),
    annotations: annotation,
  },
  {
    name: 'tui_starter_inspect',
    description: 'Inspect a named starter and its local registry selectors. Does not scaffold an app.',
    inputSchema: schema({ name: { type: 'string', maxLength: 100 } }, ['name']),
    annotations: annotation,
  },
];
const scope = Object.freeze({ source: 'built local TUI registry', mode: 'read-only' });
const object = (x) => x !== null && typeof x === 'object' && !Array.isArray(x);
const starterInfo = ({ name, title, description, detail, additionalRoutes }) => ({
  name,
  title,
  description,
  routes: starterRoutePaths({ detail, additionalRoutes }),
});
const response = (id, result) => ({ jsonrpc: '2.0', id, result });
const error = (id, code, message) => ({ jsonrpc: '2.0', id, error: { code, message } });
const send = (message) => {
  if (message) process.stdout.write(JSON.stringify(message) + '\n');
};

function validate(input, definition) {
  if (!object(input)) throw Error('Arguments must be an object.');
  const { properties, required } = definition.inputSchema;
  if (required.some((key) => !Object.hasOwn(input, key))) throw Error('Missing required arguments.');
  for (const [key, value] of Object.entries(input)) {
    if (!Object.hasOwn(properties, key)) throw Error('Unknown argument: ' + key);
    const rule = properties[key];
    if (
      rule.type === 'string' &&
      (typeof value !== 'string' ||
        (rule.maxLength !== undefined && value.length > rule.maxLength) ||
        (rule.enum && !rule.enum.includes(value)))
    )
      throw Error('Invalid argument: ' + key);
    if (rule.type === 'integer' && (!Number.isInteger(value) || value < rule.minimum || value > rule.maximum))
      throw Error('Invalid argument: ' + key);
  }
}
function callTool(registry, definition, args) {
  validate(args, definition);
  switch (definition.name) {
    case 'tui_registry_search':
      return {
        ...scope,
        ...searchRegistry(registry, {
          query: args.query,
          kind: args.kind,
          limit: args.limit ?? 20,
          offset: args.offset,
        }),
      };
    case 'tui_registry_inspect':
      return { ...scope, ...inspectRegistry(registry, args.name) };
    case 'tui_starter_list':
      return { ...scope, items: applicationStarters.map(starterInfo) };
    case 'tui_starter_inspect': {
      const item = applicationStarters.find((starter) => starter.name === args.name);
      if (!item) throw Error('Unknown starter. Call tui_starter_list first.');
      return { ...scope, ...starterInfo(item), selectors: item.selectors };
    }
    default:
      throw Error('Unknown tool.');
  }
}

function protocol(registry) {
  let phase = 'new';
  return (message) => {
    if (!object(message) || message.jsonrpc !== '2.0' || typeof message.method !== 'string')
      return error(null, -32600, 'Invalid request');
    const notification = !Object.hasOwn(message, 'id');
    const id = notification ? null : message.id;
    if (!notification && typeof id !== 'string' && (!Number.isFinite(id) || typeof id !== 'number'))
      return error(null, -32600, 'Invalid request ID');
    const params = message.params;
    if (notification) {
      if (message.method === 'notifications/initialized' && phase === 'initializing') phase = 'ready';
      return;
    }
    if (message.method === 'initialize') {
      if (phase !== 'new') return error(id, -32600, 'Already initialized');
      if (
        !object(params) ||
        typeof params.protocolVersion !== 'string' ||
        !object(params.clientInfo) ||
        !object(params.capabilities)
      )
        return error(id, -32602, 'Invalid initialization');
      const protocolVersion = supported.has(params.protocolVersion) ? params.protocolVersion : preferredVersion;
      phase = 'initializing';
      return response(id, {
        protocolVersion,
        capabilities: { tools: {} },
        serverInfo,
        instructions:
          'Discover and inspect local registry metadata. This server never writes, installs, executes commands or makes network requests.',
      });
    }
    if (message.method === 'ping') return response(id, {});
    if (phase !== 'ready') return error(id, -32002, 'Server not initialized');
    if (message.method === 'tools/list') return response(id, { tools });
    if (message.method === 'tools/call') {
      if (!object(params) || typeof params.name !== 'string') return error(id, -32602, 'Invalid tool call');
      const definition = tools.find((tool) => tool.name === params.name);
      if (!definition) return error(id, -32602, 'Unknown tool');
      try {
        const structuredContent = callTool(
          registry,
          definition,
          params.arguments === undefined ? {} : params.arguments,
        );
        return response(id, {
          content: [{ type: 'text', text: JSON.stringify(structuredContent) }],
          structuredContent,
        });
      } catch (problem) {
        return response(id, {
          isError: true,
          content: [
            {
              type: 'text',
              text: problem.code ? 'Local registry entry unavailable. Verify the built registry.' : problem.message,
            },
          ],
        });
      }
    }
    return error(id, -32601, 'Method not found');
  };
}

async function serve(registry) {
  const handle = protocol(registry);
  const maxLine = 64 * 1024;
  let line = '',
    oversized = false;
  process.stdin.setEncoding('utf8');
  for await (const chunk of process.stdin) {
    const fragments = chunk.split('\n');
    for (let i = 0; i < fragments.length; i++) {
      const fragment = fragments[i];
      if (!oversized && line.length + fragment.length <= maxLine) line += fragment;
      else {
        line = '';
        oversized = true;
      }
      if (i === fragments.length - 1) continue;
      if (oversized) send(error(null, -32700, 'Message too large'));
      else if (line.trim()) {
        let parsed,
          valid = true;
        try {
          parsed = JSON.parse(line);
        } catch {
          valid = false;
        }
        send(valid ? handle(parsed) : error(null, -32700, 'Parse error'));
      }
      line = '';
      oversized = false;
    }
  }
}

try {
  const { values } = parseArgs({ options: { registry: { type: 'string' } } });
  await serve(readRegistry(values.registry));
} catch (problem) {
  console.error('tui-registry-mcp: ' + problem.message);
  process.exitCode = 1;
}
