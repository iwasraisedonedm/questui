# Design

## Context

The repository's package is currently named `tui-components`, but npm resolves that name to an unrelated CLI library. The repository itself has no license file. The intended release is `astro-tui-components@0.2.0`, with the package artifact carrying the same MIT terms as the project's stated WebTUI and Tuimorphic reference projects.

## Goals / Non-Goals

**Goals:**

- Make the installed package name, workspace package, docs, and consumer fixture agree.
- Include package metadata and license terms in the exact archive verified for release.
- Keep the component API and Astro/Tailwind compatibility contract unchanged.

**Non-Goals:**

- Publish from an unmerged branch or publish an artifact before the final consumer matrix passes.
- Add a registry publishing workflow or credentials to repository files.
- Change component behavior as part of package renaming.

## Decisions

### Use the available `astro-tui-components` registry name

Use the unscoped `astro-tui-components` name because the existing `tui-components` package is a distinct CLI product. Registry lookup found no current package record for the chosen name. The repository owner is `iwasraisedonedm`; no third party's scope is assumed.

### Keep the proposed `0.2.0` release number

The release record already proposes `0.2.0` for the additive public component API. The conflicting unscoped name is not the same package identity, so that version remains available under `astro-tui-components`.

### Declare and include MIT terms

Add MIT license text at the repository root and in the package directory, and set package metadata to `MIT`. The WebTUI and Tuimorphic repositories cited by this project each identify MIT licensing. Do not copy their source files into the package; the library's component implementations remain this project's authored code.

### Verify the artifact as an installed consumer

Update the packed-consumer fixture and verifier to install the exact `astro-tui-components@0.2.0` tarball. Run the fixture on Node 22, 24, and 26, then inspect the archive contents and checksum before any registry write.

## Risks / Trade-offs

- [Registry authentication is absent in the current CLI session] → Complete local packaging, verification, and merged release metadata; only publish after an authenticated npm session is available.
- [A public package name can be claimed between lookup and publish] → Recheck the name immediately before publishing and stop if registry metadata appears.
- [Renaming is a public install-path change] → The package has not been published from this repository under the conflicting name; update every project-owned install/import example together.

## Migration Plan

Update package metadata, workspace dependency names, docs, and fixture imports in one release change. Build and verify the tarball on the supported Node versions, merge the source change, recheck registry name/version availability, then publish the exact merged artifact. If a pre-publication check fails, keep the registry unchanged and correct the source or package name before rebuilding.
