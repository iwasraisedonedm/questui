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
  },
  {"id": "nine-switch-demo", "title": "Switch", "name": "variant-nine-switch-demo", "studyComponent": "Switch"},
  {"id": "nine-switch-disabled-demo", "title": "Switch disabled", "name": "variant-nine-switch-disabled-demo", "studyComponent": "Switch"},
  {"id": "nine-switch-with-label-demo", "title": "Switch with label", "name": "variant-nine-switch-with-label-demo", "studyComponent": "Switch"},
  {"id": "uiable-switch-animated-stretch", "title": "Switch Animated Stretch", "name": "variant-uiable-switch-animated-stretch", "studyComponent": "Switch"},
  {"id": "uiable-switch-choice-card", "title": "Switch Choice Card", "name": "variant-uiable-switch-choice-card", "studyComponent": "Switch"},
  {"id": "uiable-switch-color-options", "title": "Switch Color Options", "name": "variant-uiable-switch-color-options", "studyComponent": "Switch"},
  {"id": "uiable-switch-description", "title": "Switch Description", "name": "variant-uiable-switch-description", "studyComponent": "Switch"},
  {"id": "uiable-switch-disabled", "title": "Switch Disabled", "name": "variant-uiable-switch-disabled", "studyComponent": "Switch"},
  {"id": "uiable-switch-invalid", "title": "Switch Invalid", "name": "variant-uiable-switch-invalid", "studyComponent": "Switch"},
  {"id": "uiable-switch-outline", "title": "Switch Outline", "name": "variant-uiable-switch-outline", "studyComponent": "Switch"},
  {"id": "uiable-switch-sizes", "title": "Switch Sizes", "name": "variant-uiable-switch-sizes", "studyComponent": "Switch"},
  {"id": "uiable-switch-square", "title": "Switch Square", "name": "variant-uiable-switch-square", "studyComponent": "Switch"},
  {"id": "uiable-switch-animated-theme", "title": "Switch Animated Theme", "name": "variant-uiable-switch-animated-theme", "studyComponent": "Switch"},
  {"id": "uiable-switch-toggle-theme", "title": "Switch Toggle Theme", "name": "variant-uiable-switch-toggle-theme", "studyComponent": "Switch"},
  {"id": "nine-radio-group-demo", "title": "Radio group", "name": "variant-nine-radio-group-demo", "studyComponent": "Radio"},
  {"id": "nine-radio-group-disabled-demo", "title": "Radio group disabled", "name": "variant-nine-radio-group-disabled-demo", "studyComponent": "Radio"},
  {"id": "uiable-radio-group-box", "title": "Radio Group Box", "name": "variant-uiable-radio-group-box", "studyComponent": "Radio"},
  {"id": "uiable-radio-group-choice-card", "title": "Radio Group Choice Card", "name": "variant-uiable-radio-group-choice-card", "studyComponent": "Radio"},
  {"id": "uiable-radio-group-colors", "title": "Radio Group Colors", "name": "variant-uiable-radio-group-colors", "studyComponent": "Radio"},
  {"id": "uiable-radio-group-description", "title": "Radio Group Description", "name": "variant-uiable-radio-group-description", "studyComponent": "Radio"},
  {"id": "uiable-radio-group-disabled", "title": "Radio Group Disabled", "name": "variant-uiable-radio-group-disabled", "studyComponent": "Radio"},
  {"id": "uiable-radio-group-fieldset", "title": "Radio Group Fieldset", "name": "variant-uiable-radio-group-fieldset", "studyComponent": "Radio"},
  {"id": "uiable-radio-group-invalid", "title": "Radio Group Invalid", "name": "variant-uiable-radio-group-invalid", "studyComponent": "Radio"},
  {"id": "uiable-radio-group-list", "title": "Radio Group List", "name": "variant-uiable-radio-group-list", "studyComponent": "Radio"},
  {"id": "uiable-radio-group-sizes", "title": "Radio Group Sizes", "name": "variant-uiable-radio-group-sizes", "studyComponent": "Radio"},
  {"id": "uiable-radio-fields", "title": "Radio Fields", "name": "variant-uiable-radio-fields", "studyComponent": "Radio"},
  {"id":"nine-textarea-demo","title":"Textarea","name":"variant-nine-textarea-demo","studyComponent":"Textarea"},
  {"id":"nine-textarea-disabled-demo","title":"Textarea disabled","name":"variant-nine-textarea-disabled-demo","studyComponent":"Textarea"},
  {"id":"nine-textarea-error-demo","title":"Textarea error","name":"variant-nine-textarea-error-demo","studyComponent":"Textarea"},
  {"id":"uiable-textarea-character-count","title":"Textarea Character Count","name":"variant-uiable-textarea-character-count","studyComponent":"Textarea"},
  {"id":"uiable-textarea-disabled","title":"Textarea Disabled","name":"variant-uiable-textarea-disabled","studyComponent":"Textarea"},
  {"id":"uiable-textarea-field","title":"Textarea Field","name":"variant-uiable-textarea-field","studyComponent":"Textarea"},
  {"id":"uiable-textarea-helper-text","title":"Textarea Helper Text","name":"variant-uiable-textarea-helper-text","studyComponent":"Textarea"},
  {"id":"uiable-textarea-invalid","title":"Textarea Invalid","name":"variant-uiable-textarea-invalid","studyComponent":"Textarea"},
  {"id":"uiable-textarea-readonly","title":"Textarea Readonly","name":"variant-uiable-textarea-readonly","studyComponent":"Textarea"},
  {"id":"uiable-textarea-button","title":"Textarea Button","name":"variant-uiable-textarea-button","studyComponent":"Textarea"},
  {"id":"uiable-textarea-feedback","title":"Textarea Feedback","name":"variant-uiable-textarea-feedback","studyComponent":"Textarea"},
  {"id":"nine-label-demo","title":"Label","name":"variant-nine-label-demo","studyComponent":"Label"},
  {"id":"uiable-label-basic","title":"Label Basic","name":"variant-uiable-label-basic","studyComponent":"Label"},
  {"id":"uiable-label-card","title":"Label Card","name":"variant-uiable-label-card","studyComponent":"Label"},
  {"id":"uiable-label-disabled","title":"Label Disabled","name":"variant-uiable-label-disabled","studyComponent":"Label"},
  {"id":"uiable-label-required","title":"Label Required","name":"variant-uiable-label-required","studyComponent":"Label"},
  {"id": "nine-select-demo", "title": "Select", "name": "variant-nine-select-demo", "studyComponent": "Select"},
  {"id": "nine-select-with-custom-value-demo", "title": "Select with custom value", "name": "variant-nine-select-with-custom-value-demo", "studyComponent": "Select"},
  {"id": "nine-select-with-groups-demo", "title": "Select with groups", "name": "variant-nine-select-with-groups-demo", "studyComponent": "Select"},
  {"id": "uiable-select-align-item", "title": "Select Align Item", "name": "variant-uiable-select-align-item", "studyComponent": "Select"},
  {"id": "uiable-select-clearable", "title": "Select Clearable", "name": "variant-uiable-select-clearable", "studyComponent": "Select"},
  {"id": "uiable-select-disabled", "title": "Select Disabled", "name": "variant-uiable-select-disabled", "studyComponent": "Select"},
  {"id": "uiable-select-groups", "title": "Select Groups", "name": "variant-uiable-select-groups", "studyComponent": "Select"},
  {"id": "uiable-select-invalid", "title": "Select Invalid", "name": "variant-uiable-select-invalid", "studyComponent": "Select"},
  {"id": "uiable-select-scrollable", "title": "Select Scrollable", "name": "variant-uiable-select-scrollable", "studyComponent": "Select"},
  {"id": "uiable-select-with-icons", "title": "Select With Icons", "name": "variant-uiable-select-with-icons", "studyComponent": "Select"},
  {"id": "uiable-select-with-status", "title": "Select With Status", "name": "variant-uiable-select-with-status", "studyComponent": "Select"},
  {"id": "uiable-select-with-users", "title": "Select With Users", "name": "variant-uiable-select-with-users", "studyComponent": "Select"},
  {"id": "nine-select-multiple-demo", "title": "Select multiple", "name": "variant-nine-select-multiple-demo", "studyComponent": "MultiSelect"},
  {"id": "uiable-select-multi", "title": "Select Multi", "name": "variant-uiable-select-multi", "studyComponent": "MultiSelect"},
  {"id": "nine-input-otp-demo", "title": "Input otp", "name": "variant-nine-input-otp-demo", "studyComponent": "OTPInput"},
  {"id": "uiable-input-otp-alphanumeric", "title": "Input Otp Alphanumeric", "name": "variant-uiable-input-otp-alphanumeric", "studyComponent": "OTPInput"},
  {"id": "uiable-input-otp-animated", "title": "Input Otp Animated", "name": "variant-uiable-input-otp-animated", "studyComponent": "OTPInput"},
  {"id": "uiable-input-otp-disabled", "title": "Input Otp Disabled", "name": "variant-uiable-input-otp-disabled", "studyComponent": "OTPInput"},
  {"id": "uiable-input-otp-filled", "title": "Input Otp Filled", "name": "variant-uiable-input-otp-filled", "studyComponent": "OTPInput"},
  {"id": "uiable-input-otp-four-digits", "title": "Input Otp Four Digits", "name": "variant-uiable-input-otp-four-digits", "studyComponent": "OTPInput"},
  {"id": "uiable-input-otp-invalid", "title": "Input Otp Invalid", "name": "variant-uiable-input-otp-invalid", "studyComponent": "OTPInput"},
  {"id": "uiable-input-otp-outlined", "title": "Input Otp Outlined", "name": "variant-uiable-input-otp-outlined", "studyComponent": "OTPInput"},
  {"id": "uiable-input-otp-pattern", "title": "Input Otp Pattern", "name": "variant-uiable-input-otp-pattern", "studyComponent": "OTPInput"},
  {"id": "uiable-input-otp-separator", "title": "Input Otp Separator", "name": "variant-uiable-input-otp-separator", "studyComponent": "OTPInput"},
  {"id": "uiable-input-otp-controlled", "title": "Input Otp Controlled", "name": "variant-uiable-input-otp-controlled", "studyComponent": "OTPInput"},
  {"id": "uiable-input-otp-form", "title": "Input Otp Form", "name": "variant-uiable-input-otp-form", "studyComponent": "OTPInput"},
  {"id": "nine-input-demo", "title": "Input", "name": "variant-nine-input-demo", "studyComponent": "FormField"},
  {"id": "nine-input-disabled-demo", "title": "Input disabled", "name": "variant-nine-input-disabled-demo", "studyComponent": "FormField"},
  {"id": "nine-input-error-demo", "title": "Input error", "name": "variant-nine-input-error-demo", "studyComponent": "FormField"},
  {"id": "uiable-input-basic", "title": "Input Basic", "name": "variant-uiable-input-basic", "studyComponent": "FormField"},
  {"id": "uiable-input-disabled", "title": "Input Disabled", "name": "variant-uiable-input-disabled", "studyComponent": "FormField"},
  {"id": "uiable-input-field", "title": "Input Field", "name": "variant-uiable-input-field", "studyComponent": "FormField"},
  {"id": "uiable-input-invalid", "title": "Input Invalid", "name": "variant-uiable-input-invalid", "studyComponent": "FormField"},
  {"id": "uiable-input-required", "title": "Input Required", "name": "variant-uiable-input-required", "studyComponent": "FormField"},
  {"id": "nine-slider-demo", "title": "Slider", "name": "variant-nine-slider-demo", "studyComponent": "Slider"},
  {"id": "nine-slider-disabled-demo", "title": "Slider disabled", "name": "variant-nine-slider-disabled-demo", "studyComponent": "Slider"},
  {"id": "nine-slider-range-demo", "title": "Slider range", "name": "variant-nine-slider-range-demo", "studyComponent": "Range"},
  {"id": "nine-slider-with-value-demo", "title": "Slider with value", "name": "variant-nine-slider-with-value-demo", "studyComponent": "Slider"},
  {"id": "uiable-slider-color-options", "title": "Slider Color Options", "name": "variant-uiable-slider-color-options", "studyComponent": "Slider"},
  {"id": "uiable-slider-controlled", "title": "Slider Controlled", "name": "variant-uiable-slider-controlled", "studyComponent": "Slider"},
  {"id": "uiable-slider-disabled", "title": "Slider Disabled", "name": "variant-uiable-slider-disabled", "studyComponent": "Slider"},
  {"id": "uiable-slider-emoji-rating", "title": "Slider Emoji Rating", "name": "variant-uiable-slider-emoji-rating", "studyComponent": "Slider"},
  {"id": "uiable-slider-multiple", "title": "Slider Multiple", "name": "variant-uiable-slider-multiple", "studyComponent": "Slider"},
  {"id": "uiable-slider-price-range", "title": "Slider Price Range", "name": "variant-uiable-slider-price-range", "studyComponent": "Range"},
  {"id": "uiable-slider-range", "title": "Slider Range", "name": "variant-uiable-slider-range", "studyComponent": "Range"},
  {"id": "uiable-slider-vertical", "title": "Slider Vertical", "name": "variant-uiable-slider-vertical", "studyComponent": "Slider"},
  {"id":"uiable-input-input-group","title":"Input Input Group","name":"variant-uiable-input-input-group","studyComponent":"InputGroup"},
  {"id":"uiable-input-group-basic","title":"Input Group Basic","name":"variant-uiable-input-group-basic","studyComponent":"InputGroup"},
  {"id":"uiable-input-group-block-end","title":"Input Group Block End","name":"variant-uiable-input-group-block-end","studyComponent":"InputGroup"},
  {"id":"uiable-input-group-block-start","title":"Input Group Block Start","name":"variant-uiable-input-group-block-start","studyComponent":"InputGroup"},
  {"id":"uiable-input-group-icon","title":"Input Group Icon","name":"variant-uiable-input-group-icon","studyComponent":"InputGroup"},
  {"id":"uiable-input-group-in-card","title":"Input Group In Card","name":"variant-uiable-input-group-in-card","studyComponent":"InputGroup"},
  {"id":"uiable-input-group-inline-start","title":"Input Group Inline Start","name":"variant-uiable-input-group-inline-start","studyComponent":"InputGroup"},
  {"id":"uiable-input-group-inline-end","title":"Input Group Inline End","name":"variant-uiable-input-group-inline-end","studyComponent":"InputGroup"},
  {"id":"uiable-input-group-text","title":"Input Group Text","name":"variant-uiable-input-group-text","studyComponent":"InputGroup"},
  {"id":"uiable-input-group-label","title":"Input Group Label","name":"variant-uiable-input-group-label","studyComponent":"InputGroup"},
  {"id":"uiable-input-group-custom","title":"Input Group Custom","name":"variant-uiable-input-group-custom","studyComponent":"InputGroup"},
  {"id":"uiable-input-group-with-addons","title":"Input Group With Addons","name":"variant-uiable-input-group-with-addons","studyComponent":"InputGroup"},
  {"id":"uiable-input-group-dropdown","title":"Input Group Dropdown","name":"variant-uiable-input-group-dropdown","studyComponent":"InputGroup"},
  {"id":"uiable-input-group-kbd","title":"Input Group Kbd","name":"variant-uiable-input-group-kbd","studyComponent":"InputGroup"},
  {"id":"uiable-input-group-with-kbd","title":"Input Group With Kbd","name":"variant-uiable-input-group-with-kbd","studyComponent":"InputGroup"},
  {"id":"uiable-input-group-button","title":"Input Group Button","name":"variant-uiable-input-group-button","studyComponent":"InputGroup"},
  {"id":"uiable-input-group-chat-message","title":"Input Group Chat Message","name":"variant-uiable-input-group-chat-message","studyComponent":"InputGroup"},
  {"id":"uiable-input-group-spinner","title":"Input Group Spinner","name":"variant-uiable-input-group-spinner","studyComponent":"InputGroup"},
  {"id":"uiable-input-group-textarea","title":"Input Group Textarea","name":"variant-uiable-input-group-textarea","studyComponent":"InputGroup"},
  {"id":"uiable-input-group-textarea-examples","title":"Input Group Textarea Examples","name":"variant-uiable-input-group-textarea-examples","studyComponent":"InputGroup"},
  {"id":"uiable-input-group-tooltip","title":"Input Group Tooltip","name":"variant-uiable-input-group-tooltip","studyComponent":"InputGroup"},
  {"id":"uiable-input-group-with-tooltip","title":"Input Group With Tooltip","name":"variant-uiable-input-group-with-tooltip","studyComponent":"InputGroup"},
  {"id":"uiable-input-group-with-buttons","title":"Input Group With Buttons","name":"variant-uiable-input-group-with-buttons","studyComponent":"InputGroup"},
  {"id": "nine-progress-demo", "title": "Progress", "name": "variant-nine-progress-demo", "studyComponent": "Progress"},
  {"id": "nine-progress-with-value-demo", "title": "Progress with value", "name": "variant-nine-progress-with-value-demo", "studyComponent": "Progress"},
  {"id": "uiable-progress-animated-primary", "title": "Progress Animated Primary", "name": "variant-uiable-progress-animated-primary", "studyComponent": "Progress"},
  {"id": "uiable-progress-circular", "title": "Progress Circular", "name": "variant-uiable-progress-circular", "studyComponent": "ProgressCircle"},
  {"id": "uiable-progress-circular-with-label", "title": "Progress Circular With Label", "name": "variant-uiable-progress-circular-with-label", "studyComponent": "ProgressCircle"},
  {"id": "uiable-progress-gradient", "title": "Progress Gradient", "name": "variant-uiable-progress-gradient", "studyComponent": "Progress"},
  {"id": "uiable-progress-height", "title": "Progress Height", "name": "variant-uiable-progress-height", "studyComponent": "Progress"},
  {"id": "uiable-progress-label", "title": "Progress Label", "name": "variant-uiable-progress-label", "studyComponent": "Progress"},
  {"id": "uiable-progress-multiple", "title": "Progress Multiple", "name": "variant-uiable-progress-multiple", "studyComponent": "MultiProgress"},
  {"id": "uiable-progress-striped-primary", "title": "Progress Striped Primary", "name": "variant-uiable-progress-striped-primary", "studyComponent": "Progress"},
  {"id": "uiable-progress-with-steps", "title": "Progress With Steps", "name": "variant-uiable-progress-with-steps", "studyComponent": "Progress"},
  {"id": "uiable-progress-with-value", "title": "Progress With Value", "name": "variant-uiable-progress-with-value", "studyComponent": "Progress"},
  {"id": "uiable-progress-controlled", "title": "Progress Controlled", "name": "variant-uiable-progress-controlled", "studyComponent": "Progress"},
  {"id":"nine-avatar-demo","title":"Avatar","name":"variant-nine-avatar-demo","studyComponent":"Avatar"},
  {"id":"nine-avatar-group-demo","title":"Avatar group","name":"variant-nine-avatar-group-demo","studyComponent":"Avatar"},
  {"id":"nine-avatar-sizes-demo","title":"Avatar sizes","name":"variant-nine-avatar-sizes-demo","studyComponent":"Avatar"},
  {"id":"nine-avatar-with-fallback-demo","title":"Avatar with fallback","name":"variant-nine-avatar-with-fallback-demo","studyComponent":"Avatar"},
  {"id":"uiable-avatar-badge","title":"Avatar Badge","name":"variant-uiable-avatar-badge","studyComponent":"Avatar"},
  {"id":"uiable-avatar-badge-icon","title":"Avatar Badge Icon","name":"variant-uiable-avatar-badge-icon","studyComponent":"Avatar"},
  {"id":"uiable-avatar-basic","title":"Avatar Basic","name":"variant-uiable-avatar-basic","studyComponent":"Avatar"},
  {"id":"uiable-avatar-border-radius","title":"Avatar Border Radius","name":"variant-uiable-avatar-border-radius","studyComponent":"Avatar"},
  {"id":"uiable-avatar-counter-indicator","title":"Avatar Counter Indicator","name":"variant-uiable-avatar-counter-indicator","studyComponent":"Avatar"},
  {"id":"uiable-avatar-dropdown","title":"Avatar Dropdown","name":"variant-uiable-avatar-dropdown","studyComponent":"Avatar"},
  {"id":"uiable-avatar-fallback","title":"Avatar Fallback","name":"variant-uiable-avatar-fallback","studyComponent":"Avatar"},
  {"id":"uiable-avatar-group","title":"Avatar Group","name":"variant-uiable-avatar-group","studyComponent":"Avatar"},
  {"id":"uiable-avatar-group-count","title":"Avatar Group Count","name":"variant-uiable-avatar-group-count","studyComponent":"Avatar"},
  {"id":"uiable-avatar-group-count-icon","title":"Avatar Group Count Icon","name":"variant-uiable-avatar-group-count-icon","studyComponent":"Avatar"},
  {"id":"uiable-avatar-group-tooltip","title":"Avatar Group Tooltip","name":"variant-uiable-avatar-group-tooltip","studyComponent":"Avatar"},
  {"id":"uiable-avatar-placeholder-icon","title":"Avatar Placeholder Icon","name":"variant-uiable-avatar-placeholder-icon","studyComponent":"Avatar"},
  {"id":"uiable-avatar-size","title":"Avatar Size","name":"variant-uiable-avatar-size","studyComponent":"Avatar"},
  {"id":"uiable-badge-avatar","title":"Badge Avatar","name":"variant-uiable-badge-avatar","studyComponent":"Badge"},
  {"id":"uiable-badge-closable","title":"Badge Closable","name":"variant-uiable-badge-closable","studyComponent":"Badge"},
  {"id":"uiable-badge-colors","title":"Badge Colors","name":"variant-uiable-badge-colors","studyComponent":"Badge"},
  {"id":"uiable-badge-gradient","title":"Badge Gradient","name":"variant-uiable-badge-gradient","studyComponent":"Badge"},
  {"id":"uiable-badge-icon","title":"Badge Icon","name":"variant-uiable-badge-icon","studyComponent":"Badge"},
  {"id":"uiable-badge-link","title":"Badge Link","name":"variant-uiable-badge-link","studyComponent":"Badge"},
  {"id":"uiable-badge-sizes","title":"Badge Sizes","name":"variant-uiable-badge-sizes","studyComponent":"Badge"},
  {"id":"uiable-badge-spinner","title":"Badge Spinner","name":"variant-uiable-badge-spinner","studyComponent":"Badge"},
  {"id":"uiable-badge-status","title":"Badge Status","name":"variant-uiable-badge-status","studyComponent":"Badge"},
  {"id":"nine-breadcrumbs-demo","title":"Breadcrumbs","name":"variant-nine-breadcrumbs-demo","studyComponent":"BreadCrumbs"},
  {"id":"nine-breadcrumbs-custom-separator-demo","title":"Breadcrumbs custom separator","name":"variant-nine-breadcrumbs-custom-separator-demo","studyComponent":"BreadCrumbs"},
  {"id":"nine-tabs-demo","title":"Tabs","name":"variant-nine-tabs-demo","studyComponent":"Tabs"},
  {"id":"nine-tabs-disabled-demo","title":"Tabs disabled","name":"variant-nine-tabs-disabled-demo","studyComponent":"Tabs"},
  {"id":"nine-tabs-underline-demo","title":"Tabs underline","name":"variant-nine-tabs-underline-demo","studyComponent":"Tabs"},
  {"id":"nine-tooltip-demo","title":"Tooltip","name":"variant-nine-tooltip-demo","studyComponent":"Tooltip"},
  {"id":"nine-tooltip-custom-position-demo","title":"Tooltip custom position","name":"variant-nine-tooltip-custom-position-demo","studyComponent":"Tooltip"},
  {"id":"nine-sheet-demo","title":"Sheet","name":"variant-nine-sheet-demo","studyComponent":"Drawer"},
  {"id":"nine-sheet-sides-demo","title":"Sheet sides","name":"variant-nine-sheet-sides-demo","studyComponent":"Drawer"},
  {"id":"nine-pagination-demo","title":"Pagination","name":"variant-nine-pagination-demo","studyComponent":"Pagination"},
  {"id":"nine-dropdown-menu-demo","title":"Dropdown menu","name":"variant-nine-dropdown-menu-demo","studyComponent":"Menu"},
  {"id": "nine-calendar-demo", "title": "Calendar", "name": "variant-nine-calendar-demo", "studyComponent": "Calendar"},
  {"id": "nine-calendar-disabled-demo", "title": "Calendar disabled", "name": "variant-nine-calendar-disabled-demo", "studyComponent": "DatePicker"},
  {"id": "nine-calendar-multiple-demo", "title": "Calendar multiple", "name": "variant-nine-calendar-multiple-demo", "studyComponent": "Calendar"},
  {"id": "nine-calendar-range-demo", "title": "Calendar range", "name": "variant-nine-calendar-range-demo", "studyComponent": "RangeCalendar"},
  {"id": "nine-calendar-single-demo", "title": "Calendar single", "name": "variant-nine-calendar-single-demo", "studyComponent": "DatePicker"},
  {"id": "uiable-calendar-basic", "title": "Calendar Basic", "name": "variant-uiable-calendar-basic", "studyComponent": "DatePicker"},
  {"id": "uiable-calendar-booked-dates", "title": "Calendar Booked Dates", "name": "variant-uiable-calendar-booked-dates", "studyComponent": "DatePicker"},
  {"id": "uiable-calendar-caption", "title": "Calendar Caption", "name": "variant-uiable-calendar-caption", "studyComponent": "Calendar"},
  {"id": "uiable-calendar-custom-days", "title": "Calendar Custom Days", "name": "variant-uiable-calendar-custom-days", "studyComponent": "RangeCalendar"},
  {"id": "uiable-calendar-dialog", "title": "Calendar Dialog", "name": "variant-uiable-calendar-dialog", "studyComponent": "Calendar"},
  {"id": "uiable-calendar-multiple", "title": "Calendar Multiple", "name": "variant-uiable-calendar-multiple", "studyComponent": "Calendar"},
  {"id": "uiable-calendar-presets", "title": "Calendar Presets", "name": "variant-uiable-calendar-presets", "studyComponent": "Calendar"},
  {"id": "uiable-calendar-range", "title": "Calendar Range", "name": "variant-uiable-calendar-range", "studyComponent": "RangeCalendar"},
  {"id": "uiable-calendar-right-navigation", "title": "Calendar Right Navigation", "name": "variant-uiable-calendar-right-navigation", "studyComponent": "DatePicker"},
  {"id": "uiable-calendar-time", "title": "Calendar Time", "name": "variant-uiable-calendar-time", "studyComponent": "DatePicker"},
  {"id": "uiable-calendar-week-numbers", "title": "Calendar Week Numbers", "name": "variant-uiable-calendar-week-numbers", "studyComponent": "Calendar"},
  {"id": "uiable-calendar-hijri", "title": "Persian Solar Hijri Calendar", "name": "variant-uiable-calendar-hijri", "studyComponent": "Calendar"},
  {"id": "button-default", "title": "Primary button", "name": "variant-button-default", "studyComponent": "Button"},
  {"id": "button-secondary", "title": "Secondary button", "name": "variant-button-secondary", "studyComponent": "Button"},
  {"id": "button-outline", "title": "Outline button", "name": "variant-button-outline", "studyComponent": "Button"},
  {"id": "button-quiet", "title": "Quiet button", "name": "variant-button-quiet", "studyComponent": "Button"},
  {"id": "button-inline-link", "title": "Inline action link", "name": "variant-button-inline-link", "studyComponent": "Button"},
  {"id": "button-danger", "title": "Destructive button", "name": "variant-button-danger", "studyComponent": "Button"},
  {"id": "uiable-button-default", "title": "Button Default", "name": "variant-uiable-button-default", "studyComponent": "Button"},
  {"id": "uiable-button-destructive", "title": "Button Destructive", "name": "variant-uiable-button-destructive", "studyComponent": "Button"},
  {"id": "uiable-button-ghost", "title": "Button Ghost", "name": "variant-uiable-button-ghost", "studyComponent": "Button"},
  {"id": "uiable-button-link", "title": "Button Link", "name": "variant-uiable-button-link", "studyComponent": "Button"},
  {"id": "uiable-button-outline", "title": "Button Outline", "name": "variant-uiable-button-outline", "studyComponent": "Button"},
  {"id": "uiable-button-secondary", "title": "Button Secondary", "name": "variant-uiable-button-secondary", "studyComponent": "Button"},
  {"id": "uiable-button-render", "title": "Button Render", "name": "variant-uiable-button-render", "studyComponent": "Button"},
  {"id": "button-icon-only", "title": "Outline icon button", "name": "variant-button-icon-only", "studyComponent": "Button"},
  {"id": "uiable-button-icon", "title": "Button Icon", "name": "variant-uiable-button-icon", "studyComponent": "Button"},
  {"id": "uiable-button-with-badge", "title": "Button With Badge", "name": "variant-uiable-button-with-badge", "studyComponent": "Button"},
  {"id": "uiable-button-with-icon", "title": "Button With Icon", "name": "variant-uiable-button-with-icon", "studyComponent": "Button"},
  {"id": "button-sizes", "title": "Button size scale", "name": "variant-button-sizes", "studyComponent": "Button"},
  {"id": "uiable-button-size", "title": "Button Size", "name": "variant-uiable-button-size", "studyComponent": "Button"},
  {"id": "button-pending", "title": "Pending button", "name": "variant-button-pending", "studyComponent": "Button"},
  {"id": "uiable-button-spinner", "title": "Button Spinner", "name": "variant-uiable-button-spinner", "studyComponent": "Button"},
  {"id": "uiable-spinner-button", "title": "Spinner Button", "name": "variant-uiable-spinner-button", "studyComponent": "Button"},
  {"id": "uiable-button-animated", "title": "Button Animated", "name": "variant-uiable-button-animated", "studyComponent": "Button"},
  {"id": "uiable-button-animated-border", "title": "Button Animated Border", "name": "variant-uiable-button-animated-border", "studyComponent": "Button"},
  {"id": "uiable-button-animated-gradient", "title": "Button Animated Gradient", "name": "variant-uiable-button-animated-gradient", "studyComponent": "Button"},
  {"id": "uiable-button-social", "title": "Button Social", "name": "variant-uiable-button-social", "studyComponent": "Button"},
  {"id": "uiable-button-ai", "title": "Button Ai", "name": "variant-uiable-button-ai", "studyComponent": "Button"},
  {"id": "uiable-button-contextual-feedback", "title": "Button Contextual Feedback", "name": "variant-uiable-button-contextual-feedback", "studyComponent": "Button"},
  {"id": "uiable-kbd-button", "title": "Kbd Button", "name": "variant-uiable-kbd-button", "studyComponent": "Button"},
  {"id": "nine-toggle-custom-control-demo", "title": "Toggle custom control", "name": "variant-nine-toggle-custom-control-demo", "studyComponent": "Button"},
  {"id": "nine-toggle-demo", "title": "Toggle", "name": "variant-nine-toggle-demo", "studyComponent": "Button"},
  {"id": "nine-toggle-disabled-demo", "title": "Toggle disabled", "name": "variant-nine-toggle-disabled-demo", "studyComponent": "Button"},
  {"id": "nine-toggle-outline-demo", "title": "Toggle outline", "name": "variant-nine-toggle-outline-demo", "studyComponent": "Button"},
  {"id": "nine-toggle-sizes-demo", "title": "Toggle sizes", "name": "variant-nine-toggle-sizes-demo", "studyComponent": "Button"},
  {"id": "uiable-button-toggle", "title": "Button Toggle", "name": "variant-uiable-button-toggle", "studyComponent": "Button"},
  {"id": "uiable-toggle-animated", "title": "Toggle Animated", "name": "variant-uiable-toggle-animated", "studyComponent": "Button"},
  {"id": "uiable-toggle-disabled", "title": "Toggle Disabled", "name": "variant-uiable-toggle-disabled", "studyComponent": "Button"},
  {"id": "uiable-toggle-icon", "title": "Toggle Icon", "name": "variant-uiable-toggle-icon", "studyComponent": "Button"},
  {"id": "uiable-toggle-outline", "title": "Toggle Outline", "name": "variant-uiable-toggle-outline", "studyComponent": "Button"},
  {"id": "uiable-toggle-sizes", "title": "Toggle Sizes", "name": "variant-uiable-toggle-sizes", "studyComponent": "Button"},
  {"id": "uiable-toggle-text", "title": "Toggle Text", "name": "variant-uiable-toggle-text", "studyComponent": "Button"},
  {"id": "alert-default", "title": "Default alert", "name": "variant-alert-default", "studyComponent": "Alert"},
  {"id": "alert-info", "title": "Informational alert", "name": "variant-alert-info", "studyComponent": "Alert"},
  {"id": "alert-success", "title": "Success alert", "name": "variant-alert-success", "studyComponent": "Alert"},
  {"id": "alert-warning", "title": "Warning alert", "name": "variant-alert-warning", "studyComponent": "Alert"},
  {"id": "alert-danger", "title": "Danger alert", "name": "variant-alert-danger", "studyComponent": "Alert"},
  {"id": "uiable-alert-basic", "title": "Alert Basic", "name": "variant-uiable-alert-basic", "studyComponent": "Alert"},
  {"id": "uiable-alert-destructive", "title": "Alert Destructive", "name": "variant-uiable-alert-destructive", "studyComponent": "Alert"},
  {"id": "uiable-alert-colors", "title": "Alert Colors", "name": "variant-uiable-alert-colors", "studyComponent": "Alert"},
  {"id": "uiable-alert-dismissible-danger", "title": "Alert Dismissible Danger", "name": "variant-uiable-alert-dismissible-danger", "studyComponent": "Alert"},
  {"id": "uiable-alert-dismissible-dark", "title": "Alert Dismissible Dark", "name": "variant-uiable-alert-dismissible-dark", "studyComponent": "Alert"},
  {"id": "uiable-alert-dismissible-info", "title": "Alert Dismissible Info", "name": "variant-uiable-alert-dismissible-info", "studyComponent": "Alert"},
  {"id": "uiable-alert-dismissible-primary", "title": "Alert Dismissible Primary", "name": "variant-uiable-alert-dismissible-primary", "studyComponent": "Alert"},
  {"id": "uiable-alert-dismissible-secondary", "title": "Alert Dismissible Secondary", "name": "variant-uiable-alert-dismissible-secondary", "studyComponent": "Alert"},
  {"id": "uiable-alert-dismissible-success", "title": "Alert Dismissible Success", "name": "variant-uiable-alert-dismissible-success", "studyComponent": "Alert"},
  {"id": "uiable-alert-dismissible-warning", "title": "Alert Dismissible Warning", "name": "variant-uiable-alert-dismissible-warning", "studyComponent": "Alert"},
  {"id": "alert-with-action", "title": "Connection alert with retry", "name": "variant-alert-with-action", "studyComponent": "Alert"},
  {"id": "uiable-alert-action", "title": "Alert Action", "name": "variant-uiable-alert-action", "studyComponent": "Alert"},
  {"id": "uiable-button-copy", "title": "Button Copy", "name": "variant-uiable-button-copy", "studyComponent": "Button"},
  {"id": "nine-combobox-demo", "title": "Combobox", "name": "variant-nine-combobox-demo", "studyComponent": "ComboBox"},
  {"id": "nine-combobox-input-inside-popup-demo", "title": "Combobox input inside popup", "name": "variant-nine-combobox-input-inside-popup-demo", "studyComponent": "ComboBox"},
  {"id": "uiable-combobox-auto-highlight", "title": "Combobox Auto Highlight", "name": "variant-uiable-combobox-auto-highlight", "studyComponent": "ComboBox"},
  {"id": "uiable-combobox-autocomplete", "title": "Combobox Autocomplete", "name": "variant-uiable-combobox-autocomplete", "studyComponent": "ComboBox"},
  {"id": "uiable-combobox-basic", "title": "Combobox Basic", "name": "variant-uiable-combobox-basic", "studyComponent": "ComboBox"},
  {"id": "uiable-combobox-clear", "title": "Combobox Clear", "name": "variant-uiable-combobox-clear", "studyComponent": "ComboBox"},
  {"id": "uiable-combobox-custom", "title": "Combobox Custom", "name": "variant-uiable-combobox-custom", "studyComponent": "ComboBox"},
  {"id": "uiable-combobox-disabled", "title": "Combobox Disabled", "name": "variant-uiable-combobox-disabled", "studyComponent": "ComboBox"},
  {"id": "uiable-combobox-error", "title": "Combobox Error", "name": "variant-uiable-combobox-error", "studyComponent": "ComboBox"},
  {"id": "uiable-combobox-groups", "title": "Combobox Groups", "name": "variant-uiable-combobox-groups", "studyComponent": "ComboBox"},
  {"id": "uiable-combobox-input-group", "title": "Combobox Input Group", "name": "variant-uiable-combobox-input-group", "studyComponent": "ComboBox"},
  {"id": "uiable-combobox-invalid", "title": "Combobox Invalid", "name": "variant-uiable-combobox-invalid", "studyComponent": "ComboBox"},
  {"id": "uiable-combobox-popup", "title": "Combobox Popup", "name": "variant-uiable-combobox-popup", "studyComponent": "ComboBox"},
  {"id": "uiable-combobox-user", "title": "Combobox User", "name": "variant-uiable-combobox-user", "studyComponent": "ComboBox"},
  {"id": "uiable-item-avatar", "title": "Item Avatar", "name": "variant-uiable-item-avatar", "studyComponent": "ActionList"},
  {"id": "uiable-item-background", "title": "Item Background", "name": "variant-uiable-item-background", "studyComponent": "ActionList"},
  {"id": "uiable-item-checkbox", "title": "Item Checkbox", "name": "variant-uiable-item-checkbox", "studyComponent": "ActionList"},
  {"id": "uiable-item-dropdown", "title": "Item Dropdown", "name": "variant-uiable-item-dropdown", "studyComponent": "ActionList"},
  {"id": "uiable-item-group", "title": "Item Group", "name": "variant-uiable-item-group", "studyComponent": "ActionList"},
  {"id": "uiable-item-header", "title": "Item Header", "name": "variant-uiable-item-header", "studyComponent": "ActionList"},
  {"id": "uiable-item-icon", "title": "Item Icon", "name": "variant-uiable-item-icon", "studyComponent": "ActionList"},
  {"id": "uiable-item-image", "title": "Item Image", "name": "variant-uiable-item-image", "studyComponent": "ActionList"},
  {"id": "uiable-item-link", "title": "Item Link", "name": "variant-uiable-item-link", "studyComponent": "ActionList"},
  {"id": "uiable-item-separator", "title": "Item Separator", "name": "variant-uiable-item-separator", "studyComponent": "ActionList"},
  {"id": "uiable-item-size", "title": "Item Size", "name": "variant-uiable-item-size", "studyComponent": "ActionList"},
  {"id": "uiable-item-switch", "title": "Item Switch", "name": "variant-uiable-item-switch", "studyComponent": "ActionList"},
  {"id": "uiable-item-variant", "title": "Item Variant", "name": "variant-uiable-item-variant", "studyComponent": "ActionList"},
  {"id": "uiable-muted-item-group", "title": "Muted Item Group", "name": "variant-uiable-muted-item-group", "studyComponent": "ActionList"},
  {"id": "uiable-outline-item-group", "title": "Outline Item Group", "name": "variant-uiable-outline-item-group", "studyComponent": "ActionList"},
  {"id": "nine-input-with-icons-demo", "title": "Input with icons", "name": "variant-nine-input-with-icons-demo", "studyComponent": "Input"},
  {"id": "uiable-input-badge", "title": "Input Badge", "name": "variant-uiable-input-badge", "studyComponent": "Input"},
  {"id": "uiable-input-button-group", "title": "Input Button Group", "name": "variant-uiable-input-button-group", "studyComponent": "Input"},
  {"id": "uiable-input-inline", "title": "Input Inline", "name": "variant-uiable-input-inline", "studyComponent": "Input"},
  {"id": "uiable-input-fieldgroup", "title": "Input Fieldgroup", "name": "variant-uiable-input-fieldgroup", "studyComponent": "Input"},
  {"id": "uiable-input-grid", "title": "Input Grid", "name": "variant-uiable-input-grid", "studyComponent": "Input"},
  {"id": "uiable-input-form", "title": "Input Form", "name": "variant-uiable-input-form", "studyComponent": "Input"},
  {"id": "uiable-input-range", "title": "Input Range", "name": "variant-uiable-input-range", "studyComponent": "Input"},
  {"id": "uiable-input-file", "title": "Input File", "name": "variant-uiable-input-file", "studyComponent": "Input"},
  {"id": "uiable-input-validation", "title": "Input Validation", "name": "variant-uiable-input-validation", "studyComponent": "Input"},
  {"id": "uiable-field-fieldset", "title": "Field Fieldset", "name": "variant-uiable-field-fieldset", "studyComponent": "Input"},
  {"id": "uiable-field-input", "title": "Field Input", "name": "variant-uiable-field-input", "studyComponent": "Input"},
  {"id": "uiable-button-group-dropdown", "title": "Button Group Dropdown", "name": "variant-uiable-button-group-dropdown", "studyComponent": "ButtonGroup"},
  {"id": "uiable-button-group-input-group", "title": "Button Group Input Group", "name": "variant-uiable-button-group-input-group", "studyComponent": "ButtonGroup"},
  {"id": "uiable-button-group-nested", "title": "Button Group Nested", "name": "variant-uiable-button-group-nested", "studyComponent": "ButtonGroup"},
  {"id": "uiable-button-group-popover", "title": "Button Group Popover", "name": "variant-uiable-button-group-popover", "studyComponent": "ButtonGroup"},
  {"id": "uiable-button-group-select", "title": "Button Group Select", "name": "variant-uiable-button-group-select", "studyComponent": "ButtonGroup"},
  {"id": "uiable-button-group-social", "title": "Button Group Social", "name": "variant-uiable-button-group-social", "studyComponent": "ButtonGroup"},
  {"id": "uiable-button-group-toolbar", "title": "Button Group Toolbar", "name": "variant-uiable-button-group-toolbar", "studyComponent": "ButtonGroup"},
  {"id": "uiable-button-group-icon", "title": "Button Group Icon", "name": "variant-uiable-button-group-icon", "studyComponent": "ButtonGroup"},
  {"id": "uiable-button-group-input", "title": "Button Group Input", "name": "variant-uiable-button-group-input", "studyComponent": "ButtonGroup"},
  {"id": "uiable-button-group-orientation", "title": "Button Group Orientation", "name": "variant-uiable-button-group-orientation", "studyComponent": "ButtonGroup"},
  {"id": "uiable-button-group-size", "title": "Button Group Size", "name": "variant-uiable-button-group-size", "studyComponent": "ButtonGroup"},
  {"id": "uiable-button-group-split", "title": "Button Group Split", "name": "variant-uiable-button-group-split", "studyComponent": "ButtonGroup"},
  {"id": "nine-command-demo", "title": "Command", "name": "variant-nine-command-demo", "studyComponent": "CommandPalette"},
  {"id": "nine-command-dialog-demo", "title": "Command dialog", "name": "variant-nine-command-dialog-demo", "studyComponent": "CommandPalette"},
  {"id": "uiable-command-basic", "title": "Command Basic", "name": "variant-uiable-command-basic", "studyComponent": "CommandPalette"},
  {"id": "uiable-command-developer-actions", "title": "Command Developer Actions", "name": "variant-uiable-command-developer-actions", "studyComponent": "CommandPalette"},
  {"id": "uiable-command-dialog", "title": "Command Dialog", "name": "variant-uiable-command-dialog", "studyComponent": "CommandPalette"},
  {"id": "uiable-command-groups", "title": "Command Groups", "name": "variant-uiable-command-groups", "studyComponent": "CommandPalette"},
  {"id": "uiable-command-invite-members", "title": "Command Invite Members", "name": "variant-uiable-command-invite-members", "studyComponent": "CommandPalette"},
  {"id": "uiable-command-scrollable", "title": "Command Scrollable", "name": "variant-uiable-command-scrollable", "studyComponent": "CommandPalette"},
  {"id": "uiable-command-search-filter", "title": "Command Search Filter", "name": "variant-uiable-command-search-filter", "studyComponent": "CommandPalette"},
  {"id": "uiable-command-shortcuts", "title": "Command Shortcuts", "name": "variant-uiable-command-shortcuts", "studyComponent": "CommandPalette"},
  {"id": "uiable-command-with-description", "title": "Command With Description", "name": "variant-uiable-command-with-description", "studyComponent": "CommandPalette"},
  {"id": "uiable-typography-blockquote", "title": "Typography Blockquote", "name": "variant-uiable-typography-blockquote", "studyComponent": "TypographyBlock"},
  {"id": "uiable-typography-inline-code", "title": "Typography Inline Code", "name": "variant-uiable-typography-inline-code", "studyComponent": "TypographyBlock"},
  {"id": "uiable-typography-italic", "title": "Typography Italic", "name": "variant-uiable-typography-italic", "studyComponent": "TypographyBlock"},
  {"id": "uiable-typography-large", "title": "Typography Large", "name": "variant-uiable-typography-large", "studyComponent": "TypographyBlock"},
  {"id": "uiable-typography-lead", "title": "Typography Lead", "name": "variant-uiable-typography-lead", "studyComponent": "TypographyBlock"},
  {"id": "uiable-typography-link", "title": "Typography Link", "name": "variant-uiable-typography-link", "studyComponent": "TypographyBlock"},
  {"id": "uiable-typography-list", "title": "Typography List", "name": "variant-uiable-typography-list", "studyComponent": "TypographyBlock"},
  {"id": "uiable-typography-muted", "title": "Typography Muted", "name": "variant-uiable-typography-muted", "studyComponent": "TypographyBlock"},
  {"id": "uiable-typography-p", "title": "Typography P", "name": "variant-uiable-typography-p", "studyComponent": "TypographyBlock"},
  {"id": "uiable-typography-small", "title": "Typography Small", "name": "variant-uiable-typography-small", "studyComponent": "TypographyBlock"},
  {"id": "nine-toggle-group-demo", "title": "Toggle group", "name": "variant-nine-toggle-group-demo", "studyComponent": "SegmentedControl"},
  {"id": "nine-toggle-group-multiple-demo", "title": "Toggle group multiple", "name": "variant-nine-toggle-group-multiple-demo", "studyComponent": "SegmentedControl"},
  {"id": "uiable-toggle-group-animated-toolbar", "title": "Toggle Group Animated Toolbar", "name": "variant-uiable-toggle-group-animated-toolbar", "studyComponent": "SegmentedControl"},
  {"id": "uiable-toggle-group-disabled", "title": "Toggle Group Disabled", "name": "variant-uiable-toggle-group-disabled", "studyComponent": "SegmentedControl"},
  {"id": "uiable-toggle-group-filled-icon", "title": "Toggle Group Filled Icon", "name": "variant-uiable-toggle-group-filled-icon", "studyComponent": "SegmentedControl"},
  {"id": "uiable-toggle-group-font-weight-selector", "title": "Toggle Group Font Weight Selector", "name": "variant-uiable-toggle-group-font-weight-selector", "studyComponent": "SegmentedControl"},
  {"id": "uiable-toggle-group-outline", "title": "Toggle Group Outline", "name": "variant-uiable-toggle-group-outline", "studyComponent": "SegmentedControl"},
  {"id": "uiable-toggle-group-sizes", "title": "Toggle Group Sizes", "name": "variant-uiable-toggle-group-sizes", "studyComponent": "SegmentedControl"},
  {"id": "uiable-toggle-group-spacing", "title": "Toggle Group Spacing", "name": "variant-uiable-toggle-group-spacing", "studyComponent": "SegmentedControl"},
  {"id": "uiable-toggle-group-vertical", "title": "Toggle Group Vertical", "name": "variant-uiable-toggle-group-vertical", "studyComponent": "SegmentedControl"},
  {"id": "nine-phone-input-default-country-demo", "title": "Phone input default country", "name": "variant-nine-phone-input-default-country-demo", "studyComponent": "PhoneInput"},
  {"id": "nine-phone-input-demo", "title": "Phone input", "name": "variant-nine-phone-input-demo", "studyComponent": "PhoneInput"},
  {"id": "nine-phone-input-form-demo", "title": "Phone input form", "name": "variant-nine-phone-input-form-demo", "studyComponent": "PhoneInput"},
  {"id": "nine-phone-input-formatting-value-demo", "title": "Phone input formatting value", "name": "variant-nine-phone-input-formatting-value-demo", "studyComponent": "PhoneInput"},
  {"id": "nine-phone-input-initial-value-format-demo", "title": "Phone input initial value format", "name": "variant-nine-phone-input-initial-value-format-demo", "studyComponent": "PhoneInput"},
  {"id": "nine-phone-input-international-demo", "title": "Phone input international", "name": "variant-nine-phone-input-international-demo", "studyComponent": "PhoneInput"},
  {"id": "nine-phone-input-internationalization-demo", "title": "Phone input internationalization", "name": "variant-nine-phone-input-internationalization-demo", "studyComponent": "PhoneInput"},
  {"id": "nine-phone-input-national-demo", "title": "Phone input national", "name": "variant-nine-phone-input-national-demo", "studyComponent": "PhoneInput"},
  {"id": "nine-phone-input-with-validation-demo", "title": "Phone input with validation", "name": "variant-nine-phone-input-with-validation-demo", "studyComponent": "PhoneInput"},
  {"id": "uiable-input-select", "title": "Input Select", "name": "variant-uiable-input-select", "studyComponent": "PhoneInput"},
  {"id": "uiable-empty-background", "title": "Empty Background", "name": "variant-uiable-empty-background", "studyComponent": "EmptyState"},
  {"id": "uiable-empty-card", "title": "Empty Card", "name": "variant-uiable-empty-card", "studyComponent": "EmptyState"},
  {"id": "uiable-empty-no-search-result", "title": "Empty No Search Result", "name": "variant-uiable-empty-no-search-result", "studyComponent": "EmptyState"},
  {"id": "uiable-empty-outline", "title": "Empty Outline", "name": "variant-uiable-empty-outline", "studyComponent": "EmptyState"},
  {"id": "uiable-empty-with-large-icon", "title": "Empty With Large Icon", "name": "variant-uiable-empty-with-large-icon", "studyComponent": "EmptyState"},
  {"id": "uiable-empty-avatar", "title": "Empty Avatar", "name": "variant-uiable-empty-avatar", "studyComponent": "EmptyState"},
  {"id": "uiable-empty-avatar-group", "title": "Empty Avatar Group", "name": "variant-uiable-empty-avatar-group", "studyComponent": "EmptyState"},
  {"id": "uiable-empty-input-group", "title": "Empty Input Group", "name": "variant-uiable-empty-input-group", "studyComponent": "EmptyState"},
  {"id": "uiable-spinner-empty", "title": "Spinner Empty", "name": "variant-uiable-spinner-empty", "studyComponent": "EmptyState"},
  {"id": "nine-skeleton-demo", "title": "Skeleton", "name": "variant-nine-skeleton-demo", "studyComponent": "Skeleton"},
  {"id": "uiable-skeleton-avatar", "title": "Skeleton Avatar", "name": "variant-uiable-skeleton-avatar", "studyComponent": "Skeleton"},
  {"id": "uiable-skeleton-card", "title": "Skeleton Card", "name": "variant-uiable-skeleton-card", "studyComponent": "Skeleton"},
  {"id": "uiable-skeleton-chart", "title": "Skeleton Chart", "name": "variant-uiable-skeleton-chart", "studyComponent": "Skeleton"},
  {"id": "uiable-skeleton-form", "title": "Skeleton Form", "name": "variant-uiable-skeleton-form", "studyComponent": "Skeleton"},
  {"id": "uiable-skeleton-list", "title": "Skeleton List", "name": "variant-uiable-skeleton-list", "studyComponent": "Skeleton"},
  {"id": "uiable-skeleton-profile", "title": "Skeleton Profile", "name": "variant-uiable-skeleton-profile", "studyComponent": "Skeleton"},
  {"id": "uiable-skeleton-text", "title": "Skeleton Text", "name": "variant-uiable-skeleton-text", "studyComponent": "Skeleton"},
  {"id": "uiable-marker-bordered", "title": "Marker Bordered", "name": "variant-uiable-marker-bordered", "studyComponent": "Marker"},
  {"id": "uiable-marker-links", "title": "Marker Links", "name": "variant-uiable-marker-links", "studyComponent": "Marker"},
  {"id": "uiable-marker-separator", "title": "Marker Separator", "name": "variant-uiable-marker-separator", "studyComponent": "Marker"},
  {"id": "uiable-marker-shimmer", "title": "Marker Shimmer", "name": "variant-uiable-marker-shimmer", "studyComponent": "Marker"},
  {"id": "uiable-marker-status", "title": "Marker Status", "name": "variant-uiable-marker-status", "studyComponent": "Marker"},
  {"id": "uiable-marker-variants", "title": "Marker Variants", "name": "variant-uiable-marker-variants", "studyComponent": "Marker"},
  {"id": "uiable-marker-with-icon", "title": "Marker With Icon", "name": "variant-uiable-marker-with-icon", "studyComponent": "Marker"},
  {"id": "nine-toast-demo", "title": "Toast", "name": "variant-nine-toast-demo", "studyComponent": "ToastStack"},
  {"id": "nine-toast-action-demo", "title": "Toast action", "name": "variant-nine-toast-action-demo", "studyComponent": "ToastStack"},
  {"id": "nine-toast-promise-demo", "title": "Toast promise", "name": "variant-nine-toast-promise-demo", "studyComponent": "ToastStack"},
  {"id": "nine-toast-rich-colors-demo", "title": "Toast rich colors", "name": "variant-nine-toast-rich-colors-demo", "studyComponent": "ToastStack"},
  {"id": "nine-sonner-demo", "title": "Sonner", "name": "variant-nine-sonner-demo", "studyComponent": "ToastStack"},
  {"id": "nine-sonner-action-demo", "title": "Sonner action", "name": "variant-nine-sonner-action-demo", "studyComponent": "ToastStack"},
  {"id": "nine-sonner-promise-demo", "title": "Sonner promise", "name": "variant-nine-sonner-promise-demo", "studyComponent": "ToastStack"},
  {"id": "nine-sonner-rich-colors-demo", "title": "Sonner rich colors", "name": "variant-nine-sonner-rich-colors-demo", "studyComponent": "ToastStack"},
  {"id": "nine-autocomplete-async-demo", "title": "Autocomplete async", "name": "variant-nine-autocomplete-async-demo", "studyComponent": "Autocomplete"},
  {"id": "nine-autocomplete-autohighlight-demo", "title": "Autocomplete autohighlight", "name": "variant-nine-autocomplete-autohighlight-demo", "studyComponent": "Autocomplete"},
  {"id": "nine-autocomplete-demo", "title": "Autocomplete", "name": "variant-nine-autocomplete-demo", "studyComponent": "Autocomplete"},
  {"id": "nine-autocomplete-fuzzy-matcher-demo", "title": "Autocomplete fuzzy matcher", "name": "variant-nine-autocomplete-fuzzy-matcher-demo", "studyComponent": "Autocomplete"},
  {"id": "nine-autocomplete-groupped-demo", "title": "Autocomplete grouped", "name": "variant-nine-autocomplete-groupped-demo", "studyComponent": "Autocomplete"},
  {"id": "nine-autocomplete-inline-demo", "title": "Autocomplete inline", "name": "variant-nine-autocomplete-inline-demo", "studyComponent": "Autocomplete"},
  {"id": "nine-autocomplete-limit-results-demo", "title": "Autocomplete limit results", "name": "variant-nine-autocomplete-limit-results-demo", "studyComponent": "Autocomplete"},
  {"id": "nine-autocomplete-virtualized-demo", "title": "Autocomplete virtualized", "name": "variant-nine-autocomplete-virtualized-demo", "studyComponent": "Autocomplete"},
  {"id": "nine-date-picker-demo", "title": "Date picker", "name": "variant-nine-date-picker-demo", "studyComponent": "DatePicker"},
  {"id": "uiable-date-picker-basic", "title": "Date Picker Basic", "name": "variant-uiable-date-picker-basic", "studyComponent": "DatePicker"},
  {"id": "uiable-date-picker-disabled", "title": "Date Picker Disabled", "name": "variant-uiable-date-picker-disabled", "studyComponent": "DatePicker"},
  {"id": "uiable-date-picker-input", "title": "Date Picker Input", "name": "variant-uiable-date-picker-input", "studyComponent": "DatePicker"},
  {"id": "uiable-date-picker-neutral", "title": "Date Picker Neutral", "name": "variant-uiable-date-picker-neutral", "studyComponent": "DatePicker"},
  {"id": "uiable-date-picker-time", "title": "Date Picker Time", "name": "variant-uiable-date-picker-time", "studyComponent": "DatePicker"},
  {"id": "nine-carousel-demo", "title": "Carousel basics", "name": "variant-nine-carousel-demo", "studyComponent": "Carousel"},
  {"id": "nine-carousel-looped-demo", "title": "Looping carousel", "name": "variant-nine-carousel-looped-demo", "studyComponent": "Carousel"},
  {"id": "nine-carousel-multiple-demo", "title": "Two-slide carousel", "name": "variant-nine-carousel-multiple-demo", "studyComponent": "Carousel"},
  {"id": "nine-carousel-thumbnail-demo", "title": "Thumbnail navigation", "name": "variant-nine-carousel-thumbnail-demo", "studyComponent": "Carousel"},
  {"id": "nine-carousel-vertical-demo", "title": "Vertical looping carousel", "name": "variant-nine-carousel-vertical-demo", "studyComponent": "Carousel"},
  {"id": "nine-kbd-demo", "title": "Kbd", "name": "variant-nine-kbd-demo", "studyComponent": "KeyChord"},
  {"id": "uiable-kbd-arrow-keys", "title": "Kbd Arrow Keys", "name": "variant-uiable-kbd-arrow-keys", "studyComponent": "KeyChord"},
  {"id": "uiable-kbd-function-keys", "title": "Kbd Function Keys", "name": "variant-uiable-kbd-function-keys", "studyComponent": "KeyChord"},
  {"id": "uiable-kbd-group", "title": "Kbd Group", "name": "variant-uiable-kbd-group", "studyComponent": "KeyChord"},
  {"id": "uiable-kbd-shortcut-keys", "title": "Kbd Shortcut Keys", "name": "variant-uiable-kbd-shortcut-keys", "studyComponent": "KeyChord"},
  {"id": "nine-separator-demo", "title": "Separator", "name": "variant-nine-separator-demo", "studyComponent": "Separator"},
  {"id": "uiable-separator-list", "title": "Separator List", "name": "variant-uiable-separator-list", "studyComponent": "Separator"},
  {"id": "uiable-separator-menu", "title": "Separator Menu", "name": "variant-uiable-separator-menu", "studyComponent": "Separator"},
  {"id": "uiable-separator-stats", "title": "Separator Stats", "name": "variant-uiable-separator-stats", "studyComponent": "Separator"},
  {"id": "uiable-separator-vertical", "title": "Separator Vertical", "name": "variant-uiable-separator-vertical", "studyComponent": "Separator"},
  {"id": "uiable-separator-with-text", "title": "Separator With Text", "name": "variant-uiable-separator-with-text", "studyComponent": "Separator"},
  {"id": "uiable-spinner-badge", "title": "Spinner Badge", "name": "variant-uiable-spinner-badge", "studyComponent": "Spinner"},
  {"id": "uiable-spinner-custom", "title": "Spinner Custom", "name": "variant-uiable-spinner-custom", "studyComponent": "Spinner"},
  {"id": "uiable-spinner-size", "title": "Spinner Size", "name": "variant-uiable-spinner-size", "studyComponent": "Spinner"},
  {"id": "uiable-spinner-size-custom", "title": "Spinner Size Custom", "name": "variant-uiable-spinner-size-custom", "studyComponent": "Spinner"},
  {"id": "uiable-spinner-size-small", "title": "Spinner Size Small", "name": "variant-uiable-spinner-size-small", "studyComponent": "Spinner"},
  {"id": "nine-checkbox-demo", "title": "Checkbox", "name": "variant-nine-checkbox-demo", "studyComponent": "Checkbox"},
  {"id": "nine-checkbox-disabled-demo", "title": "Checkbox disabled", "name": "variant-nine-checkbox-disabled-demo", "studyComponent": "Checkbox"},
  {"id": "nine-checkbox-error-demo", "title": "Checkbox error", "name": "variant-nine-checkbox-error-demo", "studyComponent": "Checkbox"},
  {"id": "nine-checkbox-with-label-demo", "title": "Checkbox with label", "name": "variant-nine-checkbox-with-label-demo", "studyComponent": "Checkbox"},
  {"id": "uiable-native-select-disabled", "title": "Native Select Disabled", "name": "variant-uiable-native-select-disabled", "studyComponent": "Select"},
  {"id": "uiable-native-select-groups", "title": "Native Select Groups", "name": "variant-uiable-native-select-groups", "studyComponent": "Select"},
  {"id": "uiable-native-select-invalid", "title": "Native Select Invalid", "name": "variant-uiable-native-select-invalid", "studyComponent": "Select"},
  {"id": "uiable-field-select", "title": "Field Select", "name": "variant-uiable-field-select", "studyComponent": "Select"},
  {"id": "nine-combobox-creatable-demo", "title": "Combobox creatable", "name": "variant-nine-combobox-creatable-demo", "studyComponent": "MultiSelect"},
  {"id": "nine-combobox-multiple-demo", "title": "Combobox multiple", "name": "variant-nine-combobox-multiple-demo", "studyComponent": "MultiSelect"},
  {"id": "uiable-combobox-multiple", "title": "Combobox Multiple", "name": "variant-uiable-combobox-multiple", "studyComponent": "MultiSelect"},
  {"id": "uiable-combobox-with-checkbox", "title": "Combobox With Checkbox", "name": "variant-uiable-combobox-with-checkbox", "studyComponent": "MultiSelect"},
  {"id": "nine-aspect-ratio-demo", "title": "Aspect ratio", "name": "variant-nine-aspect-ratio-demo", "studyComponent": "AspectRatio"},
  {"id": "uiable-aspect-ratio-cinematic", "title": "Aspect Ratio Cinematic", "name": "variant-uiable-aspect-ratio-cinematic", "studyComponent": "AspectRatio"},
  {"id": "uiable-aspect-ratio-portrait", "title": "Aspect Ratio Portrait", "name": "variant-uiable-aspect-ratio-portrait", "studyComponent": "AspectRatio"},
  {"id": "uiable-aspect-ratio-square", "title": "Aspect Ratio Square", "name": "variant-uiable-aspect-ratio-square", "studyComponent": "AspectRatio"},
  {"id": "uiable-timeline-basic", "title": "Timeline Basic", "name": "variant-uiable-timeline-basic", "studyComponent": "Timeline"},
  {"id": "uiable-timeline-collapsible", "title": "Timeline Collapsible", "name": "variant-uiable-timeline-collapsible", "studyComponent": "Timeline"},
  {"id": "uiable-timeline-horizontal", "title": "Timeline Horizontal", "name": "variant-uiable-timeline-horizontal", "studyComponent": "Timeline"},
  {"id": "uiable-timeline-status", "title": "Timeline Status", "name": "variant-uiable-timeline-status", "studyComponent": "Timeline"},
  {"id": "accordion-independent", "title": "Independent disclosures", "name": "variant-accordion-independent", "studyComponent": "Accordion"},
  {"id": "accordion-exclusive", "title": "Exclusive disclosure group", "name": "variant-accordion-exclusive", "studyComponent": "Accordion"},
  {"id": "nine-collapsible-demo", "title": "Collapsible", "name": "variant-nine-collapsible-demo", "studyComponent": "Accordion"},
  {"id": "dialog-nested", "title": "Nested profile dialogs", "name": "variant-dialog-nested", "studyComponent": "Dialog"},
  {"id": "dialog-details", "title": "Details dialog", "name": "variant-dialog-details", "studyComponent": "Dialog"},
  {"id": "alert-dialog-destructive", "title": "Destructive confirmation", "name": "variant-alert-dialog-destructive", "studyComponent": "Dialog"},
  {"id": "panes-block", "title": "Vertical split", "name": "variant-panes-block", "studyComponent": "ResizablePane"},
  {"id": "panes-handle", "title": "Sidebar split with grip", "name": "variant-panes-handle", "studyComponent": "ResizablePane"},
  {"id": "panes-nested", "title": "Nested two-axis split", "name": "variant-panes-nested", "studyComponent": "ResizablePane"},
  {"id": "nine-context-menu-demo", "title": "Context menu", "name": "variant-nine-context-menu-demo", "studyComponent": "ContextMenu"},
  {"id": "nine-menubar-demo", "title": "Menubar", "name": "variant-nine-menubar-demo", "studyComponent": "MenuBar"},
  {"id": "nine-navigation-menu-demo", "title": "Navigation menu", "name": "variant-nine-navigation-menu-demo", "studyComponent": "Navigation"},
  {"id": "nine-drawer-demo", "title": "Drawer", "name": "variant-nine-drawer-demo", "studyComponent": "Drawer"},
  {"id": "nine-popover-demo", "title": "Popover", "name": "variant-nine-popover-demo", "studyComponent": "Popover"},
  {"id": "nine-preview-card-demo", "title": "Preview card", "name": "variant-nine-preview-card-demo", "studyComponent": "PreviewCard"},
  {"id": "nine-card-demo", "title": "Card", "name": "variant-nine-card-demo", "studyComponent": "Card"},
  {"id": "nine-card-with-image-demo", "title": "Card with image", "name": "variant-nine-card-with-image-demo", "studyComponent": "Card"},
  {"id": "nine-toolbar-demo", "title": "Toolbar", "name": "variant-nine-toolbar-demo", "studyComponent": "Toolbar"},
  {"id": "nine-toolbar-file-explorer-demo", "title": "Toolbar file explorer", "name": "variant-nine-toolbar-file-explorer-demo", "studyComponent": "Toolbar"},
  {"id": "nine-form-demo", "title": "Form", "name": "variant-nine-form-demo", "studyComponent": "FormField"},
  {"id": "uiable-field-responsive", "title": "Field Responsive", "name": "variant-uiable-field-responsive", "studyComponent": "FormField"},
  {"id": "nine-number-field-demo", "title": "Number field", "name": "variant-nine-number-field-demo", "studyComponent": "NumberInput"},
  {"id": "nine-meter-demo", "title": "Meter", "name": "variant-nine-meter-demo", "studyComponent": "Meter"},
  {"id": "uiable-button-group-qty-select", "title": "Button Group Qty Select", "name": "variant-uiable-button-group-qty-select", "studyComponent": "QuantityInput"},
  {"id": "uiable-button-group-separator", "title": "Button Group Separator", "name": "variant-uiable-button-group-separator", "studyComponent": "Clipboard"},
  {"id": "uiable-date-picker-dob", "title": "Date Picker Dob", "name": "variant-uiable-date-picker-dob", "studyComponent": "Calendar"},
  {"id": "uiable-date-picker-natural-language", "title": "Date Picker Natural Language", "name": "variant-uiable-date-picker-natural-language", "studyComponent": "Calendar"},
  {"id": "uiable-date-picker-range", "title": "Date Picker Range", "name": "variant-uiable-date-picker-range", "studyComponent": "DateRangePicker"},
  {"id": "nine-checkbox-group-demo", "title": "Checkbox group", "name": "variant-nine-checkbox-group-demo", "studyComponent": "CheckboxGroup"},
  {"id": "uiable-field-checkbox", "title": "Field Checkbox", "name": "variant-uiable-field-checkbox", "studyComponent": "CheckboxGroup"},
  {"id": "uiable-field-choice-card", "title": "Field Choice Card", "name": "variant-uiable-field-choice-card", "studyComponent": "Radio"},
  {"id": "uiable-field-radio", "title": "Field Radio", "name": "variant-uiable-field-radio", "studyComponent": "Radio"},
  {"id": "uiable-field-group", "title": "Field Group", "name": "variant-uiable-field-group", "studyComponent": "Switch"},
  {"id": "uiable-field-switch", "title": "Field Switch", "name": "variant-uiable-field-switch", "studyComponent": "Switch"},
  {"id": "uiable-field-one-time-password-form", "title": "Field One Time Password Form", "name": "variant-uiable-field-one-time-password-form", "studyComponent": "OTPInput"},
  {"id": "uiable-field-slider", "title": "Field Slider", "name": "variant-uiable-field-slider", "studyComponent": "Slider"},
  {"id": "uiable-field-textarea", "title": "Field Textarea", "name": "variant-uiable-field-textarea", "studyComponent": "Textarea"},
  {"id": "uiable-spinner-input-group", "title": "Spinner Input Group", "name": "variant-uiable-spinner-input-group", "studyComponent": "InputGroup"},
  {"id": "uiable-kbd-input-group", "title": "Kbd Input Group", "name": "variant-uiable-kbd-input-group", "studyComponent": "InputGroup"},
  {"id": "uiable-kbd-tooltip", "title": "Kbd Tooltip", "name": "variant-uiable-kbd-tooltip", "studyComponent": "Tooltip"},
  {"id": "nine-emoji-picker-demo", "title": "Emoji picker", "name": "variant-nine-emoji-picker-demo", "studyComponent": "EmojiPicker"},
  {"id": "nine-emoji-picker-popover-demo", "title": "Emoji picker popover", "name": "variant-nine-emoji-picker-popover-demo", "studyComponent": "EmojiPicker"},
  {"id": "nine-autocomplete-row-demo", "title": "Autocomplete row", "name": "variant-nine-autocomplete-row-demo", "studyComponent": "EmojiPicker"},
  {"id": "nine-table-demo", "title": "Table", "name": "variant-nine-table-demo", "studyComponent": "Table"},
  {"id": "uiable-typography-table", "title": "Typography Table", "name": "variant-uiable-typography-table", "studyComponent": "Table"},
  {"id": "uiable-skeleton-table", "title": "Skeleton Table", "name": "variant-uiable-skeleton-table", "studyComponent": "Table"},
  {"id": "nine-scroll-area-demo", "title": "Scroll area", "name": "variant-nine-scroll-area-demo", "studyComponent": "ScrollView"},
  {"id": "nine-scroll-area-horizontal-demo", "title": "Scroll area horizontal", "name": "variant-nine-scroll-area-horizontal-demo", "studyComponent": "ScrollView"},
  {"id": "uiable-typography-typewriter", "title": "Typography Typewriter", "name": "variant-uiable-typography-typewriter", "studyComponent": "Typewriter"},
  {"id": "accordion-disabled", "title": "Unavailable disclosure", "name": "variant-accordion-disabled", "studyComponent": "Accordion"},
  {"id": "actions-horizontal", "title": "Horizontal actions", "name": "variant-actions-horizontal", "studyComponent": "ButtonGroup"},
  {"id": "actions-vertical", "title": "Vertical action rail", "name": "variant-actions-vertical", "studyComponent": "ButtonGroup"},
  {"id": "actions-icons", "title": "Icon-only actions", "name": "variant-actions-icons", "studyComponent": "ButtonGroup"},
  {"id": "actions-single-selection", "title": "Single selection", "name": "variant-actions-single-selection", "studyComponent": "SegmentedControl"},
  {"id": "actions-split", "title": "Split action and disclosure", "name": "variant-actions-split", "studyComponent": "ButtonGroup"},
  {"id": "button-leading-icon", "title": "Button with leading icon", "name": "variant-button-leading-icon", "studyComponent": "Button"},
  {"id": "panes-inline", "title": "Range-controlled horizontal split", "name": "variant-panes-inline", "studyComponent": "ResizablePane"}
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
