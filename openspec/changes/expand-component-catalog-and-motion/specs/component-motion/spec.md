## ADDED Requirements

### Requirement: Accessible optional motion

Motion components SHALL honor reduced motion, preserve content and native semantics, and clean up browser resources.

#### Scenario: Accessible optional motion

- **WHEN** a user prefers reduced motion or a component is removed
- **THEN** meaningful content remains available and motion resources are stopped

### Requirement: Terminal-inspired motion primitives

The library SHALL provide distinct text, border, graphics, data and state motion capabilities using shared tokens and optional integrations.

#### Scenario: Terminal-inspired motion primitives

- **WHEN** a developer imports a motion primitive
- **THEN** it works without requiring a client UI framework and exposes documented controls
