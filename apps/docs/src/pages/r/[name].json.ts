import { emitElementsRecipe, elementsRecipes } from '../../lib/registry-elements.mjs';
import { emitChartGalleryRecipe, chartGalleryRecipes } from '../../lib/registry-chart-gallery.mjs';
import { emitTuiRsRecipe, tuiRsRecipes } from '../../lib/registry-tui-rs.mjs';
import { emitPromptuiRecipe, promptuiRecipes } from '../../lib/registry-promptui.mjs';
import { emitWebTUIRecipe, webtuiRecipes } from '../../lib/registry-webtui.mjs';
import { emitTermCNRecipe, termcnRecipes } from '../../lib/registry-termcn.mjs';
import { emitSrclRecipe, srclRecipes } from '../../lib/registry-srcl.mjs';
import { emitTuimorphicRecipe, tuimorphicRecipes } from '../../lib/registry-tuimorphic.mjs';
import { emitRatatuiRecipe, ratatuiRecipes } from '../../lib/registry-ratatui.mjs';
import { emitTextfoxRecipe, textfoxRecipes } from '../../lib/registry-textfox.mjs';
import { emitOpenTuiRecipe, openTuiRecipes } from '../../lib/registry-opentui.mjs';
import { emitBubbleTeaRecipe, bubbleTeaRecipes } from '../../lib/registry-bubble-tea.mjs';
import { emitPixelUiRecipe, pixelUiRecipes } from '../../lib/registry-pixel-ui.mjs';
import { blocks, blockDescriptor, emitBlockFiles } from '../../lib/registry-blocks.mjs';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { registryComponents } from '../../lib/registry-components';
import { registryStyles } from '../../lib/registry-styles';
import { emitWidget, widgetRecipes } from '../../lib/registry-widgets.mjs';
import { emitRegistryModules } from '../../lib/registry-dependencies.mjs';
import { emitReferenceVariant, variantRecipes } from '../../lib/registry-reference-variants.mjs';
import { emitIllustrationPlate, illustrationPlates } from '../../lib/registry-illustration-plates.mjs';

import { emitLipGlossRecipe, lipGlossRecipes } from '../../lib/registry-lip-gloss.mjs';
import { emitRockawayRecipe, rockawayRecipes } from '../../lib/registry-rockaway.mjs';
import { emitTextualRecipe, textualWidgets } from '../../lib/registry-textual.mjs';
import { emitTypeuiRecipe, terminalRecipes } from '../../lib/registry-typeui.mjs';

export const prerender = true;

export function getStaticPaths() {
  return [
    { params: { name: 'theme' } },
    ...blocks.map(({ name }) => ({ params: { name } })),
    ...widgetRecipes.map(({ name }) => ({ params: { name } })),
    ...lipGlossRecipes.map(({ resource: name }) => ({ params: { name } })),
    ...bubbleTeaRecipes.map(({ resource: name }) => ({ params: { name } })),
    ...pixelUiRecipes.map(({ resource: name }) => ({ params: { name } })),
    ...openTuiRecipes.map(({ resource: name }) => ({ params: { name } })),
    ...textfoxRecipes.map(({ resource: name }) => ({ params: { name } })),
    ...ratatuiRecipes.map(({ resource: name }) => ({ params: { name } })),
    ...tuimorphicRecipes.map(({ resource: name }) => ({ params: { name } })),
    ...srclRecipes.map(({ resource: name }) => ({ params: { name } })),
    ...termcnRecipes.map(({ resource: name }) => ({ params: { name } })),
    ...webtuiRecipes.map(({ resource: name }) => ({ params: { name } })),
    ...promptuiRecipes.map(({ resource: name }) => ({ params: { name } })),
    ...tuiRsRecipes.map(({ resource: name }) => ({ params: { name } })),
    ...chartGalleryRecipes.map(({ resource: name }) => ({ params: { name } })),
    ...elementsRecipes.map(({ resource: name }) => ({ params: { name } })),
    ...rockawayRecipes.map(({ resource: name }) => ({ params: { name } })),
    ...textualWidgets.map(({ resource: name }) => ({ params: { name } })),
    ...terminalRecipes.map(({ resource: name }) => ({ params: { name } })),
    ...variantRecipes.map(({ name }) => ({ params: { name } })),
    ...illustrationPlates.map(({ name }) => ({ params: { name } })),
    ...registryComponents.map(({ name }) => ({ params: { name } })),
  ];
}

