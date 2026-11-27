## ADDED Requirements

### Requirement: Incremental change verification

Changed components SHALL receive applicable design, build, interaction and accessibility checks, with actual outcomes recorded.

#### Scenario: Incremental change verification

- **WHEN** a feature batch is prepared
- **THEN** unexecuted checks remain pending and defects encountered are addressed

### Requirement: Verified release artifact

Release publication SHALL use the exact verified package artifact with matching source, version and documentation.

#### Scenario: Verified release artifact

- **WHEN** a maintainer publishes a release
- **THEN** required current release checks have passed and provenance is recorded
