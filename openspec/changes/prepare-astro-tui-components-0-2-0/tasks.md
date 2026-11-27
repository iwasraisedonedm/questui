# Tasks

## 1. Establish the public package identity

- [x] 1.1 Rename the package to `astro-tui-components@0.2.0`, set public repository/package metadata, update workspace filters, and refresh the lockfile; verify pnpm resolves the renamed workspace package.
- [x] 1.2 Update every package install/import example, docs-app import, and packed-consumer fixture to use `astro-tui-components`; verify no package specifier still resolves to the conflicting `tui-components` name.

## 2. Declare package terms

- [x] 2.1 Add MIT license text to the repository and package and set package license metadata; verify the root and packed license files are identical and metadata says `MIT`.
- [x] 2.2 Update the package README and release record to identify `astro-tui-components@0.2.0`; verify documented commands and links resolve.

## 3. Verify the exact release artifact

- [x] 3.1 Run docs validation/build, registry and screenshot verification, and all 23 Chromium interaction checks; verify all commands pass on the release source.
- [x] 3.2 Pack `astro-tui-components@0.2.0`, inspect its metadata, exports, CSS, README, and license, and record the tarball SHA-256; verify no workspace-only files are required.
- [x] 3.3 Run the exact packed artifact through the consumer fixture on Node 22.23.4, 24.22.3, and 26.13.1; verify all three static Astro builds pass.

## 4. Publish the verified release

- [ ] 4.1 After the source PR is merged, recheck the npm name and version, publish the verified `astro-tui-components@0.2.0` archive, and verify the registry version and dist-tag resolve to that artifact.
- [ ] 4.2 Create and push the matching `v0.2.0` Git tag at the merged release source; verify the remote tag points to the published source commit.

## Workflow follow-up

- Archive this change only after its package identity, license, artifact, compatibility, publication, and tag tasks have completed.
- Do not publish a different tarball or change the package name after verification without repeating the artifact and consumer checks.

Current scope adjustment: exhaustive screenshot verification is optional. Historical checked tasks describe the earlier release source only; verify the exact current artifact before publication if source has changed. No screenshot count gates publication.
