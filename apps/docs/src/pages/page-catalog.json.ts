import { pageGroups, pageVariants } from '../../../../templates/publication/catalog.mjs';

export const prerender = true;
export function GET() {
  return Response.json({
    version: 1,
    preview: '/pages/',
    starter: 'publication',
    count: pageVariants.length,
    pages: pageGroups,
  });
}
