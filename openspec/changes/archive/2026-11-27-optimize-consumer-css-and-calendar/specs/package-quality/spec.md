## ADDED Requirements

### Requirement: Measured stylesheet alternatives
A proposed alternate package stylesheet SHALL be compared with the existing entry point on the same installed, built consumer page. Measurement SHALL distinguish package size from emitted route CSS.

#### Scenario: Evaluate selective Tailwind source delivery
- **WHEN** the opt-in comparison builds the same fixture with full and selective CSS
- **THEN** it reports linked raw and gzip CSS sizes and checks representative rendered styles
- **AND** the existing public stylesheet remains available without a consumer migration
