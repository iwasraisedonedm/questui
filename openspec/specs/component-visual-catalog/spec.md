# component-visual-catalog Specification

## Purpose

The visual catalog helps developers compare the TUI library's exported components through consistent rendered examples and supporting documentation.

## Requirements

### Requirement: Catalog provides one isolated preview per export

The component catalog SHALL provide one clearly identified, isolated preview for every component exported by the package.

#### Scenario: Reader browses the component catalog

- **WHEN** a reader opens the component catalog
- **THEN** each package export has one preview that can be visually distinguished from other components
- **AND** required component inputs use deterministic representative content while documented default props are preserved

### Requirement: Each component preview has a default screenshot

The catalog SHALL display one screenshot for every component preview, captured with the default dark theme and a consistent viewport.

#### Scenario: Reader views a component's default appearance

- **WHEN** a reader views a component entry
- **THEN** its screenshot shows the component in its default state using the default dark theme
- **AND** the screenshot has alternative text identifying the component

### Requirement: Catalog entries connect visuals with usage guidance

Each component entry SHALL identify the component and provide access to its API guidance and usage example.

#### Scenario: Reader follows a component entry

- **WHEN** a reader selects an API or usage link from a component entry
- **THEN** the linked guidance describes the same component shown in the preview
