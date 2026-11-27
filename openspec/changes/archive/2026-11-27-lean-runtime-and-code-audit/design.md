## Decisions
DataGrid keeps its semantic static table and editable triggers. Column templates stay inert until an edit is opened; there is at most one live editor per grid. A committed edit, cancel or detach removes the editor. Native validation, caller veto and focus return still apply. Sort decorates each row with the current value and optional numeric key before comparison, retaining stable tie order and missing-value behavior. Filtering and page selection retain existing contracts.

DatePicker keeps its native date input before JS and materializes the day grid on open, or refreshes while already open. Formatters and rows are scoped to one render. It retains roving focus and native input events.

## Non-goals
No blanket CSS purge, catalog-wide asset removal, default pagination/windowing, release-budget adjustment or claim of proof for every dynamic consumer path.
