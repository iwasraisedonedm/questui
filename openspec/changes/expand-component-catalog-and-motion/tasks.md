# Tasks

## 1. Visual catalog
- [ ] 1.1 Adapt existing capture script for incremental slug selection, deterministic fixtures, 2x dimensions and provenance.
- [ ] 1.2 Capture missing and changed default screenshots from actual rendered previews; visually inspect and verify links and built assets.
- [ ] 1.3 Add applicable state and responsive captures; record actual visual verification.

## 2. Documentation
- [ ] 2.1 Complete API, typed props/defaults, slots, variants, states and accessibility references.
- [ ] 2.2 Complete usage and composition examples and verify source/registry/README/preview parity.
- [ ] 2.3 Generate canonical machine-readable catalog for current exports and llms.txt discovery.

## 3. Motion
- [ ] 3.1 Establish shared motion tokens, reduced-motion behavior, resource cleanup and test fixtures.
- [ ] 3.2 Implement text motion: Typewriter, TextScramble, CharacterReveal, TextGlitch, AnimatedCounter, CursorBlink where distinct.
- [ ] 3.3 Implement border and reveal motion: BorderTrace, AnimatedCorner, BorderPulse, AnimatedConnector, Reveal, StaggerGroup, ClipReveal, ScanReveal, PixelReveal.
- [ ] 3.4 Implement graphics and data motion: Marquee, SignalWave, AsciiAnimation, PixelAnimation, MatrixRain, AnimatedChart, AnimatedMeter, LiveCounter, DataTransition where distinct.
- [ ] 3.5 Implement interaction and transition primitives: PressFeedback, FocusPulse, HoverReveal, StateTransition, PageTransition, TransitionPanel, AnimatedTabs, AnimatedAccordion where distinct.
- [ ] 3.6 Document optional GSAP/Three.js integrations where useful; verify bundle impact and reduced-motion behavior.
- [ ] 3.7 Register, document, test and merge motion batches; capture real previews when execution is available.

## 4. Component expansion
- [ ] 4.1 Review existing coverage and identify distinct general-purpose and TUI capability gaps; avoid aliases and duplicate APIs.
- [ ] 4.2 Implement the next accepted batch using shared primitives and typed Astro APIs.
- [ ] 4.3 Update exports, registry, README, previews, API examples, machine-readable metadata and applicable tests.
- [ ] 4.4 Repeat for subsequent accepted batches with focused commits and merges.

## 5. Incremental verification and release
- [ ] 5.1 Run applicable design, type/build, interaction, accessibility and visual checks on changes; record actual outcomes and repair defects encountered.
- [ ] 5.2 Verify complete release inventory, screenshots, references, supported consumer environments and measured performance/package budgets.
- [ ] 5.3 Pack and verify exact release candidate; coordinate existing 0.2.0 change, version availability and publication credentials.
- [ ] 5.4 Publish verified artifact, tag matching source and deploy documentation; verify public links.
- [ ] 5.5 Verify requirements, sync specs and archive completed change.

Workstreams 1–4 may proceed independently. Missing browser execution does not prevent unrelated source implementation; no unchecked task is considered passed.
