# Tasks

## 1. Catalog and documentation
- [ ] 1.1 Finish and verify existing incremental Playwright capture; capture and review missing or changed real previews, with state/responsive images only where useful.
- [ ] 1.2 Complete API and usage references using existing source, registry and preview conventions; run parity checks.
- [ ] 1.3 Verify the existing generated JSON and llms.txt discovery; avoid duplicate metadata sources.

## 2. Motion
- [ ] 2.1 Verify the six implemented text motion exports and shared reduced-motion/cleanup behavior; consolidate unnecessary duplication without breaking public APIs.
- [ ] 2.2 Add distinct useful border and reveal effects using CSS first; compose existing BorderBeam, CornerFrame and ConnectorLine where sufficient.
- [ ] 2.3 Add only graphics/data and interaction transitions with real gaps; prefer existing chart, meter, tabs and accordion APIs over animated aliases.
- [ ] 2.4 Register and document new exports, add focused tests and genuine previews; no mandatory GSAP/Three.js integration. Consider optional integrations only for a demonstrated unmet use case.

## 3. Component expansion
- [ ] 3.1 Identify concrete uncovered capabilities from existing inventory and real UI workflows; reject redundant components.
- [ ] 3.2 Implement the next useful batch with existing primitives, typed Astro APIs and normal catalog parity; verify and merge. Repeat only when a concrete gap remains.

## 4. Verification and release
- [ ] 4.1 Run existing applicable build, design, accessibility and interaction checks for changed behavior; fix defects encountered and record actual outcomes in PRs.
- [ ] 4.2 Verify release inventory, screenshots, references and supported consumer environments; pack and verify the exact release artifact, with proportional performance checks.
- [ ] 4.3 Coordinate existing release change and credentials, publish verified artifact, tag matching source and deploy documentation.
- [ ] 4.4 Verify requirements, sync specs and archive completed change.

Workstreams 1–3 may proceed independently. Existing source implementation: PR #40 capture and catalog generators; PR #41 six text motion exports; PR #43 Reveal and CSS text effects; PR #44 native control transitions; PR #45 metadata and provenance checks. The metadata literal extractor has passed three isolated JavaScript cases; the complete repository build and browser suite remain unverified. Runtime verification remains pending. No tasks are represented as passed. No component-count target, speculative feature quota or new process infrastructure.

Current inventory inspection at ca724cb: 49 checked-in PNGs, 356 expected exports, no capture provenance manifest. Thus 307 additional images and provenance for the entire inventory are required. Registry copy installation must include local Astro dependencies; capture must fail rather than silently record broken images. No release or archive until actual runtime evidence exists.

Source parity inspection: 356 exports, 356 registry entries, 356 README names before this change. Registry verification now checks copied local dependency closure and exact source content. Full build remains pending.
