import { referenceButtonVariant } from '../lib/catalog/reference-button-variants.mjs';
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
      production: referenceButtonVariant(id) ?? null,
      registry: registry.map((slug) => '/r/' + slug + '.json'),
    })),
  });
}
