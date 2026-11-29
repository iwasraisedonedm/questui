import { createRequire } from 'node:module';

const require = createRequire(new URL('../../packages/ui/package.json', import.meta.url));

export function collectProfile(source) {
  const stylesheet = require('postcss').parse(source);
  const output = stylesheet.clone({ nodes: [] });
  function select(container, destination, insideLayer = false) {
    let next = false;
    for (const node of container.nodes) {
      if (node.type === 'comment') {
        if (node.text !== 'infrastructure:include') continue;
        if (next) throw node.error('Duplicate Infrastructure CSS ownership marker');
        next = true;
      } else if (next) {
        destination.append(node.clone());
        next = false;
      } else if (!insideLayer && node.type === 'atrule' && node.name === 'layer' && node.params === 'components') {
        const layer = node.clone({ nodes: [] });
        select(node, layer, true);
        if (layer.nodes.length) destination.append(layer);
      }
    }
    if (next) throw container.error('Infrastructure CSS marker must precede a rule');
  }
  select(stylesheet, output);
  if (!output.nodes.length) throw stylesheet.error('No authored Infrastructure CSS rules');
  return output.toString();
}
