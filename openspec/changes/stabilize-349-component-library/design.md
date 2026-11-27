## Context

Main source at planning baseline 7a61dc3ab0b0720c47a08edb8de10be517ccdd20. Existing OpenSpec schema is spec-driven. The 349-component library has a shared contract, nine themes, three densities, existing registry and preview verifiers, and Playwright tests. Current screenshot location is apps/docs/public/screenshots/components/<slug>.png, mirrored in built docs. ComponentPreview uses a pending marker if the source image is absent. The existing screenshot verifier limits PNG dimensions to 1280x900; reconcile that limit with 2x captures by defining CSS-pixel bounds and validating actual physical dimensions. Never simply remove bounds to make the gate pass.

## Goals / Non-Goals

**Goals:** current-commit evidence for every export; deterministic capture; consistent semantic geometry and density; complete documentation and release traceability.

**Non-goals:** new component exports, new motion layer, unlicensed reference ports, fake screenshots, blanket claims of WCAG certification, unrelated refactors, automatic npm publication of an unverified artifact, restoring hosted CI without explicit approval.

## Decisions

### 1. Inventory and evidence

Derive canonical names and slugs from package index and registry, not a handwritten list. Require exact set parity with source, README, previews and machine-readable catalog. Generate a versioned per-export evidence manifest with source path, source digest, applicable states, audit outcomes, exceptions, test references, capture hash and validation environment. Statuses: pending, failed, passed, not-applicable (reason required). Source review does not mark runtime passed. Changes invalidate affected evidence; final sign-off identifies exact candidate commit and package digest.

### 2. Batch workflow

Use seven batches: 50, 50, 50, 50, 50, 50, 49 exports in canonical order. Shared foundation repairs precede batches. Each batch: inspect actual source, identify defects, repair, run check/build and applicable tests, review rendered UI, capture and document, verify registry and evidence, commit and merge after batch gate. If a shared change affects prior captures, revalidate affected entries. Do not count a bulk replacement as individual review. Preserve API compatibility and report exceptions.

### 3. Design and behavior

CONCEPT.md and design/DESIGN.md are normative. Use shared tokens for typography, borders, spacing, surfaces, states and motion. Keep square container geometry while permitting justified graphical geometry. Preserve native semantics, accessible names, focus behavior, meaningful status text, local overflow and reduced-motion/forced-colors behavior. Check applicable target sizes, contrast, zoom and localization. Audit caller-owned server actions, secret handling and browser lifecycle. Add regression tests for identified defects.

### 4. Runtime and visual matrix

Use the repository's pinned pnpm/Node/Astro and existing Playwright infrastructure. Install supported browser binaries in an authorized execution workspace. Run Chromium, Firefox and WebKit with desktop and narrow layouts; use actual SSR and packed consumer fixtures for claimed environments. Test all 27 theme-density combinations for each export (9,423 unique component/theme/density cases); the nine-theme and three-density subsets are included, not additional independent totals. Use deterministic fixture content, local assets, stable viewport, fonts ready, reduced motion and no live network dependencies. Record browser versions and failed or skipped cases. Axe and keyboard tests supplement, not replace, manual accessibility review.

### 5. Screenshots and visual regression

Capture actual isolated preview frames using Playwright at dark/standard, consistent 2x scale and semantic background. Keep existing public path and slug naming. Define bounded capture CSS dimensions, no clipped focus or content, and explicit handling for wide or tall components. Use local fixtures for media. Wait for fonts and stable content. Record source digest, capture dimensions, theme, density, fixture and PNG digest. Publish one verified image per export (349); store state/theme/responsive comparisons internally without adding thousands of images to the shipped package. Review intentional diffs and reject unexplained changes; missing or stale images fail release gates. Verify source and built PNG copies, links and accessible alt text.

### 6. Documentation and discovery

Generate one canonical searchable index for all exports, not just batch 15/16. Include name, slug, category, typed props, defaults, slots, variants, behavior, accessibility, examples, theme/density support, source/test/capture references and known constraints. Expose machine-readable metadata and an llms.txt discovery entry point. Existing live preview and usage anchors remain valid. Verify documentation examples compile.

### 7. Release control

Use pnpm design:check, design:strict (with explicit justified exceptions), check, build, registry verifier, visual catalog preview and screenshot verifiers, interaction/accessibility suite, packed-consumer tests. Add measured CSS/JS/package budgets with explicit baseline and accepted limits; do not invent thresholds without measurements. Validate clean checkout, supported Node/Astro/rendering matrix and exact packed artifact. Decide release version based on compatibility and npm availability; publish/tag/deploy only the verified candidate with appropriate credentials. Historical 0.2.0 evidence does not transfer. Archive after all required tasks and publication decisions are resolved.

## Risks / Trade-offs

- Large catalog and 9,423 render cases: shard deterministic jobs, cache only valid source/fixture digests and keep full coverage auditable.
- Connector limits: source writes are possible; actual build, browser captures and packaging require an execution environment. No false pass or generated substitute images.
- Theme contrast and density changes may alter existing visuals: review and document legitimate exceptions, preserve public APIs.
- Existing release change is open: coordinate version/publication; do not overwrite old release evidence.
- Rockaway CONCEPT.md unavailable: no exact upstream conformity claim.

## Migration Plan

Freeze inventory; establish manifest and runtime harness; repair shared primitives; process seven batches; complete cross-browser and composition verification; capture and verify full catalog; produce release candidate and evidence; resolve release/publication gates. Roll back failing changes by targeted revert, preserving earlier verified work. Motion expansion starts only after this change is verified and archived.
