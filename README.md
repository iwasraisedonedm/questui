# TUI Components

An Astro-native component framework for terminal-inspired interfaces. Components are authored in Astro, styled with Tailwind CSS v4, and use small browser-native enhancements where needed.

## Workspace

- `packages/ui` contains the installable Astro components and theme.
- `apps/docs` is the component showcase and documentation site. It also serves the shadcn-compatible registry at `/r`.

## Get started

```sh
pnpm install
pnpm dev
```

The development command builds the framework stylesheet and starts the showcase. To check the production output, run `pnpm build`.

## Components

The package exports 45 Astro components across typography, actions and status, forms, layout and navigation, overlays, and data display. Nine scoped theme presets are included: dark, light, amber, Catppuccin, Everforest, Gruvbox, Nord, Osmium, and Vitesse. Browse the rendered examples at `/components/`, review the props in [`docs/components/API.md`](docs/components/API.md), and see the source-backed reference inventory in [`docs/references/TUI-COMPONENT-REGISTRY.md`](docs/references/TUI-COMPONENT-REGISTRY.md).

Import the shared styles once in the site's global stylesheet:

```css
@import 'tailwindcss';
@import 'tui-components/styles.css';
```

Components render semantic HTML. Native browser controls provide form, disclosure, date, and dialog behavior; tabs and slider value readouts receive small progressive-enhancement scripts.
