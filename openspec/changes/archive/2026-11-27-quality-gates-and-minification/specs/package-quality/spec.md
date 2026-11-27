## ADDED Requirements

### Requirement: Reproducible workspace quality checks
The workspace SHALL provide a pinned, read-only validation path for Astro types and maintained JS/TS/JSON lint and formatting. Generated artifacts SHALL be verified by their own established checks.

#### Scenario: Validate on a contributor machine
- **WHEN** a contributor runs the workspace validation commands
- **THEN** Astro checks the docs, UI and block source and Biome checks the configured source scope
- **AND** experimental Astro formatting is not used and production files are not rewritten during checking
