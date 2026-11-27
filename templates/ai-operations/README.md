# AI operations starter

A standalone Astro/Tailwind starter with a worker roster, recorded context budgets and a local review queue. It does not call an agent, model or tool, save approvals, or connect to a provider.

Copy this directory outside the provider checkout. Build the provider with pnpm build, then run these commands from the provider. Replace TARGET with the copied directory. The commands show a no-write diff; repeat each with --apply once reviewed.

    pnpm tui add block/workspace-navigation --target TARGET --registry apps/docs/dist/r --diff
    pnpm tui add block/multi-agent-workspace --target TARGET --registry apps/docs/dist/r --diff
    pnpm tui add block/token-budget-meter --target TARGET --registry apps/docs/dist/r --diff
    pnpm tui add block/agent-review-queue --target TARGET --registry apps/docs/dist/r --diff
    pnpm tui add block/agent-approval-checklist --target TARGET --registry apps/docs/dist/r --diff

Install the starter's pinned dependencies from TARGET and run pnpm dev or pnpm build. The landing page and /review/ are separately addressable. Your app owns upstream data and any real permission checks.
