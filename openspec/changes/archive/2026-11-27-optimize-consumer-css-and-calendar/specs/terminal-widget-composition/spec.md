## ADDED Requirements

### Requirement: Semantic calendar selection
DatePicker SHALL expose its selected day as the selection of a grid cell, not as a pressed button. The native date input remains the source of the selected value.

#### Scenario: Move focus away from a selected date
- **WHEN** the user moves keyboard focus from the selected day to another day without activation
- **THEN** the prior grid cell remains selected and the input does not change
- **AND** an empty value leaves the grid without a selected cell
