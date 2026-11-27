# Developer and agent discovery

Section 07 now includes a unified local CLI and read-only discovery. Build the authorized provider checkout first.

    pnpm build
    pnpm tui search "Infrastructure & DevOps" --kind block --registry apps/docs/dist/r
    pnpm tui inspect block/service-health --registry apps/docs/dist/r
    pnpm tui starter list
    pnpm tui starter create analytics-platform --out /path/to/new-app
    pnpm tui starter create analytics-platform --out /path/to/new-app --apply

Starter creation is a no-write plan unless apply is explicit. Apply requires a new destination and never installs dependencies or overwrites an existing directory. The generated README lists the local registry selectors. See the [install workflow](../components/CONSUMER-WORKFLOW.md) and [starter catalog](APPLICATION-STARTERS.md).

The docs build exposes /component-catalog.json (357), /block-catalog.json (150), /starter-catalog.json (10) and /llms.txt. These document source inventory and usage routes, not universal runtime certification.

## Component playground

Open `/playground/` from the component catalog. Five live specimens (DataGrid, CommandPalette, Input, Tabs and Button) show working states. Choose one of the nine canonical palettes and three registered densities; share the current settings through the URL without changing the docs theme. Each specimen has its corresponding Astro package usage and a separate command for a managed local registry install. Source is selectable without clipboard permission or JavaScript. This curated workbench supplements the full 357-component catalog.

## Read-only local MCP server

Point a local MCP client at the following process using absolute paths to your verified checkout and built registry:

    node /absolute/provider/scripts/tui-registry-mcp.mjs --registry /absolute/provider/apps/docs/dist/r

Configure it as a local stdio server. The implemented lifecycle and transport follow the [MCP lifecycle](https://modelcontextprotocol.io/specification/2025-11-25/basic/lifecycle), [stdio transport](https://modelcontextprotocol.io/specification/2025-11-25/basic/transports#stdio), and [tools](https://modelcontextprotocol.io/specification/2025-11-25/server/tools) conventions. Explicit protocol versions tested are 2025-11-25 and 2025-06-18; this is not a remote MCP service or an automatic editor installation.

| Tool | Inputs and result |
|---|---|
| tui_registry_search | Optional query, kind, limit (1–50) and offset. Returns the matched metadata, count, usage/preview routes and next offset. |
| tui_registry_inspect | Exact named component, theme or block selector such as block/service-health. Returns local dependency names, managed destination paths and a docs route. |
| tui_starter_list | No arguments. Lists ten standalone apps and their direct routes. |
| tui_starter_inspect | Exact starter name. Returns routes and local registry selectors. |

The bridge has no filesystem write, install, shell, network or arbitrary-path tools. It does not return component payloads or run anything found in metadata. Use the separately authorized CLI to review and apply changes.

## Verify

    pnpm validate
    pnpm test:developer-tooling
    pnpm test:registry-workflow

These check generated inventories, starter creation safeguards, local tool negotiation and call results, a real managed registry install, and compatibility with existing component and block targets. External marketplace publishing and editor setup are separate.
