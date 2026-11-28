# TUI diagram atlas

Run the docs app and open `/widgets/diagram-atlas/`. It maps each of the 52 numbered types in the [Diagram Design gallery](https://cathrynlavery.github.io/diagram-design/) to a live TUI recipe and its copy-source install plan. Its source of truth is [the crosswalk](../../packages/widgets/src/diagram-atlas.mjs); the docs build rejects missing mappings.

This is a taxonomy adaptation. We did not import the editorial templates, palettes, fonts, source fixtures, exporters or motion engine. The widgets use the existing Astro registry, square terminal chrome, inherited palette tokens, and data or text equivalents. Fixture data is illustrative, not a live integration.

Coverage is by numbered type, not by every reference variation or interchange format. For example, the process-description widget teaches the consumption/production subset of SBGN, and the atlas does not implement native UML, SBGN, Mermaid, or draw.io parsing. See the [widget installation guide](WIDGET-RECIPES.md) for local copying and override conventions.

Wide diagrams and tables scroll within their own labeled panels. Graph connectors reserve room for their labels; if a label still cannot fit, the readable node and connection list opens by default.
