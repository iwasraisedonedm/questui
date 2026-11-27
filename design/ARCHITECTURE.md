# Framework architecture

The dependency direction is **tokens → shared CSS and UI primitives → blocks → application templates**. Documentation and registries consume source; they do not own a second design system.

| Layer | Owner | Boundary |
|---|---|---|
| Tokens and CSS | packages/ui/src | One canonical token JSON, generated palettes, shared square frames, type, density, focus and semantic states |
| Component APIs | packages/ui/src/components and index.ts | Native Astro, stable props/slots and 356 existing public exports |
| Blocks | packages/blocks/src | Named reusable tasks built from ten shared composition patterns; caller-owned data and no service side effects |
| Templates and integrations | templates/ and consuming applications | [Ten standalone starters](../docs/design/APPLICATION-STARTERS.md) own their routes and fixture data; live authentication, persistence and integrations stay with consuming applications. Blocks do not depend on templates. |
| Docs and registry | apps/docs | Render actual block source with clearly marked fixtures and emit deterministic install targets |
| Developer workflow | scripts/tui-workflow.mjs | One local installer handles diff, explicit apply, conflicts, repeat and rollback for both components and blocks |

A block implements an identifiable task rather than being a synonym for an existing component. It needs a stable name, category, data inputs, rendered states (including empty/unavailable), a working preview, complete install closure and visible scope limitations. Add a composition type only when an existing pattern cannot support the behavior; use the [design contract](DESIGN.md) rather than copying it. Preserve native focus, state text and 320px local reflow.

## Blocks library

Browse /blocks/ and /blocks/SLUG/ (static [Astro routes](https://docs.astro.build/en/guides/routing/)). The catalog ships **150 named installable blocks across 15 categories**, with exactly ten in each category. Search and category filtering are local; without JavaScript all categories and routes are still present. Each entry has a task-specific title, purpose, inputs and fixture. Reuse ten code-level compositions: destinations, review queues, filterable records, numeric measures, dated history, key/value facts, checklists, local drafts, progress and typed changes. This is 150 compositions, not 150 primitive implementations.

The registry only installs the selected entry, its shared composition and resolved component dependencies. It never installs preview values, servers, auth, commands, transport, persistence or integrations. Draft examples don't send their values; checklists track page-local state; progress and histories are caller-supplied snapshots. Auth, messaging, command, finance and governance examples don't connect to external services. These are reusable blocks, not the separate roadmap for flagship applications.

Build the provider and review a local install:

    pnpm build
    pnpm tui add block/service-health --target /path/to/astro --registry apps/docs/dist/r --diff
    pnpm tui add block/service-health --target /path/to/astro --registry apps/docs/dist/r --apply

Use the managed TuiTheme wrapper and import the named file from src/components/tui/blocks/. Then pass your own data. The generated per-slug wrapper selects the shared type, exposes its typed props, and defaults the label and description. Component closure is shared with ordinary registry items; the existing generated theme is the only theme. Installer rollback reverses the most recent managed-file transaction, not arbitrary consumer edits.

Verification commands:

    pnpm validate
    pnpm test:registry-workflow
    pnpm exec playwright test tests/reference-app/blocks-library.spec.mjs

The registry validator checks all 150 emitted install closures and routes; the consumer builds all installed entries and verifies the empty behavior for every shared composition. Browser coverage checks every preview at narrow width, then exercises representative workflows. A specimen build or browser check is not a live connected-app, SSR-adapter, or assistive-technology certification.
