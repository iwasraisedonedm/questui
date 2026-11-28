# Supported Environments

**Reviewed:** 2026-11-26
**Evidence source:** official runtime/framework guidance and the packed consumer fixture

This library intentionally publishes a narrow, tested compatibility contract. A successful package build in this workspace does not by itself establish a consumer version range.

## Current support contract

| Layer | Supported/tested contract | Evidence and limitation |
|---|---|---|
| Node.js | Node 22.23.4 or later in the 22.x line, Node 24.x, and Node 26.x | The packed consumer fixture passed locally on Node 22.23.4, 24.22.3, and 26.13.1. These were local package fixture runs, not a current hosted CI matrix. Astro's install guide requires `v22.23.4` or higher and excludes odd-numbered versions. Node lists 22, 24, and 26 as LTS on the review date. |
| Astro | `>=7.4.13 <8` | `packages/ui/package.json` declares the range. A fixture installs the actual packed archive and builds against Astro 7.4.13. Astro 5/6 and future major versions are not claimed. |
| Tailwind CSS | Tailwind CSS 4.3.5 with `@tailwindcss/vite` 4.3.5 | The fixture builds an Astro consumer using the documented Vite plugin, package stylesheet, and exported theme stylesheet. Other versions are not currently part of the fixture matrix. |
| Rendering | Astro static output (`output: 'static'`) | No server adapter is required for static output. The packed consumer verifies a static production build; [on-demand rendering](https://docs.astro.build/en/guides/on-demand-rendering/) is an optional consumer choice and adapter combinations are not claimed as tested support. |
| Browser baseline | Tailwind CSS v4 baseline: Chrome 111+, Safari 16.4+, and Firefox 128+ | This is the framework's documented minimum browser support, not an independently exercised matrix for every library component. The main interaction and axe suites run in Chromium. A separate reference-workbench smoke passed in Firefox 157.0 and Playwright WebKit 27.2 (390px outer rails, reflow, keyboard focus and state text); that is not whole-catalog or Safari certification. |

The range for the Astro peer dependency is intentionally narrower than the old `>=5.2.0` declaration: no packed artifact had established that earlier claim. Expand it only after the same consumer fixture passes at the proposed minimum and supported major lines.

## Focused keyboard check

`pnpm test:keyboard` exercises the docs skip link, native date grid, and dialog across Playwright Chromium, Firefox, and WebKit. See the [scope and results](KEYBOARD-AND-CSS-FAMILY-PROBE.md). This does not change the supported consumer version range or certify physical Safari, screen readers, or every component.

## Reproduce the package evidence

From the repository root:

```sh
pnpm test:consumer
```

The script creates a real `.tgz` from `packages/ui`, installs that artifact in a temporary project outside the workspace, resolves the exact fixture dependencies, builds the static Astro page, and checks the resulting HTML and CSS for named components, package component styling, Tailwind utilities, and theme tokens. It preserves the temporary fixture and archive path printed at the end for inspection.

The Astro, Tailwind, and plugin versions stay pinned to the verified fixture versions. Local evidence is from Node 22.23.4, 24.22.3, and 26.13.1. Hosted CI is not enabled. Physical touch, assistive technologies and deployed SSR/adapter coverage are not certified.

## Official references

- [Astro installation requirements](https://docs.astro.build/en/install-and-setup/) — Node.js v22.23.4 or newer; odd-numbered versions are unsupported.
- [Node.js release schedule](https://nodejs.org/en/about/previous-releases) — active LTS lines as reviewed on 2026-11-26.
- [Tailwind CSS Astro installation](https://tailwindcss.com/docs/installation/framework-guides/astro) — official Vite plugin setup.
- [Tailwind CSS compatibility](https://tailwindcss.com/docs/compatibility) — documented browser baseline and modern browser assumptions.
