# terminal-reference-application Specification

## Purpose

Provide one complete, realistic old-school terminal interface that shows how the library's primitives, components, themes, and interactions work together in an Astro application.

## Requirements

### Requirement: Complete composed terminal interface

The documentation site SHALL provide a complete reference interface composed from the library's exported components and documented extension patterns.

#### Scenario: Reader explores the complete example

- **WHEN** a reader opens the reference application
- **THEN** the reader can inspect a coherent multi-region terminal interface rather than a collection of isolated component previews
- **AND** each region demonstrates its purpose and the library components used to build it

### Requirement: Distinct old-school terminal visual language

The reference application SHALL use a consistent terminal-inspired visual language grounded in the project's WebTUI and Tuimorphic references.

#### Scenario: Reader inspects the interface style

- **WHEN** the reference application is rendered
- **THEN** its typography, box-drawing or ASCII framing, spacing, colors, and component states read as one old-school TUI system
- **AND** the interface remains legible and usable at supported viewport sizes

### Requirement: Demonstrate composed interaction states

The reference application SHALL demonstrate the documented interaction patterns of its included interactive components.

#### Scenario: Reader operates the example

- **WHEN** a reader uses the reference application with a keyboard or pointer
- **THEN** each presented control has an observable, documented response
- **AND** focus, selected, expanded, disabled, and feedback states are perceivable where applicable

### Requirement: Demonstrate theme coherence

The reference application SHALL show that supported themes apply coherently to a composed interface.

#### Scenario: Reader changes the example theme

- **WHEN** a reader selects a supported theme in the reference application
- **THEN** the composed regions and their component states update together without losing content or interaction state

### Requirement: Traceable example composition

The reference application SHALL help readers map its visible regions to reusable components and extension examples.

#### Scenario: Reader adapts a region

- **WHEN** a reader chooses a region to adapt
- **THEN** the documentation identifies its component composition and provides the relevant API or source-backed example
