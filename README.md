<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://ascii.rest/banner/questui.dark.svg?color=22d3ee,4493f8&amp;tagline=Components%20%7C%20Design%20%7C%20Build%20%7C%20Compose">
  <img alt="questui — Components | Design | Build | Compose" src="https://ascii.rest/banner/questui.svg?color=22d3ee,4493f8&amp;tagline=Components%20%7C%20Design%20%7C%20Build%20%7C%20Compose">
</picture>

----------

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://ascii.rest/banner/questui.dark.svg?color=22d3ee,4493f8&amp;tagline=Components%20%7C%20Design%20%7C%20Build%20%7C%20Compose">
  <img alt="questui — Components | Design | Build | Compose" src="https://ascii.rest/banner/questui.svg?color=22d3ee,4493f8&amp;tagline=Components%20%7C%20Design%20%7C%20Build%20%7C%20Compose">
</picture>

----------

# QuestUI

QuestUI is an Astro component framework for terminal inspired interfaces. Components render semantic HTML, use CSS and Tailwind CSS v4, and need no client framework for static presentation. Small browser native enhancements are used only for interactions that HTML and CSS cannot provide.

## Start

```sh
pnpm install --frozen-lockfile
pnpm dev
```

The docs site runs locally with the component directory at `/components/browse/`, organized into seven main categories. Each entry has a complete Astro usage example and copyable source from the shipped `.astro` component, including its styles and inline SVG where used. The [block atlas](/blocks/) presents composed page patterns, with two variants per type and copyable Astro source. The concise [catalog](/catalog/) links to these collections and current visual studies. See the [Astro package guide](packages/ui/README.md) for consumer setup.

## Workspace

- `packages/ui` — public Astro components, styles, themes, and design tokens.
- `apps/docs` — documentation, live examples, and the compact catalog.
- `packages/blocks` and `packages/widgets` — composable studies and data driven examples.
- `templates` — standalone Astro starter sources.

Import QuestUI's stylesheet after Tailwind in the consumer's global CSS:

```css
@import "tailwindcss";
@import "@questicles/questui/styles.css";
```

Components use native HTML semantics and forward supported native attributes. Astro and Tailwind CSS v4 are the supported integration path; browser and accessibility verification limits are recorded in [Supported Environments](docs/design/SUPPORTED-ENVIRONMENTS.md).

## Design and contribution

The product scope is in [PRODUCT.md](PRODUCT.md), visual direction in [CONCEPT.md](CONCEPT.md) and [design/DESIGN.md](design/DESIGN.md), and token ownership in [design/TOKENS.md](design/TOKENS.md). Start with [CONTRIBUTING.md](CONTRIBUTING.md) before changing components or tokens.

## Verification

```sh
pnpm quality
pnpm build
pnpm test:consumer
```

These checks cover formatting, linting, Astro and TypeScript diagnostics, generated design tokens, docs output, and a packed Astro consumer. Additional browser checks are documented in the contribution guide.

## Repository governance

[Contributing](CONTRIBUTING.md) · [Support](SUPPORT.md) · [Code of conduct](CODE_OF_CONDUCT.md) · [Security](SECURITY.md)
