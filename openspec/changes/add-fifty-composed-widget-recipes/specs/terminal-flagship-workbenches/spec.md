## ADDED Requirements

### Requirement: Copy-and-own composed widget recipes

The documentation SHALL present 50 distinct widget recipes in five collections of ten. Each recipe SHALL have a rendered preview of a distinct job and an install path in the local registry. Recipes SHALL use canonical semantic theme tokens and caller-owned typed inputs, provide a deliberate empty state and not require a live provider. Any native interaction SHALL remain locally scoped.

#### Scenario: Consumer installs a service health recipe

- **WHEN** an Astro and Tailwind consumer applies the service health recipe from the local registry
- **THEN** the recipe, shared frame, theme, and declared primitives are available as local source
- **AND** its status labels and dependency direction are readable using native HTML and the selected palette
- **AND** the consumer supplies their own records instead of receiving fixture data
