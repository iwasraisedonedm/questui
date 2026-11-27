## ADDED Requirements

### Requirement: Frozen component inventory

The project SHALL retain exactly 349 unique public exports during stabilization and SHALL preserve their documented APIs unless a compatibility change is explicitly approved.

#### Scenario: Maintainer prepares a stabilization batch

- **WHEN** a batch changes source or documentation
- **THEN** export, registry, README and preview sets remain identical
- **AND** no new public component or motion export is introduced

### Requirement: Per-component integrity and design evidence

Every export SHALL have individual evidence for compilation, typed props, defaults, composition, dependency use, SSR safety, lifecycle, security, edge inputs and design-contract conformance. Inapplicable checks SHALL have reasons.

#### Scenario: Reviewer examines a component

- **WHEN** a component is marked ready
- **THEN** the evidence identifies its source revision, applicable checks, actual results and outstanding exceptions
- **AND** source-only review cannot satisfy runtime checks

### Requirement: Batch completion discipline

The project SHALL process all exports in bounded batches with repairs, tests, visual review, captures and documentation before declaring each batch complete.

#### Scenario: A component fails a gate

- **WHEN** a required check fails or has no evidence
- **THEN** the batch remains incomplete
- **AND** the defect is repaired and the check rerun before completion

### Requirement: Motion expansion gate

The project SHALL defer new motion and component expansion until required stabilization and release acceptance gates are satisfied.

#### Scenario: Contributor proposes an animation

- **WHEN** stabilization remains open
- **THEN** the animation is recorded as a separate future change rather than implemented in this scope
