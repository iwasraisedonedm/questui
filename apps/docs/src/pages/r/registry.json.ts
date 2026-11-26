import { registryComponents } from '../../lib/registry-components';

export const prerender = true;

export function GET() {
  const items = [
    {
      name: 'theme',
      type: 'registry:item',
      title: 'Terminal theme',
      description: 'Tailwind CSS v4 theme tokens for TUI Components.',
      files: [{ path: 'packages/ui/src/theme.css', type: 'registry:file', target: 'src/styles/tui-theme.css' }],
    },
    ...registryComponents.map(({ name, exportName }) => ({
      name,
      type: 'registry:item',
      title: exportName,
      description: `Astro ${name} component from TUI Components.`,
      registryDependencies: ['@tui-components/theme'],
      files: [{
        path: `packages/ui/src/components/${exportName}.astro`,
        type: 'registry:file',
        target: `src/components/tui/${name}.astro`,
      }],
    })),
  ];

  return new Response(JSON.stringify({
    $schema: 'https://ui.shadcn.com/schema/registry.json',
    name: 'astro-tui-components',
    homepage: 'https://github.com/iwasraisedonedm/tui-components',
    items,
  }, null, 2), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}
