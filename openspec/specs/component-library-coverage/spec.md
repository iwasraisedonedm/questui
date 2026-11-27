# component-library-coverage Specification

## Purpose

Keep the public component set complete against the selected TUI reference sources, and keep implementation, API guidance, live examples, optional screenshots, and roadmap status aligned.

## Requirements

### Requirement: Source-backed component coverage

The project SHALL maintain a component coverage map that distinguishes current exports, accepted additions, and candidates that still need evidence or a scope decision.

#### Scenario: Maintainer reviews component coverage

- **WHEN** a maintainer reviews the component coverage roadmap
- **THEN** each accepted component or capability has reference or workflow evidence and a planned implementation phase
- **AND** each unaccepted candidate has a recorded status and reason it is not yet part of the public API

### Requirement: Public component catalog parity

Every public Astro component SHALL have an export, API entry, isolated catalog preview and usage guidance. Screenshots are optional; published screenshots SHALL have accessible references.

#### Scenario: Contributor adds a public component

- **WHEN** a contributor adds a public component
- **THEN** the package export, API guidance, catalog entry, and live preview are updated together
- **AND** the repository verifiers can confirm one-to-one coverage

### Requirement: Reference-backed component behavior

Each accepted addition SHALL preserve the library's Astro-native, semantic, themeable, and composable design contract.

#### Scenario: Consumer composes a newly added component

- **WHEN** a consumer uses a newly accepted component in an Astro interface
- **THEN** its documented attributes, content, variants, and states work without a client UI framework
- **AND** it follows the shared TUI design language and semantic theme tokens

### Requirement: Incremental component expansion

New public components SHALL address concrete reusable capabilities not adequately served by existing components, variants or composition, and preserve source/export/registry/README/preview parity without a fixed inventory count.

#### Scenario: Incremental component expansion

- **WHEN** a contributor adds a component
- **THEN** its documented API, usage, preview and applicable tests are added with it
