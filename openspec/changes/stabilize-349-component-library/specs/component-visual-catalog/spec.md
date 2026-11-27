## ADDED Requirements

### Requirement: Deterministic screenshot provenance

Every default screenshot SHALL be a PNG captured from its actual isolated Astro preview at dark theme, standard density and consistent 2x scale, with deterministic fixtures and recorded provenance.

#### Scenario: Maintainer captures a component

- **WHEN** the preview is ready and fonts and content are stable
- **THEN** Playwright captures the real frame and records slug, source and fixture digest, dimensions and image digest
- **AND** the public and built catalog link the same verified image with accessible alternative text

### Requirement: Complete visual regression coverage

The project SHALL verify all 349 exports across nine themes and three densities, totaling 9,423 distinct component/theme/density cases, plus applicable interaction and responsive cases.

#### Scenario: Maintainer runs visual verification

- **WHEN** the full matrix executes
- **THEN** all cases have recorded results and intentional diffs are reviewed
- **AND** missing, stale, clipped or unexplained captures prevent release acceptance

### Requirement: Public and internal image separation

The public documentation SHALL provide one verified representative PNG per export while additional theme, state and responsive baselines remain internal unless intentionally published.

#### Scenario: Consumer opens the catalog

- **WHEN** a stabilized release is built
- **THEN** exactly 349 default component screenshot references resolve
- **AND** internal regression assets do not unnecessarily inflate the distributed package
