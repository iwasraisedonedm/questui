# Widget recipes

Open `/widgets/` for rendered, themable recipes. Unlike individual components and general-purpose blocks, a recipe is a finished little panel for one job. Batch 01 covers operations and observability. Each preview lists its local registry name, and its registry JSON includes the copyable Astro source and existing primitives needed to build it.

From a provider checkout with the registry built, preview a local install:

```sh
pnpm tui add widget-service-health-panel --target /path/to/app --registry apps/docs/dist/r --diff
```

Review the plan and repeat with `--apply`. Use the installed `TuiTheme.astro` wrapper and import `src/components/tui/widgets/service-health-panel.astro`. Supply your own typed `data`; the gallery's fixtures are not installed. `title` and `class` are optional overrides. The default palette is Tokyo Night Night; inherited tokens adapt to the other project palettes and to your own CSS. The registry manages copied files with its usual conflict checks. Recipes do not poll, authenticate, or perform operational actions.

## Design direction

Use the [canonical reference benchmark](../references/TUI-DESIGN-BENCHMARK.md) for WebTUI's mono rhythm, Tuimorphic's square controls, TermCN's task-and-source organization, and Textfox's border-led chrome. [Sacred Computer's SRCL gallery](https://www.sacred.computer/) is a reference for severe geometry and selective typographic contrast. Preserve the provider's semantic palette and 8/2/1 frame roles, and keep ASCII decorative where the same information is already in HTML. No third-party assets, styles, renderers, or libraries are included.
