# Design

## Context

The docs app has one gallery page that imports and demonstrates all 45 exports, but several are combined into shared cards and the examples favor variants. The shared registry manifest already maps lowercase slugs to package export names. No browser automation package is installed in the docs workspace. See the proposal and `component-visual-catalog` spec for motivation and observable outcomes.

## Goals / Non-Goals

**Goals:**
- Keep one maintainable, isolated example for every package export.
- Make screenshot-to-component mapping deterministic and easy to verify.
- Keep the existing interactive gallery useful while adding static visual references.

**Non-Goals:**
- Capture every variant or every theme.
- Add a browser automation dependency or screenshot-diff service.
- Change component implementations or package APIs.

## Decisions

### Use category preview modules with one entry per component

Create five Astro preview modules under `apps/docs/src/components/previews/`, one for each existing gallery category. Each module contains a separate, clearly labelled entry and capture target for every component in its category. Each entry supplies documented defaults and only the minimum stable content required by that component. A shared catalog maps the existing component slug to its preview, screenshot, API guidance, and usage example. This keeps component-specific slot and prop examples legible without adding 45 nearly empty files or returning to shared multi-component cards.

The catalog must be reconciled against the package entry point so a newly exported component cannot silently lack a preview. Existing gallery interactions remain available; screenshot examples use closed overlays, no focused control, and deterministic sample values.

### Capture tight component frames in a fixed environment

Capture the isolated preview frame at a 1280 by 900 CSS-pixel viewport, device scale factor 1, the default dark theme, and reduced motion. Wait for fonts and layout to settle before capture. Use consistent lowercase component slugs for PNG filenames under `apps/docs/public/screenshots/components/`.

Use the existing controlled Chrome/agent-browser workflow to produce the assets and document its URL, selector, viewport, and output naming. This avoids a new repository dependency while preserving a repeatable capture procedure for future updates.

### Display screenshots with accessible context

The catalog displays each screenshot with the component name as alternative text, plus the live example or an obvious link to it, a usage snippet, and a link to API details. Screenshots supplement semantic examples rather than replacing them.

## Risks / Trade-offs

- Forty-five committed PNGs add repository and site weight → tightly crop the component preview, keep each file to one default state, and check total asset size before accepting the batch.
- Browser or font changes can cause visual drift → use the fixed viewport, reduced motion, deterministic examples, wait for fonts, and regenerate all affected assets together.
- Required component props can make a literal no-prop default impossible → use the smallest deterministic valid fixture while preserving the component's documented default variants and state.
- A new export can be missing a fixture or image → include inventory parity and missing-file checks in the implementation verification.

## Migration Plan

No package migration is required. The current gallery and component APIs remain usable. Add the visual catalog and screenshots, verify all 45 entries, and remove the new catalog/assets together to roll back.
