## Decision

Use the existing frame role, not DOM depth or sibling order, to choose title placement. A direct first-child title in a 2px region inherits the region background and masks only the top stroke. Use logical alignment, keep wrapping titles in normal flow, and use native headings with decorative bracket spans hidden from assistive technology. A region without a title retains its original layout and perimeter.
