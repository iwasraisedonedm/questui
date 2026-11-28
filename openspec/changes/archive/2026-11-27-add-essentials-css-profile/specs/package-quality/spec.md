## ADDED Requirements

### Requirement: Opt-in Essentials stylesheet
The package SHALL provide a prebuilt Essentials import for Box, Button, Badge and DatePicker without changing the default full stylesheet or requiring the consumer to scan package sources.

#### Scenario: Small Astro application opts into Essentials
- **WHEN** a static Astro consumer imports Essentials instead of the full stylesheet and uses the supported components
- **THEN** the exact packed package builds with the supported components, theme and interaction states
- **AND** an identical representative route has materially smaller linked CSS
- **AND** the full package stylesheet and registry install remain available for other components

#### Scenario: A maintainer revises shared component styling
- **WHEN** an authored rule belongs to the Essentials profile
- **THEN** the build uses explicit ownership and original cascade order rather than copying declarations or guessing from selector names
