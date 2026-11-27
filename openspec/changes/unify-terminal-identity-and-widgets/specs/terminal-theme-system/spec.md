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

### Requirement: Layered token architecture
The library SHALL define primitive, semantic and component token layers with resolvable aliases and preserve legacy token names.
#### Scenario: Author changes a shared role
- **WHEN** a semantic token changes
- **THEN** dependent component aliases resolve without duplicated literals or broken references
- **AND** the existing design gate detects missing references, cycles and CSS parity errors

### Requirement: Evidence-based benchmarking
Reference-derived design recommendations SHALL identify source and observed versus inferred values; DTCG interchange SHALL be distinguished from internal CSS-specific tokens.
#### Scenario: A reference site is benchmarked
- **WHEN** visual patterns are extracted
- **THEN** the report records observation context, provenance and adoption decisions rather than treating all observed styles as brand requirements.
