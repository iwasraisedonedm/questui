import { families } from '../lib/catalog/reference-variants.mjs';
import { referenceVariantRegistry } from '../lib/registry-reference-variants.mjs';

export const prerender = true;

export function GET() {
  return Response.json({version: 1, families: families.map(family => ({
    ...family,
    variants: family.variants.map(variant => ({...variant, preview: '/reference-variants/#' + variant.id, screenshot: '/catalog-visuals/reference-variants/' + variant.id + '.webp', install: referenceVariantRegistry(variant.id)})),
  }))});
}
