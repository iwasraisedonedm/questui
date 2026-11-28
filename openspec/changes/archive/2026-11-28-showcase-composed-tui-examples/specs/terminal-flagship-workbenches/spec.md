## ADDED Requirements

### Requirement: Discoverable composed examples

The documentation SHALL provide a gallery of runnable composed examples separate from the installable starter recipes. The gallery SHALL state the task and main UI patterns for each showcased example.

#### Scenario: Reader explores the analytics composition

- **WHEN** a reader follows Examples from the documentation home and opens the analytics workspace
- **THEN** the page shows a session chart, a filterable sources table, and a local report review
- **AND** it distinguishes measured zero from a missing observation and inherits the selected site palette
- **AND** the reader can find the corresponding standalone starter without changing any installed files
