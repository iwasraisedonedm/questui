# Tasks

## 1. Establish the public package identity

- [x] 1.1 Rename the package to `astro-tui-components@0.2.0`, set public repository/package metadata, update workspace filters, and refresh the lockfile; verify pnpm resolves the renamed workspace package.
- [x] 1.2 Update every package install/import example, docs-app import, and packed-consumer fixture to use `astro-tui-components`; verify no package specifier still resolves to the conflicting `tui-components` name.

## 2. Declare package terms

- [x] 2.1 Add MIT license text to the repository and package and set package license metadata; verify the root and packed license files are identical and metadata says `MIT`.
- [x] 2.2 Update the package README and release record to identify `astro-tui-components@0.2.0`; verify documented commands and links resolve.

## 3. Verify the exact release artifact

- [x] 3.1 Verify current merged source using existing build and applicable checks; record actual results. Screenshots are optional.
- [x] 3.2 Pack the current merged source, inspect package metadata, exports, CSS, README and license, and record exact archive SHA-256.
- [x] 3.3 Verify the exact current archive with the existing packed-consumer fixture; record supported environments actually tested.

## 4. Publish the verified release

- [ ] 4.1 After the source PR is merged, recheck the npm name and version, publish the verified `astro-tui-components@0.2.0` archive, and verify the registry version and dist-tag resolve to that artifact.
- [x] 4.2 Create and push the matching `v0.2.0` Git tag at the merged, verified artifact source; verify the peeled remote tag points to that commit. The owner authorized tagging without npm publication.

## Workflow follow-up

- Archive this change only after its package identity, license, artifact, compatibility, publication, and tag tasks have completed.
- Do not publish a different tarball or change the package name after verification without repeating the artifact and consumer checks.

Current scope adjustment: exhaustive screenshot verification is optional. Historical checked tasks describe the earlier release source only; verify the exact current artifact before publication if source has changed. No screenshot count gates publication.

PR #52 closed the expanded source-development scope with 356 exports. The historical PR #16 archive is superseded. On 2026-11-27, the merged PR #80 artifact was rebuilt, independently inspected, hash-pinned and installed in a fresh Astro consumer. See the current candidate in `docs/release/0.2.0-preparation.md`. The verified source was tagged on GitHub. The owner explicitly deferred npm publication, so 4.1 remains open and this change stays active.
