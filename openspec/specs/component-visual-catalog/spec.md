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

### Requirement: Optional authentic screenshots

Live isolated previews SHALL be the primary visual reference. Screenshots MAY supplement selected components; exhaustive screenshot coverage is not required for development, merge or release.

#### Scenario: Reader views a component without a screenshot

- **WHEN** a component has a live preview but no screenshot
- **THEN** the live preview and API and usage guidance remain available
- **AND** missing screenshots do not constitute a release or development failure

#### Scenario: Reader views an available screenshot

- **WHEN** a screenshot is published
- **THEN** it represents a real rendered preview and has identifying alternative text

### Requirement: Catalog entries connect visuals with usage guidance

Each component entry SHALL identify the component and provide access to its API guidance and usage example.

#### Scenario: Reader follows a component entry

- **WHEN** a reader selects an API or usage link from a component entry
- **THEN** the linked guidance describes the same component shown in the preview

### Requirement: Genuine incremental captures

Published new screenshots SHALL be captured from actual rendered Astro previews. Capture is optional and does not gate development or release; existing historical screenshots are not represented as newly verified.

#### Scenario: Optional screenshot capture

- **WHEN** a screenshot is captured
- **THEN** its PNG, provenance, slug and accessible reference match the component

### Requirement: Static family browsing without legacy link loss
The docs SHALL offer a script-free directory and smaller static family routes while retaining the all-in-one component catalog and its component, API and usage fragment targets.

#### Scenario: Browse or follow a saved link
- **WHEN** a visitor opens the directory or follows a previously documented full-catalog fragment
- **THEN** the directory is usable without JavaScript and links to a build-time family page
- **AND** the family route renders its own previews and local API and usage anchors
- **AND** old full-catalog fragments remain valid without a redirect or JavaScript router

### Requirement: Keyboard bypass in documentation
The static documentation content pages SHALL expose a visible-on-focus skip link as the first keyboard stop with one reachable, focusable destination.

#### Scenario: Bypass navigation with JavaScript disabled
- **WHEN** a keyboard user activates the first link on a docs page
- **THEN** focus moves to the intended content fragment without a script
- **AND** pre-existing fragment destinations continue to work
