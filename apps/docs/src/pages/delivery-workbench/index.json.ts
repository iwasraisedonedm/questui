import { deliveryPresets } from '../../../../../packages/blocks/src/reference-variants/delivery-presets.mjs';

export const prerender = true;
export function GET() {
  return Response.json({
    version:1,
    views:deliveryPresets.map(p=>({
      id:p.id,
      view:p.deliveryLayout,
      title:p.title,
      preview:'/delivery-workbench/'+p.deliveryLayout+'/',
      registry:'/r/variant-'+p.id+'.json',
      screenshot:'/catalog-visuals/delivery-workbench/'+p.deliveryLayout+'.webp',
    })),
  });
}
