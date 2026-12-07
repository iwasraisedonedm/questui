# SRCL Signal Desk

An original quesTUI implementation of the terminal-workspace direction from [Sacred Computer](https://www.sacred.computer/) and its [component catalog](https://www.sacred.computer/llm/components/AGENTS.md). The workspace ships as a complete composition, not an API port of the upstream library. No React, upstream styles or assets, host shell, network telemetry, or service credentials are involved.

- **Signal Desk** brings together a pointer- and keyboard-resizable sidebar, live relay selection and readouts, nested menus, local JSON export, About dialog, status strip, and an ASCII canvas.
- **ASCII Canvas** supports three original signal modes, explicit Play/Pause and single-frame stepping. Starts paused, does not announce each animation frame, and pauses when the page is hidden.
- **Nested Actions** demonstrates keyboard traversal and focus restoration through quesTUI's existing menu primitive.
- **Resizable Layout** includes pointer dragging and a native width slider on wide layouts, and stacks without horizontal scrolling on mobile.

All relay data is deterministic and local. The code resources include required sibling files and registry dependencies. See [the live catalog](https://questui-git-main-questiclessss.vercel.app/catalog/srcl/) for individual previews, screenshots, and installable code.
