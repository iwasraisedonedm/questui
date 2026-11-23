const components = [
  'alert', 'badge', 'button', 'card', 'checkbox',
  'input', 'progress', 'separator', 'spinner', 'textarea',
];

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
    ...components.map((name) => ({
      name,
      type: 'registry:item',
      title: name.charAt(0).toUpperCase() + name.slice(1),
      description: `Astro ${name} component from TUI Components.`,
      registryDependencies: ['@tui-components/theme'],
      files: [{
        path: `packages/ui/src/components/${name.charAt(0).toUpperCase() + name.slice(1)}.astro`,
        type: 'registry:file',
        target: `src/components/tui/${name}.astro`,
      }],
    })),
  ];

  return new Response(JSON.stringify({
    $schema: 'https://ui.shadcn.com/schema/registry.json',
    name: 'tui-components',
    homepage: 'https://github.com/iwasraisedonedm/tui-components',
    items,
  }, null, 2), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}
