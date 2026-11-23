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

Available themes are `dark`, `light`, and `amber`. Apply one with `data-tui-theme` on a wrapper to scope the theme.
