## Decisions
Keep Astro's analyzer authoritative for Astro files and use Biome for supported JS/TS/JSON only, excluding generated and archived output. Use one checked-in workspace type scope to cover docs, public UI and block source with the existing Astro/TypeScript versions. Correct narrow source defects rather than suppressing the gate. Keep production compiler defaults and measure their impact against temporary local config overrides.

## Non-goals
No competing lint stack, experimental Astro formatting, additional minifier, manual output rewrites or publish actions.
