# package-documentation Specification

## Purpose

The package README helps Astro developers install the library and identify the components and themes available in the published package.

## Requirements

### Requirement: README inventories all exported components

The package README SHALL identify every component exported from the package entry point.

#### Scenario: Consumer checks component availability

- **WHEN** a consumer reads the package README
- **THEN** the component inventory includes every component exported by the package

### Requirement: README inventories all themes

The package README SHALL list every theme name supported by the package stylesheet.

#### Scenario: Consumer checks theme availability

- **WHEN** a consumer reads the package README's theme guidance
- **THEN** the guidance lists every theme supported by the stylesheet
