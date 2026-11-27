import { blocks, categories } from '../../../../packages/blocks/src/catalog.mjs';
export const prerender = true;

export function GET() {
  return Response.json({
    version: 1,
    package: 'astro-tui-components',
    count: blocks.length,
    categories,
    blocks: blocks.map(({ name, slug, title, description, category, input, route }) => ({
      name,
      slug,
      title,
      description,
      category,
      input,
      route,
      registryUrl: '/r/' + name + '.json',
    })),
  });
}
