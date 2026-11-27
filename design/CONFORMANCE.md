# Migration and conformance

The contract covers all public exports. Initial integration introduces shared foundations and opt-in GUI scope without breaking the 349-component API. Existing individual layouts have not been certified.

The static gate validates token/CSS declarations, nine palette role sets, exported source inventory, and scans source for suspicious rounded classes, literal palette colors and arbitrary spacing. Default mode reports legacy findings; strict mode rejects findings. This is a heuristic, not a CSS/AST parser or browser audit. Review new findings before merging; do not use the default report as evidence of zero debt.

Migration order: controls/forms, typography/primitives, cards/navigation, data/graphics, compositions, motion. Replace duplicated styling with shared recipes; preserve behavior and APIs. Record legitimate exceptions and verify each family across themes/densities. Runtime compilation, browser validation, consumer packaging, visual normalization and screenshot coverage remain open until independently verified.

## Foundation migration

Shared stylesheet font sizes, ordinary borders and focus outlines now use contract tokens. Box inherits contextual density when no explicit density is supplied; the legacy rounded variant retains its prop but renders square. Button and Input use shared explicit size tokens. Added 27 theme/density browser cases and validate:runtime, excluding deferred screenshot capture. Tests not executed; individual component normalization remains open.
