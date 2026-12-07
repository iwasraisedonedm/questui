# Rockaway reference studies

The `/catalog/rockaway/` gallery follows the 39 published component records and seven compositions at [Rockaway revision 1e6f1f7](https://github.com/oddurs/rockaway/tree/1e6f1f7448cfd1b81c1774ac096584aa22f4ca65). Each entry provides an original Astro preview, a rendered screenshot and an install resource under `/r/rockaway-<slug>.json`. The examples reuse quesTUI primitives and semantic Tailwind v4 tokens; they do not ship Rockaway code, React, its renderer, or its art.

Git Client, System Monitor and Settings use isolated sample data. Actions only affect the specimen. The narrow Git Client and System Monitor layouts use the container's actual character measure. Rockaway's separate terminal/grid renderer and backend integrations are not part of the web port.

Run `pnpm build` and `node scripts/verify-ui-catalog.mjs` to check the catalog indexes, links and specimens.
