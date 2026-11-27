## Context
The full package CSS includes both precompiled Tailwind utilities and shared authored CSS. Explicitly scanning only the required component sources can reduce the former without deleting the latter.

## Decisions
Build the same small page twice from one tarball. Compare only its linked stylesheet bytes and representative browser behavior. Private benchmark paths do not form a supported app import. Keep the legacy stylesheet unless savings justify the compatibility cost. Use aria-selected on the committed day grid cell, while retaining roving focus and the input's authoritative value. Use that same selection state for styling.

## Non-goals
No global CSS purge, styling architecture rewrite, full accessibility certification, package publication or retag.
