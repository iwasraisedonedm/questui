# Terminal block library

## ADDED Requirements

### Requirement: Shared framework layers
Blocks SHALL compose canonical UI components and semantic tokens without exporting new primitives, prescribing an app runtime or introducing a parallel theme. Templates SHALL remain consumers of blocks, never dependencies of a block.

#### Scenario: A feature is reusable in more than one application
- **WHEN** an application composes a reusable block
- **THEN** it can supply its own fixtures or live data without the block acquiring backend ownership

### Requirement: Discoverable and installable blocks
Each listed block SHALL have one stable slug, documented caller inputs, a matching rendered route and a registry entry whose managed files close over all imports.

#### Scenario: A consumer plans and applies a block install
- **WHEN** an Astro 7 and Tailwind v4 project selects block/SLUG from the local registry
- **THEN** planning writes nothing and explicit apply installs the block and its dependencies without overwriting unmanaged files

### Requirement: Predictable interaction and states
Blocks SHALL expose appropriate native labels and keyboard behavior, render missing data distinctly from measured zero, and remain usable in a narrow container.

#### Scenario: No observations are supplied
- **WHEN** a consumer omits data for an installed block
- **THEN** the block shows an explicit empty state rather than fabricating records or network activity
