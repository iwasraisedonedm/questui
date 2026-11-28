## MODIFIED Requirements

### Requirement: Opt-in workspace frame hierarchy
The contract SHALL expose square frame styles for a deliberately framed workspace, a primary task region and ordinary nested widgets, without changing default perimeter widths.

#### Scenario: A workbench opts in
- **WHEN** a composition uses the workspace, region and normal frame styles
- **THEN** it renders two 3px outer rails with a 2px gap (6px visible stroke within an 8px footprint), a 2px solid primary region and a 1px solid nested widget
- **AND** focus and shared seams remain governed separately
