## ADDED Requirements

### Requirement: Current stabilization runtime evidence

The release candidate SHALL pass current-source type checking, production build, applicable interaction tests, keyboard and accessibility checks, supported browser and rendering fixtures, and packed consumer checks.

#### Scenario: Maintainer evaluates release readiness

- **WHEN** the candidate commit is selected
- **THEN** all required checks are executed and recorded against that commit
- **AND** historical evidence or unexecuted tests cannot be represented as passing

### Requirement: Theme and density acceptance matrix

The library SHALL verify all supported theme and density modes, responsive layouts, reduced motion, forced colors, focus and contrast, using automated and appropriate manual checks.

#### Scenario: User changes theme or density

- **WHEN** a component is rendered in an applicable supported environment
- **THEN** its text, controls, layout and states remain usable and coherent
- **AND** blocking accessibility or overflow failures are resolved

### Requirement: Measured release budgets and artifact identity

The project SHALL establish measured performance and package size budgets and verify the exact candidate archive before publication, with release version, source commit and digest recorded.

#### Scenario: Maintainer prepares a release

- **WHEN** a candidate archive is packed
- **THEN** all documented budgets and supported consumer fixtures pass
- **AND** publication and tag identify the same verified artifact and source
