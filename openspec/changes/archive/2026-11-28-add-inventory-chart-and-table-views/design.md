## Decisions

- Compose the existing BarChart and Table. The chart represents the whole fixture, clearly labeled, with exact numbers in its native disclosure. A filter changes the visible records, not the baseline chart.
- The table is the server-rendered default and its narrow overflow belongs to a named, keyboard-focusable region. A native View select offers cards and updates the same URL parameters used to restore filters. Detail URLs remain ordinary links.
- A view change may fade in with the existing transition token. Do not animate the first render, filter input, or reduced-motion interactions. CSS never gates visibility or navigation.
- The generated starter copies the existing composition and includes the two extra registry selectors rather than forking its source.
