import { readFile } from 'node:fs/promises';
import { posix, resolve } from 'node:path';
import { emitRegistryModules } from './registry-dependencies.mjs';

export const olderStudyRecipes = [
  {
    "id": "nine-chart-demo",
    "name": "variant-nine-chart-demo",
    "title": "Chart",
    "studyComponent": "BarChart"
  },
  {
    "id": "nine-chart-area-demo",
    "name": "variant-nine-chart-area-demo",
    "title": "Chart area",
    "studyComponent": "AreaChart"
  },
  {
    "id": "nine-chart-bar-demo",
    "name": "variant-nine-chart-bar-demo",
    "title": "Chart bar",
    "studyComponent": "SeriesChart"
  },
  {
    "id": "nine-chart-line-demo",
    "name": "variant-nine-chart-line-demo",
    "title": "Chart line",
    "studyComponent": "SeriesChart"
  },
  {
    "id": "nine-chart-pie-demo",
    "name": "variant-nine-chart-pie-demo",
    "title": "Chart pie",
    "studyComponent": "PieChart"
  },
  {
    "id": "nine-chart-radar-demo",
    "name": "variant-nine-chart-radar-demo",
    "title": "Chart radar",
    "studyComponent": "RadarChart"
  },
  {
    "id": "nine-chart-radial-bar-demo",
    "name": "variant-nine-chart-radial-bar-demo",
    "title": "Chart radial bar",
    "studyComponent": "DonutChart"
  },
  {
    "id": "nine-chart-scatter-demo",
    "name": "variant-nine-chart-scatter-demo",
    "title": "Chart scatter",
    "studyComponent": "ScatterPlot"
  },
  {
    "id": "uiable-typography-h1",
    "name": "variant-uiable-typography-h1",
    "title": "Typography H1",
    "studyComponent": "Heading"
  },
  {
    "id": "uiable-typography-h2",
    "name": "variant-uiable-typography-h2",
    "title": "Typography H2",
    "studyComponent": "Heading"
  },
  {
    "id": "uiable-typography-h3",
    "name": "variant-uiable-typography-h3",
    "title": "Typography H3",
    "studyComponent": "Heading"
  },
  {
    "id": "uiable-typography-h4",
    "name": "variant-uiable-typography-h4",
    "title": "Typography H4",
    "studyComponent": "Heading"
  },
  {
    "id": "uiable-typography-h5",
    "name": "variant-uiable-typography-h5",
    "title": "Typography H5",
    "studyComponent": "Heading"
  },
  {
    "id": "uiable-typography-h6",
    "name": "variant-uiable-typography-h6",
    "title": "Typography H6",
    "studyComponent": "Heading"
  }
];

const rootDir = 'packages/blocks/src/older-studies/';
/** @param {string} root @param {typeof olderStudyRecipes[number]} recipe @param {Map<string,string>} names @param {{files:{path:string,target:string,type:string}[]}} descriptor */
export async function emitOlderStudy(root, recipe, names, descriptor) {
  const entry = descriptor.files[0];
  const path = rootDir + recipe.id + '.astro';
  const source = await readFile(resolve(root, path), 'utf8');
  const deps = await emitRegistryModules(root, recipe.studyComponent, names);
  const importPath = '../../../ui/src/components/' + recipe.studyComponent + '.astro';
  if (!deps.length || !source.includes(importPath)) throw Error('Missing exact study dependency: ' + recipe.id);
  const installed = posix.relative(posix.dirname(entry.target), deps[0].target);
  const content = source.replace(importPath, installed.startsWith('.') ? installed : './' + installed);
  return { ...descriptor, files: [{ ...entry, path, content }, ...deps] };
}
