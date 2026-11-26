# component-authoring Specification

## Purpose

Give maintainers and contributors a consistent, discoverable way to author, refine, document, and extend components in the Astro TUI library.

## Requirements

### Requirement: Consistent component contracts

Components SHALL follow documented conventions for public props, native attributes, slots, styling hooks, theme tokens, and interaction behavior.

#### Scenario: Contributor adds a component
- **WHEN** a contributor authors or refines a public component
- **THEN** its API follows the documented component conventions
- **AND** supported props, slots, styling hooks, states, and behavior are discoverable to consumers

### Requirement: Composable and overridable markup

Components SHALL preserve supported consumer-provided content, semantic attributes, and styling hooks so consumers can compose and adapt them without editing package internals.

#### Scenario: Consumer extends a component composition
- **WHEN** a consumer supplies supported attributes, classes, or slotted content
- **THEN** the component preserves them on the documented semantic element or slot
- **AND** the component's terminal theme behavior remains coherent

### Requirement: Reusable terminal design primitives

The library SHALL document the shared visual and structural primitives that contributors use to keep new components consistent with the TUI identity.

#### Scenario: Contributor styles a new state
- **WHEN** a contributor adds a component state or variant
- **THEN** the state uses the documented theme and framing conventions
- **AND** it remains distinguishable and legible across supported themes

### Requirement: Contributor change path

The project SHALL provide a task-oriented contribution path for locating conventions, implementing a component change, documenting it, and verifying it.

#### Scenario: New contributor prepares a change
- **WHEN** a contributor follows the project contribution guide
- **THEN** the guide identifies the relevant package and docs locations, expected evidence, and available verification commands
- **AND** the contributor can tell what completion means before opening a change

### Requirement: Component behavior evidence

New or changed interactive behavior SHALL have documented expected states and a repeatable verification method appropriate to the interaction.

#### Scenario: Contributor changes keyboard behavior
- **WHEN** a contributor changes a keyboard-operated component
- **THEN** the expected key behavior, focus movement, and state transition are documented
- **AND** the change has corresponding verification evidence
