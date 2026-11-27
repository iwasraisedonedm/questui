## ADDED Requirements

### Requirement: Optional cell-relative rhythm
The shared contract SHALL expose opt-in cell-relative spacing for terminal-aligned compositions while retaining existing rem-based tokens and accessible control minima.
#### Scenario: Consumer opts into cell alignment
- **WHEN** a consumer uses the cell recipes in a monospace context
- **THEN** horizontal and vertical rhythm follow character advance and line height respectively
- **AND** text can wrap, scale and reflow without requiring a fixed character grid

#### Scenario: Existing consumer
- **WHEN** a consumer does not use cell recipes
- **THEN** existing layout, theme names, density names and public APIs remain compatible