export async function GET({ params }: { params: { name?: string } }) {
  const name = params.name;
  const lipGloss = lipGlossRecipes.find(({ resource }) => resource === name);
  if (lipGloss) {
    const names = new Map(registryComponents.map(({ name, exportName }) => [exportName, name]));
    const manifest = await emitLipGlossRecipe(resolve(process.cwd(), '../../'), lipGloss, names);
    return Response.json({ $schema: 'https://ui.shadcn.com/schema/registry-item.json', ...manifest });
  }
  const bubbleTea = bubbleTeaRecipes.find(({ resource }) => resource === name);
  if (bubbleTea) {
    const names = new Map(registryComponents.map(({ name, exportName }) => [exportName, name]));
    const manifest = await emitBubbleTeaRecipe(resolve(process.cwd(), '../../'), bubbleTea, names);
    return Response.json({ $schema: 'https://ui.shadcn.com/schema/registry-item.json', ...manifest });
  }
  const pixelUi = pixelUiRecipes.find(({ resource }) => resource === name);
  if (pixelUi) {
    const names = new Map(registryComponents.map(({ name, exportName }) => [exportName, name]));
    const manifest = await emitPixelUiRecipe(resolve(process.cwd(), '../../'), pixelUi, names);
    return Response.json({ $schema: 'https://ui.shadcn.com/schema/registry-item.json', ...manifest });
  }
  const openTui = openTuiRecipes.find(({ resource }) => resource === name);
  if (openTui) {
    const names = new Map(registryComponents.map(({ name, exportName }) => [exportName, name]));
    const manifest = await emitOpenTuiRecipe(resolve(process.cwd(), '../../'), openTui, names);
    return Response.json({ $schema: 'https://ui.shadcn.com/schema/registry-item.json', ...manifest });
  }
  const textfox = textfoxRecipes.find(({ resource }) => resource === name);
  if (textfox) {
    const names = new Map(registryComponents.map(({ name, exportName }) => [exportName, name]));
    const manifest = await emitTextfoxRecipe(resolve(process.cwd(), '../../'), textfox, names);
    return Response.json({ $schema: 'https://ui.shadcn.com/schema/registry-item.json', ...manifest });
  }
  const ratatui = ratatuiRecipes.find(({ resource }) => resource === name);
  if (ratatui) {
    const names = new Map(registryComponents.map(({ name, exportName }) => [exportName, name]));
    const manifest = await emitRatatuiRecipe(resolve(process.cwd(), '../../'), ratatui, names);
    return Response.json({ $schema: 'https://ui.shadcn.com/schema/registry-item.json', ...manifest });
  }
  const tuimorphic = tuimorphicRecipes.find(({ resource }) => resource === name);
  if (tuimorphic) {
    const names = new Map(registryComponents.map(({ name, exportName }) => [exportName, name]));
    const manifest = await emitTuimorphicRecipe(resolve(process.cwd(), '../../'), tuimorphic, names);
    return Response.json({ $schema: 'https://ui.shadcn.com/schema/registry-item.json', ...manifest });
  }
  const srcl = srclRecipes.find(({ resource }) => resource === name);
  if (srcl) {
    const names = new Map(registryComponents.map(({ name, exportName }) => [exportName, name]));
    const manifest = await emitSrclRecipe(resolve(process.cwd(), '../../'), srcl, names);
    return Response.json({ $schema: 'https://ui.shadcn.com/schema/registry-item.json', ...manifest });
  }
  const termcn = termcnRecipes.find(({ resource }) => resource === name);
  if (termcn) {
    const names = new Map(registryComponents.map(({ name, exportName }) => [exportName, name]));
    const manifest = await emitTermCNRecipe(resolve(process.cwd(), '../../'), termcn, names);
    return Response.json({ $schema: 'https://ui.shadcn.com/schema/registry-item.json', ...manifest });
  }
  const webtui = webtuiRecipes.find(({ resource }) => resource === name);
  if (webtui) {
    const names = new Map(registryComponents.map(({ name, exportName }) => [exportName, name]));
    const manifest = await emitWebTUIRecipe(resolve(process.cwd(), '../../'), webtui, names);
    return Response.json({ $schema: 'https://ui.shadcn.com/schema/registry-item.json', ...manifest });
  }
  const promptui = promptuiRecipes.find(({ resource }) => resource === name);
  if (promptui) {
    const names = new Map(registryComponents.map(({ name, exportName }) => [exportName, name]));
    const manifest = await emitPromptuiRecipe(resolve(process.cwd(), '../../'), promptui, names);
    return Response.json({ $schema: 'https://ui.shadcn.com/schema/registry-item.json', ...manifest });
  }
  const tuiRs = tuiRsRecipes.find(({ resource }) => resource === name);
  if (tuiRs) {
    const names = new Map(registryComponents.map(({ name, exportName }) => [exportName, name]));
    const manifest = await emitTuiRsRecipe(resolve(process.cwd(), '../../'), tuiRs, names);
    return Response.json({ $schema: 'https://ui.shadcn.com/schema/registry-item.json', ...manifest });
  }
  const chartGallery = chartGalleryRecipes.find(({ resource }) => resource === name);
  if (chartGallery) {
    const names = new Map(registryComponents.map(({ name, exportName }) => [exportName, name]));
    const manifest = await emitChartGalleryRecipe(resolve(process.cwd(), '../../'), chartGallery, names);
    return Response.json({ $schema: 'https://ui.shadcn.com/schema/registry-item.json', ...manifest });
  }
  const elements = elementsRecipes.find(({ resource }) => resource === name);
  if (elements) {
    const names = new Map(registryComponents.map(({ name, exportName }) => [exportName, name]));
    const manifest = await emitElementsRecipe(resolve(process.cwd(), '../../'), elements, names);
    return Response.json({ $schema: 'https://ui.shadcn.com/schema/registry-item.json', ...manifest });
  }
  const rockaway = rockawayRecipes.find(({ resource }) => resource === name);
  if (rockaway) {
    const names = new Map(registryComponents.map(({ name, exportName }) => [exportName, name]));
    const manifest = await emitRockawayRecipe(resolve(process.cwd(), '../../'), rockaway, names);
    return Response.json({ $schema: 'https://ui.shadcn.com/schema/registry-item.json', ...manifest });
  }
  const textual = textualWidgets.find(({ resource }) => resource === name);
  if (textual) {
    const names = new Map(registryComponents.map(({ name, exportName }) => [exportName, name]));
    const manifest = await emitTextualRecipe(resolve(process.cwd(), '../../'), textual, names);
    return Response.json({ $schema: 'https://ui.shadcn.com/schema/registry-item.json', ...manifest });
  }
  const terminal = terminalRecipes.find(({ resource }) => resource === name);
  if (terminal) {
    const names = new Map(registryComponents.map(({ name, exportName }) => [exportName, name]));
    const manifest = await emitTypeuiRecipe(resolve(process.cwd(), '../../'), terminal, names);
    return Response.json({ $schema: 'https://ui.shadcn.com/schema/registry-item.json', ...manifest });
  }
  const isTheme = name === 'theme';
  const component = registryComponents.find((entry) => entry.name === name);
  const widget = widgetRecipes.find((entry) => entry.name === name);
  const variant = variantRecipes.find((entry) => entry.name === name);
  const plate = illustrationPlates.find((entry) => entry.name === name);
  if (plate) {
    const names = new Map(registryComponents.map(({ name, exportName }) => [exportName, name]));
    const manifest = await emitIllustrationPlate(resolve(process.cwd(), '../../'), plate, names);
    return Response.json({ $schema: 'https://ui.shadcn.com/schema/registry-item.json', ...manifest });
  }
  if (variant) {
    const names = new Map(registryComponents.map(({ name, exportName }) => [exportName, name]));
    const manifest = await emitReferenceVariant(resolve(process.cwd(), '../../'), variant, names);
    return Response.json({ $schema: 'https://ui.shadcn.com/schema/registry-item.json', ...manifest });
  }
  if (widget) {
    const names = new Map(registryComponents.map(({ name, exportName }) => [exportName, name]));
    const manifest = await emitWidget(resolve(process.cwd(), '../../'), widget, names);
    return Response.json({ $schema: 'https://ui.shadcn.com/schema/registry-item.json', ...manifest });
  }
  const block = blocks.find((entry) => entry.name === name);
  if (block) {
    const names = new Map(registryComponents.map(({ name, exportName }) => [exportName, name]));
    const files = await emitBlockFiles(resolve(process.cwd(), '../../'), block, names);
    return Response.json({
      $schema: 'https://ui.shadcn.com/schema/registry-item.json',
      ...blockDescriptor(block),
      files,
    });
  }
  const title = isTheme ? 'Terminal theme' : component?.exportName;
  if (!name || !title) {
    return new Response('Registry item not found', { status: 404 });
  }

  const repo = resolve(process.cwd(), '../../');
  const files = isTheme
    ? await Promise.all(
        registryStyles.map(async (file) => {
          const css = await readFile(resolve(repo, file.path), 'utf8');
          return {
            ...file,
            content:
              file === registryStyles[0] ? css.replace('@source "./components";', '@source "../components/tui";') : css,
          };
        }),
      )
    : await emitRegistryModules(
        repo,
        title,
        new Map(registryComponents.map(({ name, exportName }) => [exportName, name])),
      );
  return new Response(
    JSON.stringify(
      {
        $schema: 'https://ui.shadcn.com/schema/registry-item.json',
        name,
        type: 'registry:item',
        title,
        description: isTheme
          ? 'Tailwind CSS v4 theme tokens for terminal-inspired components.'
          : `Astro ${name} component from quesTUI.`,
        ...(isTheme ? {} : { registryDependencies: ['@questui/theme'] }),
        files,
      },
      null,
      2,
    ),
    {
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
    },
  );
}
