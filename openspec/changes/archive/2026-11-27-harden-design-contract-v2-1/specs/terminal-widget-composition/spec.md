## ADDED Requirements

### Requirement: Composite keyboard entry and exit
A changed composite SHALL document and verify its pattern-specific keyboard entry, exit, disabled states and distinction between focus and committed selection.

#### Scenario: Navigate the date grid without selecting
- **WHEN** the calendar opens with enabled dates and the user navigates by arrow key
- **THEN** only the active enabled day is a sequential tab stop inside the grid and the input value is unchanged
- **AND** Tab can leave the non-modal calendar and Escape restores focus to its trigger

#### Scenario: Open an unavailable date range
- **WHEN** the bounds cannot yield an enabled date
- **THEN** the grid exposes no day tab stop, provides a readable explanation, and remains dismissible

### Requirement: Optional application panes
Admin and IDE layouts SHALL use available-width connected seams and SHALL NOT render tracks or seams for absent slots.

#### Scenario: Narrow or partial composition
- **WHEN** an application shell has missing optional slots or is embedded in a narrow host
- **THEN** only supplied panes are present in logical DOM order and every adjoining edge has one visible seam

### Requirement: Scoped rendered and support claims
The design contract SHALL identify static Astro builds as the verified baseline and SHALL distinguish focused browser evidence from untested environments.

#### Scenario: Verify focus near overlapping surfaces
- **WHEN** a changed composition uses sticky or overlay chrome
- **THEN** the relevant browser fixture verifies that the focused control is not fully covered and dismissal restores focus when required
- **AND** verification claims distinguish static output, real browser runs, and configurations or devices not exercised
