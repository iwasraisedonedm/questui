# tui-components

Astro components for terminal-inspired interfaces. Components are server-rendered Astro files and do not require a client UI framework.

## Install

```sh
pnpm add tui-components astro tailwindcss @tailwindcss/vite
```

Enable Tailwind CSS v4 in `astro.config.mjs`:

```js
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  vite: { plugins: [tailwindcss()] },
});
```

Import the prebuilt component styles once from your global stylesheet:

```css
@import 'tailwindcss';
@import 'tui-components/styles.css';
```

The package stylesheet includes the Tailwind utilities used by the components and the terminal theme tokens. Import it after Tailwind in the consuming app.

## Use

```astro
---
import { Button, Card } from 'tui-components';
import 'tui-components/styles.css';
---

<main data-tui-theme="dark">
  <Card title="System status">
    <p>All services operational.</p>
    <Button>Open console</Button>
  </Card>
</main>
```

## Components

The package exports these Astro components:

- **Actions and status:** `ActionBar`, `ActionButton`, `Alert`, `Badge`, `Button`, `Loader`, `Message`, `Progress`, `Spinner`
- **Forms:** `Checkbox`, `ComboBox`, `DatePicker`, `Input`, `Radio`, `Range`, `Select`, `Slider`, `Switch`, `Textarea`, `Toggle`
- **Layout and navigation:** `Accordion`, `BreadCrumbs`, `Card`, `CardDouble`, `Divider`, `Grid`, `Menu`, `Navigation`, `Separator`, `SidebarLayout`, `Tabs`, `View`
- **Overlays and data display:** `Dialog`, `Drawer`, `Popover`, `Table`, `Tooltip`, `TreeView`
- **Typography and content:** `Code`, `CodeBlock`, `Heading`, `Label`, `Mark`, `Pre`, `Text`

## Themes

The stylesheet supports `dark`, `light`, `amber`, `catppuccin`, `everforest`, `gruvbox`, `nord`, `osmium`, and `vitesse`. Apply one with `data-tui-theme` on a wrapper to scope the theme.
