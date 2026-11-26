# component-reference-registry Specification

## Purpose

Record the visual and behavioral evidence used to guide the terminal component library.

## Requirements

### Requirement: Complete supplied source inventory

The registry MUST include every distinct URL supplied for this initiative, identify its source family and reference type, and preserve the original URL.

#### Scenario: Source coverage is auditable

- **WHEN** a contributor reviews the registry against the supplied reference lists
- **THEN** every supplied URL has an entry or an explicit duplicate relationship
- **AND** unavailable or blocked pages are marked as unverified rather than described from inference

### Requirement: Visual and code evidence

Each rendered component or showcase example MUST link to a captured screenshot and relevant code reference when public source code is available.

#### Scenario: A reference informs a component

- **WHEN** a contributor selects a reference for implementation
- **THEN** the registry records observed appearance, variants, states, and behavior
- **AND** links to the corresponding screenshot and source code or identifies that no code source was available

### Requirement: Traceable evidence status

The registry MUST distinguish inspected, partially inspected, unavailable, and not-yet-reviewed entries.

#### Scenario: Page evidence is incomplete

- **WHEN** a page cannot be loaded or its example cannot be exercised
- **THEN** the entry records the limitation and does not present guesses as observed facts
