import { readFileSync } from 'node:fs';
const path = process.argv[2];
if (!path) throw Error('Supply the path of a canonical-format token JSON file.');
const tokens = JSON.parse(readFileSync(path, 'utf8'));
const get = (keys) =>
  keys.split('.').reduce((node, key) => (node && Object.hasOwn(node, key) ? node[key] : undefined), tokens);
function resolve(value, seen = new Set()) {
  if (typeof value !== 'string' || !/^\{[^}]+\}$/.test(value)) return value;
  const key = value.slice(1, -1);
  if (seen.has(key) || get(key) === undefined) throw Error('Unresolvable token alias: ' + key);
  return resolve(get(key), new Set([...seen, key]));
}
function validate(value) {
  if (value && typeof value === 'object')
    return Object.values(value).reduce((count, item) => count + validate(item), 0);
  resolve(value);
  return 1;
}
for (const layer of ['primitive', 'semantic', 'component'])
  if (!tokens[layer] || typeof tokens[layer] !== 'object') throw Error('Missing token layer ' + layer);
const count = validate(tokens);
for (const key of ['geometry.radius', 'semantic.radius.surface', 'component.widget.radius'])
  if (!/^0(?:px|rem|em|%)?$/.test(String(resolve(get(key))))) throw Error('Frame token is not square: ' + key);
for (const [keys, expected] of Object.entries({
  normal: '1px',
  region: '1.5px',
  workspace: '4px',
  workspaceRail: '1px',
  workspaceGap: '1px',
}))
  if (resolve(tokens.semantic.border?.[keys]) !== expected) throw Error('Unexpected frame dimension ' + keys);
for (const name of tokens.themes ?? [])
  for (const role of tokens.roles ?? [])
    if (!/^#(?:[a-f0-9]{3}|[a-f0-9]{6})$/i.test(tokens.palettes?.[name]?.[role]))
      throw Error('Invalid theme color ' + name + '/' + role);
if (!tokens.themes?.length || !tokens.roles?.length) throw Error('Empty theme contract.');
console.log(JSON.stringify({ validatedLeaves: count, themes: tokens.themes.length, layer: 'static' }));
