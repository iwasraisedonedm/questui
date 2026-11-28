import { applicationStarters, starterRoutePaths } from '../../../../templates/application-catalog.mjs';
export const prerender = true;

export function GET() {
  return Response.json({
    version: 1,
    package: 'astro-tui-components',
    count: applicationStarters.length,
    starters: applicationStarters.map((starter) => ({
      name: starter.name,
      title: starter.title,
      description: starter.description,
      routes: starterRoutePaths(starter),
      selectors: starter.selectors,
      guide: '/starters/',
    })),
  });
}
