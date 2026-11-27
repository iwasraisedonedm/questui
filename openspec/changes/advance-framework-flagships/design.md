# Design

Use a shared Astro flagship frame, native headings, actual routes and canonical composition. Infrastructure uses the same underlying navigation, records, capacity and history blocks already in the registry. The agents example inspects locally supplied events and review state. The API example selects prerecorded request/response pairs; no request can be sent. Direct routes and static markup preserve the reference content without JavaScript.

DataGrid gains optional groupBy and bulkSelect. Group scope is native tbody and rowgroup, sorting stays within each group, and select-visible is local to the current filter without clearing preexisting hidden selections. TerminalOutput gains opt-in search and level filtering over known lines only. Existing defaults, exports and registry slugs remain compatible.

The infrastructure starter is deliberately a standalone project. The local installer generates only managed components and styles. Its pages own routes and fixture records independently. Discover registry metadata before mutating anything; search and inspect are independent of a target app and reject apply.
