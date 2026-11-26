# Spec Delta

## MODIFIED Requirements

### Requirement: Verifiable package entry points

The package SHALL expose documented component and stylesheet entry points under the unique `astro-tui-components` package identity that resolve from an installed package artifact.

#### Scenario: Consumer imports the package

- **WHEN** a consumer installs `astro-tui-components@0.2.0` and uses a documented component or stylesheet entry point
- **THEN** the module and stylesheet resolve at their documented paths
- **AND** the consumer can build the Astro application without relying on workspace-only aliases

## ADDED Requirements

### Requirement: Distinct public package identity

The published npm package SHALL use an identity that distinguishes this Astro library from unrelated packages with similar names.

#### Scenario: Consumer selects the Astro TUI library

- **WHEN** a consumer installs the documented `astro-tui-components` package
- **THEN** the installed package resolves to this repository's Astro component library
- **AND** its documentation and package metadata identify the same product

### Requirement: Included package license

The published package SHALL declare its license and include the corresponding full license text in the source repository and package artifact.

#### Scenario: Consumer inspects package terms

- **WHEN** a consumer inspects the installed package metadata or archive
- **THEN** the declared license matches the included license text
- **AND** the license text is available with the package files
