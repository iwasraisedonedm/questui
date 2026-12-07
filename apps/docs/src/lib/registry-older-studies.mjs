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
  },
  {
    "id": "uiable-progress-solid-danger",
    "title": "Progress Solid Danger",
    "name": "variant-uiable-progress-solid-danger",
    "studyComponent": "Progress"
  },
  {
    "id": "uiable-progress-solid-dark",
    "title": "Progress Solid Dark",
    "name": "variant-uiable-progress-solid-dark",
    "studyComponent": "Progress"
  },
  {
    "id": "uiable-progress-solid-info",
    "title": "Progress Solid Info",
    "name": "variant-uiable-progress-solid-info",
    "studyComponent": "Progress"
  },
  {
    "id": "uiable-progress-solid-primary",
    "title": "Progress Solid Primary",
    "name": "variant-uiable-progress-solid-primary",
    "studyComponent": "Progress"
  },
  {
    "id": "uiable-progress-solid-secondary",
    "title": "Progress Solid Secondary",
    "name": "variant-uiable-progress-solid-secondary",
    "studyComponent": "Progress"
  },
  {
    "id": "uiable-progress-solid-success",
    "title": "Progress Solid Success",
    "name": "variant-uiable-progress-solid-success",
    "studyComponent": "Progress"
  },
  {
    "id": "uiable-progress-solid-warning",
    "title": "Progress Solid Warning",
    "name": "variant-uiable-progress-solid-warning",
    "studyComponent": "Progress"
  },
  {
    "id": "uiable-alert-border-left-danger",
    "title": "Alert Border Left Danger",
    "name": "variant-uiable-alert-border-left-danger",
    "studyComponent": "Alert"
  },
  {
    "id": "uiable-alert-border-left-dark",
    "title": "Alert Border Left Dark",
    "name": "variant-uiable-alert-border-left-dark",
    "studyComponent": "Alert"
  },
  {
    "id": "uiable-alert-icon-danger",
    "title": "Alert Icon Danger",
    "name": "variant-uiable-alert-icon-danger",
    "studyComponent": "Alert"
  },
  {
    "id": "uiable-alert-icon-dark",
    "title": "Alert Icon Dark",
    "name": "variant-uiable-alert-icon-dark",
    "studyComponent": "Alert"
  },
  {
    "id": "uiable-alert-icon-info",
    "title": "Alert Icon Info",
    "name": "variant-uiable-alert-icon-info",
    "studyComponent": "Alert"
  },
  {
    "id": "uiable-alert-icon-primary",
    "title": "Alert Icon Primary",
    "name": "variant-uiable-alert-icon-primary",
    "studyComponent": "Alert"
  },
  {
    "id": "uiable-alert-icon-secondary",
    "title": "Alert Icon Secondary",
    "name": "variant-uiable-alert-icon-secondary",
    "studyComponent": "Alert"
  },
  {
    "id": "uiable-alert-icon-success",
    "title": "Alert Icon Success",
    "name": "variant-uiable-alert-icon-success",
    "studyComponent": "Alert"
  },
  {
    "id": "uiable-alert-icon-warning",
    "title": "Alert Icon Warning",
    "name": "variant-uiable-alert-icon-warning",
    "studyComponent": "Alert"
  },
  {
    "id": "uiable-alert-light-danger",
    "title": "Alert Light Danger",
    "name": "variant-uiable-alert-light-danger",
    "studyComponent": "Alert"
  },
  {
    "id": "uiable-alert-light-dark",
    "title": "Alert Light Dark",
    "name": "variant-uiable-alert-light-dark",
    "studyComponent": "Alert"
  },
  {
    "id": "uiable-alert-light-info",
    "title": "Alert Light Info",
    "name": "variant-uiable-alert-light-info",
    "studyComponent": "Alert"
  },
  {
    "id": "uiable-alert-light-primary",
    "title": "Alert Light Primary",
    "name": "variant-uiable-alert-light-primary",
    "studyComponent": "Alert"
  },
  {
    "id": "uiable-alert-light-secondary",
    "title": "Alert Light Secondary",
    "name": "variant-uiable-alert-light-secondary",
    "studyComponent": "Alert"
  },
  {
    "id": "uiable-alert-light-success",
    "title": "Alert Light Success",
    "name": "variant-uiable-alert-light-success",
    "studyComponent": "Alert"
  },
  {
    "id": "uiable-alert-light-warning",
    "title": "Alert Light Warning",
    "name": "variant-uiable-alert-light-warning",
    "studyComponent": "Alert"
  },
  {
    "id": "uiable-alert-outlined-danger",
    "title": "Alert Outlined Danger",
    "name": "variant-uiable-alert-outlined-danger",
    "studyComponent": "Alert"
  },
  {
    "id": "uiable-alert-outlined-dark",
    "title": "Alert Outlined Dark",
    "name": "variant-uiable-alert-outlined-dark",
    "studyComponent": "Alert"
  },
  {
    "id": "uiable-alert-outlined-info",
    "title": "Alert Outlined Info",
    "name": "variant-uiable-alert-outlined-info",
    "studyComponent": "Alert"
  },
  {
    "id": "uiable-alert-outlined-primary",
    "title": "Alert Outlined Primary",
    "name": "variant-uiable-alert-outlined-primary",
    "studyComponent": "Alert"
  },
  {
    "id": "uiable-alert-outlined-secondary",
    "title": "Alert Outlined Secondary",
    "name": "variant-uiable-alert-outlined-secondary",
    "studyComponent": "Alert"
  },
  {
    "id": "uiable-alert-outlined-success",
    "title": "Alert Outlined Success",
    "name": "variant-uiable-alert-outlined-success",
    "studyComponent": "Alert"
  },
  {
    "id": "uiable-alert-outlined-warning",
    "title": "Alert Outlined Warning",
    "name": "variant-uiable-alert-outlined-warning",
    "studyComponent": "Alert"
  },
  {
    "id": "uiable-alert-solid-danger",
    "title": "Alert Solid Danger",
    "name": "variant-uiable-alert-solid-danger",
    "studyComponent": "Alert"
  },
  {
    "id": "uiable-alert-solid-dark",
    "title": "Alert Solid Dark",
    "name": "variant-uiable-alert-solid-dark",
    "studyComponent": "Alert"
  },
  {
    "id": "uiable-alert-solid-info",
    "title": "Alert Solid Info",
    "name": "variant-uiable-alert-solid-info",
    "studyComponent": "Alert"
  },
  {
    "id": "uiable-alert-solid-primary",
    "title": "Alert Solid Primary",
    "name": "variant-uiable-alert-solid-primary",
    "studyComponent": "Alert"
  },
  {
    "id": "uiable-alert-solid-secondary",
    "title": "Alert Solid Secondary",
    "name": "variant-uiable-alert-solid-secondary",
    "studyComponent": "Alert"
  },
  {
    "id": "uiable-alert-solid-success",
    "title": "Alert Solid Success",
    "name": "variant-uiable-alert-solid-success",
    "studyComponent": "Alert"
  },
  {
    "id": "uiable-alert-solid-warning",
    "title": "Alert Solid Warning",
    "name": "variant-uiable-alert-solid-warning",
    "studyComponent": "Alert"
  },
  {
    "id": "uiable-badge-light-danger",
    "title": "Badge Light Danger",
    "name": "variant-uiable-badge-light-danger",
    "studyComponent": "Badge"
  },
  {
    "id": "uiable-badge-light-dark",
    "title": "Badge Light Dark",
    "name": "variant-uiable-badge-light-dark",
    "studyComponent": "Badge"
  },
  {
    "id": "uiable-badge-light-info",
    "title": "Badge Light Info",
    "name": "variant-uiable-badge-light-info",
    "studyComponent": "Badge"
  },
  {
    "id": "uiable-badge-light-primary",
    "title": "Badge Light Primary",
    "name": "variant-uiable-badge-light-primary",
    "studyComponent": "Badge"
  },
  {
    "id": "uiable-badge-light-secondary",
    "title": "Badge Light Secondary",
    "name": "variant-uiable-badge-light-secondary",
    "studyComponent": "Badge"
  },
  {
    "id": "uiable-badge-light-success",
    "title": "Badge Light Success",
    "name": "variant-uiable-badge-light-success",
    "studyComponent": "Badge"
  },
  {
    "id": "uiable-badge-light-warning",
    "title": "Badge Light Warning",
    "name": "variant-uiable-badge-light-warning",
    "studyComponent": "Badge"
  },
  {
    "id": "uiable-badge-outline-danger",
    "title": "Badge Outline Danger",
    "name": "variant-uiable-badge-outline-danger",
    "studyComponent": "Badge"
  },
  {
    "id": "uiable-badge-outline-dark",
    "title": "Badge Outline Dark",
    "name": "variant-uiable-badge-outline-dark",
    "studyComponent": "Badge"
  },
  {
    "id": "uiable-badge-outline-info",
    "title": "Badge Outline Info",
    "name": "variant-uiable-badge-outline-info",
    "studyComponent": "Badge"
  },
  {
    "id": "uiable-badge-outline-primary",
    "title": "Badge Outline Primary",
    "name": "variant-uiable-badge-outline-primary",
    "studyComponent": "Badge"
  },
  {
    "id": "uiable-badge-outline-secondary",
    "title": "Badge Outline Secondary",
    "name": "variant-uiable-badge-outline-secondary",
    "studyComponent": "Badge"
  },
  {
    "id": "uiable-badge-outline-success",
    "title": "Badge Outline Success",
    "name": "variant-uiable-badge-outline-success",
    "studyComponent": "Badge"
  },
  {
    "id": "uiable-badge-outline-warning",
    "title": "Badge Outline Warning",
    "name": "variant-uiable-badge-outline-warning",
    "studyComponent": "Badge"
  },
  {
    "id": "uiable-badge-pill-danger",
    "title": "Badge Pill Danger",
    "name": "variant-uiable-badge-pill-danger",
    "studyComponent": "Badge"
  },
  {
    "id": "uiable-badge-pill-dark",
    "title": "Badge Pill Dark",
    "name": "variant-uiable-badge-pill-dark",
    "studyComponent": "Badge"
  },
  {
    "id": "uiable-badge-pill-info",
    "title": "Badge Pill Info",
    "name": "variant-uiable-badge-pill-info",
    "studyComponent": "Badge"
  },
  {
    "id": "uiable-badge-pill-primary",
    "title": "Badge Pill Primary",
    "name": "variant-uiable-badge-pill-primary",
    "studyComponent": "Badge"
  },
  {
    "id": "uiable-badge-pill-secondary",
    "title": "Badge Pill Secondary",
    "name": "variant-uiable-badge-pill-secondary",
    "studyComponent": "Badge"
  },
  {
    "id": "uiable-badge-pill-success",
    "title": "Badge Pill Success",
    "name": "variant-uiable-badge-pill-success",
    "studyComponent": "Badge"
  },
  {
    "id": "uiable-badge-pill-warning",
    "title": "Badge Pill Warning",
    "name": "variant-uiable-badge-pill-warning",
    "studyComponent": "Badge"
  },
  {
    "id": "uiable-badge-solid-danger",
    "title": "Badge Solid Danger",
    "name": "variant-uiable-badge-solid-danger",
    "studyComponent": "Badge"
  },
  {
    "id": "uiable-badge-solid-dark",
    "title": "Badge Solid Dark",
    "name": "variant-uiable-badge-solid-dark",
    "studyComponent": "Badge"
  },
  {
    "id": "uiable-badge-solid-info",
    "title": "Badge Solid Info",
    "name": "variant-uiable-badge-solid-info",
    "studyComponent": "Badge"
  },
  {
    "id": "uiable-badge-solid-primary",
    "title": "Badge Solid Primary",
    "name": "variant-uiable-badge-solid-primary",
    "studyComponent": "Badge"
  },
  {
    "id": "uiable-badge-solid-secondary",
    "title": "Badge Solid Secondary",
    "name": "variant-uiable-badge-solid-secondary",
    "studyComponent": "Badge"
  },
  {
    "id": "uiable-badge-solid-success",
    "title": "Badge Solid Success",
    "name": "variant-uiable-badge-solid-success",
    "studyComponent": "Badge"
  },
  {
    "id": "uiable-badge-solid-warning",
    "title": "Badge Solid Warning",
    "name": "variant-uiable-badge-solid-warning",
    "studyComponent": "Badge"
  },
  {
    "id": "uiable-spinner-bars-scale",
    "title": "Spinner Bars Scale",
    "name": "variant-uiable-spinner-bars-scale",
    "studyComponent": "Spinner"
  },
  {
    "id": "uiable-spinner-border",
    "title": "Spinner Border",
    "name": "variant-uiable-spinner-border",
    "studyComponent": "Spinner"
  },
  {
    "id": "uiable-spinner-capsule-track",
    "title": "Spinner Capsule Track",
    "name": "variant-uiable-spinner-capsule-track",
    "studyComponent": "Spinner"
  },
  {
    "id": "uiable-spinner-dots-pulse",
    "title": "Spinner Dots Pulse",
    "name": "variant-uiable-spinner-dots-pulse",
    "studyComponent": "Spinner"
  },
  {
    "id": "uiable-spinner-growing",
    "title": "Spinner Growing",
    "name": "variant-uiable-spinner-growing",
    "studyComponent": "Spinner"
  },
  {
    "id": "uiable-spinner-segmented-aperture",
    "title": "Spinner Segmented Aperture",
    "name": "variant-uiable-spinner-segmented-aperture",
    "studyComponent": "Spinner"
  },
  {
    "id": "uiable-spinner-wave-helix",
    "title": "Spinner Wave Helix",
    "name": "variant-uiable-spinner-wave-helix",
    "studyComponent": "Spinner"
  },
  {
    "id": "uiable-button-icon-danger",
    "title": "Button Icon Danger",
    "name": "variant-uiable-button-icon-danger",
    "studyComponent": "Button"
  },
  {
    "id": "uiable-button-icon-dark",
    "title": "Button Icon Dark",
    "name": "variant-uiable-button-icon-dark",
    "studyComponent": "Button"
  },
  {
    "id": "uiable-button-icon-info",
    "title": "Button Icon Info",
    "name": "variant-uiable-button-icon-info",
    "studyComponent": "Button"
  },
  {
    "id": "uiable-button-icon-primary",
    "title": "Button Icon Primary",
    "name": "variant-uiable-button-icon-primary",
    "studyComponent": "Button"
  },
  {
    "id": "uiable-button-icon-secondary",
    "title": "Button Icon Secondary",
    "name": "variant-uiable-button-icon-secondary",
    "studyComponent": "Button"
  },
  {
    "id": "uiable-button-icon-success",
    "title": "Button Icon Success",
    "name": "variant-uiable-button-icon-success",
    "studyComponent": "Button"
  },
  {
    "id": "uiable-button-icon-warning",
    "title": "Button Icon Warning",
    "name": "variant-uiable-button-icon-warning",
    "studyComponent": "Button"
  },
  {
    "id": "uiable-button-light-danger",
    "title": "Button Light Danger",
    "name": "variant-uiable-button-light-danger",
    "studyComponent": "Button"
  },
  {
    "id": "uiable-button-light-dark",
    "title": "Button Light Dark",
    "name": "variant-uiable-button-light-dark",
    "studyComponent": "Button"
  },
  {
    "id": "uiable-button-light-info",
    "title": "Button Light Info",
    "name": "variant-uiable-button-light-info",
    "studyComponent": "Button"
  },
  {
    "id": "uiable-button-light-primary",
    "title": "Button Light Primary",
    "name": "variant-uiable-button-light-primary",
    "studyComponent": "Button"
  },
  {
    "id": "uiable-button-light-secondary",
    "title": "Button Light Secondary",
    "name": "variant-uiable-button-light-secondary",
    "studyComponent": "Button"
  },
  {
    "id": "uiable-button-light-success",
    "title": "Button Light Success",
    "name": "variant-uiable-button-light-success",
    "studyComponent": "Button"
  },
  {
    "id": "uiable-button-light-warning",
    "title": "Button Light Warning",
    "name": "variant-uiable-button-light-warning",
    "studyComponent": "Button"
  },
  {
    "id": "uiable-button-outline-danger",
    "title": "Button Outline Danger",
    "name": "variant-uiable-button-outline-danger",
    "studyComponent": "Button"
  },
  {
    "id": "uiable-button-outline-dark",
    "title": "Button Outline Dark",
    "name": "variant-uiable-button-outline-dark",
    "studyComponent": "Button"
  },
  {
    "id": "uiable-button-outline-info",
    "title": "Button Outline Info",
    "name": "variant-uiable-button-outline-info",
    "studyComponent": "Button"
  },
  {
    "id": "uiable-button-outline-primary",
    "title": "Button Outline Primary",
    "name": "variant-uiable-button-outline-primary",
    "studyComponent": "Button"
  },
  {
    "id": "uiable-button-outline-secondary",
    "title": "Button Outline Secondary",
    "name": "variant-uiable-button-outline-secondary",
    "studyComponent": "Button"
  },
  {
    "id": "uiable-button-outline-success",
    "title": "Button Outline Success",
    "name": "variant-uiable-button-outline-success",
    "studyComponent": "Button"
  },
  {
    "id": "uiable-button-outline-warning",
    "title": "Button Outline Warning",
    "name": "variant-uiable-button-outline-warning",
    "studyComponent": "Button"
  },
  {
    "id": "uiable-button-solid-danger",
    "title": "Button Solid Danger",
    "name": "variant-uiable-button-solid-danger",
    "studyComponent": "Button"
  },
  {
    "id": "uiable-button-solid-dark",
    "title": "Button Solid Dark",
    "name": "variant-uiable-button-solid-dark",
    "studyComponent": "Button"
  },
  {
    "id": "uiable-button-solid-info",
    "title": "Button Solid Info",
    "name": "variant-uiable-button-solid-info",
    "studyComponent": "Button"
  },
  {
    "id": "uiable-button-solid-primary",
    "title": "Button Solid Primary",
    "name": "variant-uiable-button-solid-primary",
    "studyComponent": "Button"
  },
  {
    "id": "uiable-button-solid-secondary",
    "title": "Button Solid Secondary",
    "name": "variant-uiable-button-solid-secondary",
    "studyComponent": "Button"
  },
  {
    "id": "uiable-button-solid-success",
    "title": "Button Solid Success",
    "name": "variant-uiable-button-solid-success",
    "studyComponent": "Button"
  },
  {
    "id": "uiable-button-solid-warning",
    "title": "Button Solid Warning",
    "name": "variant-uiable-button-solid-warning",
    "studyComponent": "Button"
  },
  {
    "id": "nine-badge-demo",
    "title": "Badge",
    "name": "variant-nine-badge-demo",
    "studyComponent": "Badge"
  },
  {
    "id": "nine-badge-outline-demo",
    "title": "Badge outline",
    "name": "variant-nine-badge-outline-demo",
    "studyComponent": "Badge"
  },
  {
    "id": "nine-badge-secondary-demo",
    "title": "Badge secondary",
    "name": "variant-nine-badge-secondary-demo",
    "studyComponent": "Badge"
  },
  {
    "id": "nine-badge-success-demo",
    "title": "Badge success",
    "name": "variant-nine-badge-success-demo",
    "studyComponent": "Badge"
  },
  {
    "id": "nine-badge-warning-demo",
    "title": "Badge warning",
    "name": "variant-nine-badge-warning-demo",
    "studyComponent": "Badge"
  },
  {
    "id": "nine-badge-info-demo",
    "title": "Badge info",
    "name": "variant-nine-badge-info-demo",
    "studyComponent": "Badge"
  },
  {
    "id": "nine-badge-danger-demo",
    "title": "Badge danger",
    "name": "variant-nine-badge-danger-demo",
    "studyComponent": "Badge"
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
