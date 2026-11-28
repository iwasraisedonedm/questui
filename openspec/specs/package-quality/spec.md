# package-quality Specification

## Purpose

Define the consumer-facing reliability and release expectations that make the Astro TUI component package dependable to install, compose, and upgrade.

## Requirements

### Requirement: Verifiable package entry points

The package SHALL expose documented component and stylesheet entry points that resolve from an installed package artifact.

#### Scenario: Consumer imports the package

- **WHEN** a consumer installs a package build and uses a documented component or stylesheet entry point
- **THEN** the module and stylesheet resolve at their documented paths
- **AND** the consumer can build the Astro application without relying on workspace-only aliases

### Requirement: Supported consumer environment

The project SHALL document and verify the supported Astro, Tailwind CSS, Node.js, and rendering environments for the package.

#### Scenario: Consumer checks compatibility

- **WHEN** a consumer reviews installation guidance
- **THEN** supported versions and known constraints are stated clearly
- **AND** the published support claims have corresponding consumer-fixture verification

### Requirement: Accessible interactive behavior

Interactive components SHALL provide documented names, states, keyboard operation, visible focus, and dismissal or selection behavior appropriate to their role.

#### Scenario: Keyboard user operates a composite control

- **WHEN** a user operates a documented composite control without a pointer
- **THEN** its supported key behavior produces the documented state change
- **AND** the resulting focus and state are perceivable to assistive technology

### Requirement: Theme and state consistency

Supported themes SHALL provide coherent contrast and recognizable component states across the reference application and component catalog.

#### Scenario: Consumer applies a theme to an application

- **WHEN** a consumer applies any supported theme to a composed interface
- **THEN** component surfaces, text, borders, focus indicators, and status states remain legible and consistent

### Requirement: Release readiness evidence

Each package release SHALL be backed by recorded evidence that the package artifact, consumer installation path, documentation examples, and required quality checks match the documented contract.

#### Scenario: Maintainer prepares a release

- **WHEN** a maintainer prepares a package release
- **THEN** the release checklist identifies the artifact and consumer checks required for the supported environments
- **AND** unmet required checks are visible before release publication

### Requirement: Incremental change verification

Changed components SHALL receive available applicable design, build, interaction and accessibility checks, with actual outcomes and unavailable checks recorded. Unavailable runtime checks do not block source merges; exact artifact verification remains a separate publication requirement.

#### Scenario: Incremental change verification

- **WHEN** a feature batch is prepared
- **THEN** unexecuted checks remain pending and defects encountered are addressed

### Requirement: Verified release artifact

Release publication SHALL use the exact verified package artifact with matching source, version and documentation.

#### Scenario: Verified release artifact

- **WHEN** a maintainer publishes a release
- **THEN** required current release checks have passed and provenance is recorded

### Requirement: Measured stylesheet alternatives
A proposed alternate package stylesheet SHALL be compared with the existing entry point on the same installed, built consumer page. Measurement SHALL distinguish package size from emitted route CSS.

#### Scenario: Evaluate selective Tailwind source delivery
- **WHEN** the opt-in comparison builds the same fixture with full and selective CSS
- **THEN** it reports linked raw and gzip CSS sizes and checks representative rendered styles
- **AND** the existing public stylesheet remains available without a consumer migration

### Requirement: Reproducible workspace quality checks
The workspace SHALL provide a pinned, read-only validation path for Astro types and maintained JS/TS/JSON lint and formatting. Generated artifacts SHALL be verified by their own established checks.

#### Scenario: Validate on a contributor machine
- **WHEN** a contributor runs the workspace validation commands
- **THEN** Astro checks the docs, UI and block source and Biome checks the configured source scope
- **AND** experimental Astro formatting is not used and production files are not rewritten during checking

### Requirement: Opt-in Essentials stylesheet
The package SHALL provide a prebuilt Essentials import for Box, Button, Badge and DatePicker without changing the default full stylesheet or requiring the consumer to scan package sources.

#### Scenario: Small Astro application opts into Essentials
- **WHEN** a static Astro consumer imports Essentials instead of the full stylesheet and uses the supported components
- **THEN** the exact packed package builds with the supported components, theme and interaction states
- **AND** an identical representative route has materially smaller linked CSS
- **AND** the full package stylesheet and registry install remain available for other components

#### Scenario: A maintainer revises shared component styling
- **WHEN** an authored rule belongs to the Essentials profile
- **THEN** the build uses explicit ownership and original cascade order rather than copying declarations or guessing from selector names
