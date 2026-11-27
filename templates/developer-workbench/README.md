# Developer workbench starter

A standalone Astro/Tailwind starter with recorded changes, searchable build output and a separate request-records route. Open the searchable command palette with Ctrl+K, ⌘+K, or the visible Open commands button. Search by task, use arrows/Enter to jump, or Escape to return. The shortcut leaves editing controls alone. Its local draft is for review only. It does not execute a shell, read a live repository, save a draft or dispatch a request.

Copy this directory outside the provider checkout. Build the provider with pnpm build, then run these commands from the provider. Replace TARGET with the copied directory. The commands show a no-write diff; repeat each with --apply once reviewed.

    pnpm tui add block/workspace-navigation --target TARGET --registry apps/docs/dist/r --diff
    pnpm tui add block/repository-change-summary --target TARGET --registry apps/docs/dist/r --diff
    pnpm tui add terminal-output --target TARGET --registry apps/docs/dist/r --diff
    pnpm tui add command-palette --target TARGET --registry apps/docs/dist/r --diff
    pnpm tui add block/api-response-inspector --target TARGET --registry apps/docs/dist/r --diff
    pnpm tui add block/request-draft --target TARGET --registry apps/docs/dist/r --diff

Install the starter's pinned dependencies from TARGET and run pnpm dev or pnpm build. The landing page and /requests/ are separately addressable. Keep credentials and real provider actions outside the fixture.
