import { referencePatternResource } from '../lib/registry-reference-variants.mjs';
import { referenceProduction } from '../lib/catalog/reference-production.mjs';
import { patterns, patternAssetRoot } from '../lib/catalog/reference-patterns.mjs';

export const prerender = true;

export function GET() {
  return Response.json({
    version: 1,
    patterns: patterns.map(({id, registry, ...pattern}) => ({
      id,
      ...pattern,
      preview: '/reference-patterns/#' + id,
      screenshot: patternAssetRoot + id + '.webp',
      production: referenceProduction(id) ?? null,
      resource: referencePatternResource(id),
      registry: registry.map((slug) => '/r/' + slug + '.json'),
    })),
  });
}
