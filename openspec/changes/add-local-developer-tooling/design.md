# Design

Use one bounded local registry reader for CLI search/inspect, installer source reads and the MCP bridge. It validates the canonical index, named inputs, file types, generated item targets and dependency namespace. Discovery never returns source content or dereferences arbitrary request paths.

Delegate starter creation to the existing scaffold through an argv array, preserving default preview and explicit apply. Catalog routes are prerendered from the same block and starter definitions. No second registry or dependency graph.

The read-only MCP server takes one registry directory at startup. It implements the stdio handshake and four local metadata tools. It has no apply, write, shell, network or arbitrary file tools. Bound input frames and search pages; split tool failures from protocol errors. No remote server or editor configuration is created.
