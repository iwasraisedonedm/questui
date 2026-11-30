# Design

## Context

The tagged release predates the quesTUI rename. Rebuilding from that tag reproduces the original package name; building current source produces `questui`. Both use the project's MIT license.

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

### Use the available `questui` registry name

Use `questui` as the lowercase package name. Registry lookup at the rename found no published package by that name. Recheck availability before any authorized publication.

### Keep the proposed `0.2.0` release number

The release record already proposes `0.2.0` for the additive public component API. The existing source tag is immutable. A branded release needs a fresh verified artifact and its own release decision.

### Declare and include MIT terms

Add MIT license text at the repository root and in the package directory, and set package metadata to `MIT`. The WebTUI and Tuimorphic repositories cited by this project each identify MIT licensing. Do not copy their source files into the package; the library's component implementations remain this project's authored code.

### Verify the artifact as an installed consumer

Update the packed-consumer fixture and verifier to install the exact `questui@0.2.0` tarball. Run the fixture on Node 22, 24, and 26, then inspect the archive contents and checksum before any registry write.

## Risks / Trade-offs

- [Registry authentication is absent in the current CLI session] → Complete local packaging, verification, and merged release metadata; only publish after an authenticated npm session is available.
- [A public package name can be claimed between lookup and publish] → Recheck the name immediately before publishing and stop if registry metadata appears.
- [Renaming is a public install-path change] → The package has not been published from this repository under the conflicting name; update every project-owned install/import example together.

## Migration Plan

Update package metadata, workspace dependency names, docs, and fixture imports in one release change. Build and verify the tarball on the supported Node versions, merge the source change, recheck registry name/version availability, then publish the exact merged artifact. If a pre-publication check fails, keep the registry unchanged and correct the source or package name before rebuilding.
