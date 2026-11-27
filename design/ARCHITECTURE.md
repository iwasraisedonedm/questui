# Framework architecture

The dependency direction is **tokens → shared CSS and UI primitives → blocks → application templates**. Documentation and registries consume source; they do not own a second design system.

| Layer | Owner | Boundary |
|---|---|---|
| Tokens and CSS | packages/ui/src | One canonical token JSON, generated palettes, shared square frames, type, density, focus and semantic states |
| Component APIs | packages/ui/src/components and index.ts | Native Astro, stable props/slots and 356 existing public exports |
| Blocks | packages/blocks/src | Named reusable tasks built from five shared composition patterns; caller-owned data and no service side effects |
| Templates and integrations | Consuming applications | Routing, data sources, authentication, persistence, integrations. Future templates can compose blocks without becoming dependencies. |
| Docs and registry | apps/docs | Render actual block source with clearly marked fixtures and emit deterministic install targets |
| Developer workflow | scripts/tui-workflow.mjs | One local installer handles diff, explicit apply, conflicts, repeat and rollback for both components and blocks |

A block implements an identifiable task rather than being a synonym for an existing component. It needs a stable name, category, data inputs, rendered states (including empty/unavailable), a working preview, complete install closure and visible scope limitations. Add a composition type only when an existing pattern cannot support the behavior; use the [design contract](DESIGN.md) rather than copying it. Preserve native focus, state text and 320px local reflow.

## Blocks library

Browse /blocks/ and /blocks/SLUG/ (static [Astro routes](https://docs.astro.build/en/guides/routing/)). The first collection is **15 installable blocks across 15 categories**. The roadmap's 150 is a progressive target, not a shipped count. The five compositions support destinations, review queues, filterable records, numeric measures and dated history. Preview data is not copied into consumer projects. Auth, messaging, command, finance and governance examples are read-only; none connects to an external service.

Build the provider and review a local install:

    pnpm build
    pnpm tui add block/service-health --target /path/to/astro --registry apps/docs/dist/r --diff
    pnpm tui add block/service-health --target /path/to/astro --registry apps/docs/dist/r --apply

Use the managed TuiTheme wrapper and import the named file from src/components/tui/blocks/. Then pass your own data. The generated per-slug wrapper selects the shared type, exposes its typed props, and defaults the label and description. Component closure is shared with ordinary registry items; the existing generated theme is the only theme. Installer rollback reverses the most recent managed-file transaction, not arbitrary consumer edits.

Verification commands:

    pnpm validate
    pnpm test:registry-workflow
    pnpm exec playwright test tests/reference-app/blocks-library.spec.mjs

A specimen build or browser check is not a live connected-app, SSR-adapter, or assistive-technology certification.
