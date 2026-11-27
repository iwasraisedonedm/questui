# Proposal: unified starter CLI and read-only registry discovery

## Why
Starter scaffolding and agent discovery exist at different layers. A developer needs one local CLI for known operations, and an agent needs registry metadata without write access or unrestricted filesystem tools.

## What changes
- Add starter list/create to the existing CLI without changing the scaffold's no-write default and overwrite guard.
- Publish build-time block and starter catalog routes alongside the existing component catalog.
- Add a narrow stdio MCP discovery server for named local resources only.

## Capabilities
- terminal-developer-tooling
