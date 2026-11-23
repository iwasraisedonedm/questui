# TUI Components

An Astro-native component framework for terminal-inspired interfaces. Components are authored in Astro, styled with Tailwind CSS v4, and use small browser-native enhancements where needed.

## Workspace

- `packages/ui` contains the installable Astro components and theme.
- `apps/docs` is the component showcase and documentation site. It also serves the shadcn-compatible registry at `/r`.

## Get started

```sh
pnpm install
pnpm dev
```

The development command builds the framework stylesheet and starts the showcase. To check the production output, run `pnpm build`.

## Status

Early foundation release. Current components: Button, Input, Textarea, Checkbox, Badge, Card, Alert, Separator, Spinner, and Progress.
