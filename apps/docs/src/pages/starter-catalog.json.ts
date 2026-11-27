import { applicationStarters } from '../../../../templates/application-catalog.mjs';
export const prerender = true;

export function GET() {
  return Response.json({
    version: 1,
    package: 'astro-tui-components',
    count: applicationStarters.length,
    starters: applicationStarters.map(({ name, title, description, detail, selectors }) => ({
      name,
      title,
      description,
      routes: ['/', '/' + detail + '/'],
      selectors,
      guide: '/starters/',
    })),
  });
}
