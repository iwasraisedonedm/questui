## Context

A previous four-component prototype selected authored CSS by selector pattern. That is not a reliable public build strategy. Keep full stylesheet source order and retain shared rules wherever they are already authored.

## Goals / Non-Goals

- Deliver one deliberately small, precompiled profile without consumer-side package scanning or runtime dependencies.
- Maintain one source of truth for styling and document the four supported exports.
- Do not split all components, compose profiles, change default styles, or publish.

## Decisions

- Mark explicit Essentials rule ranges in the existing component layer. At build time, parse the stylesheet and select those ranges in order without guessing from selectors. Keep theme and contract intact. Full CSS and registry continue to use the existing sources.
- Disable automatic Tailwind discovery for the Essentials build and scan only its four owned Astro files. Consume the resulting prebuilt package CSS alongside app Tailwind as needed.
- Compare the full and Essentials imports on the same packed route. Cover representative variants, browser accessibility modes and keyboard behavior; assert an absolute gzip limit and a useful saving.

## Risks / Trade-offs

Component CSS remains maintained in one place, but authors must explicitly assign new authored rules if they affect the Essentials profile. The packed comparison acts as a focused regression gate, not certification for arbitrary custom selectors or other components.
