import { blocks, blockDescriptor } from '../../lib/registry-blocks.mjs';
import { registryComponents } from '../../lib/registry-components';
import { registryStyles } from '../../lib/registry-styles';

import { emitWidget, widgetRecipes } from '../../lib/registry-widgets.mjs';
import { resolve } from 'node:path';

export const prerender = true;

export async function GET() {
  const names = new Map(registryComponents.map(({ name, exportName }) => [exportName, name]));
  const widgets = await Promise.all(
    widgetRecipes.map(async (widget) => {
      const manifest = await emitWidget(resolve(process.cwd(), '../../'), widget, names);
      return { ...manifest, files: manifest.files.map(({ content: _content, ...file }) => file) };
    }),
  );
  const items = [
    {
      name: 'theme',
      type: 'registry:item',
      title: 'Terminal theme',
      description: 'Tailwind CSS v4 theme tokens for TUI Components.',
      files: registryStyles,
    },
    ...registryComponents.map(({ name, exportName }) => ({
      name,
      type: 'registry:item',
      title: exportName,
      description: `Astro ${name} component from TUI Components.`,
      registryDependencies: ['@tui-components/theme'],
      files: [
        {
          path: `packages/ui/src/components/${exportName}.astro`,
          type: 'registry:file',
          target: `src/components/tui/${name}.astro`,
        },
      ],
    })),
    ...blocks.map(blockDescriptor),
    ...widgets,
  ];

  return new Response(
    JSON.stringify(
      {
        $schema: 'https://ui.shadcn.com/schema/registry.json',
        name: 'astro-tui-components',
        homepage: 'https://github.com/iwasraisedonedm/tui-components',
        items,
      },
      null,
      2,
    ),
    {
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
    },
  );
}
