# terminal-block-library Specification

## Purpose

Define a discoverable and source-installable catalog of reusable Astro compositions built from canonical UI primitives, with explicit fixture ownership and graceful offline behavior.

## Requirements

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

### Requirement: Complete categorized block catalog
The library SHALL expose exactly 150 distinct registry entries, ten in each of 15 categories. Entries MAY reuse an existing composition, but SHALL have their own task, visible purpose and applicable caller contract. The library SHALL provide local search and category filters without making browse or install links depend on JavaScript.

#### Scenario: An operator filters by category
- **WHEN** the operator chooses one category
- **THEN** the library shows its ten entries and announces a count; a search query can narrow the same results

#### Scenario: A local draft is reviewed
- **WHEN** a user completes and reviews an inline draft
- **THEN** the draft displays a local review result without sending, saving or contacting a provider
