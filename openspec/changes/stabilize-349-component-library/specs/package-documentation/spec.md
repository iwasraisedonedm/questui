## ADDED Requirements

### Requirement: Complete component reference metadata

Every public export SHALL have discoverable installation/import, example, typed props and defaults, slots, variants, states, accessibility, theme/density support, composition, source and test references as applicable.

#### Scenario: Developer searches for a component

- **WHEN** the developer opens its reference entry
- **THEN** the live preview, real screenshot and documentation refer to the same export
- **AND** examples compile and limitations are stated

### Requirement: AI-readable canonical catalog

The docs SHALL publish a searchable machine-readable index covering every export and an llms.txt discovery entry point.

#### Scenario: Agent searches by name, category or capability

- **WHEN** the agent reads the catalog
- **THEN** it can locate the component source, usage, props and behavioral contract
- **AND** catalog and registry have exact one-to-one export parity
