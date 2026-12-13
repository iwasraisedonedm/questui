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
import { blocks, blockDescriptor } from '../../lib/registry-blocks.mjs';
import { registryComponents } from '../../lib/registry-components';
import { registryStyles } from '../../lib/registry-styles';
import { emitReferenceVariant, variantRecipes } from '../../lib/registry-reference-variants.mjs';
import { illustrationPlates, illustrationPlateDescriptor } from '../../lib/registry-illustration-plates.mjs';

import { indexWidget, widgetRecipes } from '../../lib/registry-widgets.mjs';
import { resolve } from 'node:path';

import { emitLipGlossRecipe, lipGlossRecipes } from '../../lib/registry-lip-gloss.mjs';
import { emitRockawayRecipe, rockawayRecipes } from '../../lib/registry-rockaway.mjs';
import { emitTextualRecipe, textualWidgets } from '../../lib/registry-textual.mjs';
import { emitTypeuiRecipe, terminalRecipes } from '../../lib/registry-typeui.mjs';

export const prerender = true;

export async function GET() {
  const names = new Map(registryComponents.map(({ name, exportName }) => [exportName, name]));
  const root = resolve(process.cwd(), '../../');
  const widgets = await Promise.all(widgetRecipes.map((widget) => indexWidget(root, widget, names)));
  const variants = await Promise.all(variantRecipes.map(async (recipe) => {
    const item = await emitReferenceVariant(root, recipe, names);
    return { ...item, files: item.files.map(({ content: _content, ...file }) => file) };
  }));
  const terminal = await Promise.all(terminalRecipes.map(async (recipe) => {
    const item = await emitTypeuiRecipe(root, recipe, names);
    return { ...item, files: item.files.map(({ content: _content, ...file }) => file) };
  }));
  const textual = await Promise.all(textualWidgets.map(async (recipe) => {
    const item = await emitTextualRecipe(root, recipe, names);
    return { ...item, files: item.files.map(({ content: _content, ...file }) => file) };
  }));
  const rockaway = await Promise.all(rockawayRecipes.map(async (recipe) => {
    const item = await emitRockawayRecipe(root, recipe, names);
    return { ...item, files: item.files.map(({ content: _content, ...file }) => file) };
  }));
  const lipGloss = await Promise.all(lipGlossRecipes.map(async (recipe) => {
    const item = await emitLipGlossRecipe(root, recipe, names);
    return { ...item, files: item.files.map(({ content: _content, ...file }) => file) };
  }));
  const bubbleTea = await Promise.all(bubbleTeaRecipes.map(async (recipe) => {
    const item = await emitBubbleTeaRecipe(root, recipe, names);
    return { ...item, files: item.files.map(({ content: _content, ...file }) => file) };
  }));
  const pixelUi = await Promise.all(pixelUiRecipes.map(async (recipe) => {
    const item = await emitPixelUiRecipe(root, recipe, names);
    return { ...item, files: item.files.map(({ content: _content, ...file }) => file) };
  }));
  const openTui = await Promise.all(openTuiRecipes.map(async (recipe) => {
    const item = await emitOpenTuiRecipe(root, recipe, names);
    return { ...item, files: item.files.map(({ content: _content, ...file }) => file) };
  }));
  const textfox = await Promise.all(textfoxRecipes.map(async (recipe) => {
    const item = await emitTextfoxRecipe(root, recipe, names);
    return { ...item, files: item.files.map(({ content: _content, ...file }) => file) };
  }));
  const ratatui = await Promise.all(ratatuiRecipes.map(async (recipe) => {
    const item = await emitRatatuiRecipe(root, recipe, names);
    return { ...item, files: item.files.map(({ content: _content, ...file }) => file) };
  }));
  const tuimorphic = await Promise.all(tuimorphicRecipes.map(async (recipe) => {
    const item = await emitTuimorphicRecipe(root, recipe, names);
    return { ...item, files: item.files.map(({ content: _content, ...file }) => file) };
  }));
  const srcl = await Promise.all(srclRecipes.map(async (recipe) => {
    const item = await emitSrclRecipe(root, recipe, names);
    return { ...item, files: item.files.map(({ content: _content, ...file }) => file) };
  }));
  const termcn = await Promise.all(termcnRecipes.map(async (recipe) => {
    const item = await emitTermCNRecipe(root, recipe, names);
    return { ...item, files: item.files.map(({ content: _content, ...file }) => file) };
  }));
  const webtui = await Promise.all(webtuiRecipes.map(async (recipe) => {
    const item = await emitWebTUIRecipe(root, recipe, names);
    return { ...item, files: item.files.map(({ content: _content, ...file }) => file) };
  }));
  const promptui = await Promise.all(promptuiRecipes.map(async (recipe) => {
    const item = await emitPromptuiRecipe(root, recipe, names);
    return { ...item, files: item.files.map(({ content: _content, ...file }) => file) };
  }));
  const tuiRs = await Promise.all(tuiRsRecipes.map(async (recipe) => {
    const item = await emitTuiRsRecipe(root, recipe, names);
    return { ...item, files: item.files.map(({ content: _content, ...file }) => file) };
  }));
  const chartGallery = await Promise.all(chartGalleryRecipes.map(async (recipe) => {
    const item = await emitChartGalleryRecipe(root, recipe, names);
    return { ...item, files: item.files.map(({ content: _content, ...file }) => file) };
  }));
  const elements = await Promise.all(elementsRecipes.map(async (recipe) => {
    const item = await emitElementsRecipe(root, recipe, names);
    return { ...item, files: item.files.map(({ content: _content, ...file }) => file) };
  }));
  const items = [
    {
      name: 'theme',
      type: 'registry:item',
      title: 'Terminal theme',
      description: 'Tailwind CSS v4 theme tokens for quesTUI.',
      files: registryStyles,
    },
    ...registryComponents.map(({ name, exportName }) => ({
      name,
      type: 'registry:item',
      title: exportName,
      description: `Astro ${name} component from quesTUI.`,
      registryDependencies: ['@questui/theme'],
      files: [
        {
          path: `packages/ui/src/components/${exportName}.astro`,
          type: 'registry:file',
          target: `src/components/tui/${name}.astro`,
        },
      ],
    })),
    ...blocks.map(blockDescriptor),
    ...variants,
    ...terminal,
    ...textual,
    ...rockaway,
    ...lipGloss,
    ...bubbleTea,
    ...pixelUi,
    ...openTui,
    ...textfox,
    ...ratatui,
    ...tuimorphic,
    ...srcl,
    ...termcn,
    ...webtui,
    ...promptui,
    ...tuiRs,
    ...chartGallery,
    ...elements,
    ...illustrationPlates.map(illustrationPlateDescriptor),
    ...widgets,
  ];

  return new Response(
    JSON.stringify(
      {
        $schema: 'https://ui.shadcn.com/schema/registry.json',
        name: 'questui',
        homepage: 'https://github.com/iwasraisedonedm/quesTUI',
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
