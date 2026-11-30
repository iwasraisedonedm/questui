# Proposal

## Why

The library now uses quesTUI for the project and the lowercase questui package name. The source tag is historical and the npm artifact for the renamed package must be independently verified before any authorized release.

## What Changes

- **BREAKING** Rename the unpublished package and all documented import/install paths to `questui`.
- Set the release version to `0.2.0`, add repository metadata, and configure public npm access.
- Add an MIT license to the repository and package artifact, consistent with the two cited source projects' MIT licenses and the planned release process.
- Build, inspect, hash, and verify the selected quesTUI release archive on Node 22, 24, and 26 before publication.
- Publish the verified package after source changes are merged and the npm account is authenticated.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `package-quality`: specify the unique public package identity, declared license, and verifiable install paths for the release artifact.

## Impact

This changes the npm package name and consumer import paths across package metadata, documentation, the docs application, and the packed-consumer fixture. The implementation remains Astro-native with the existing component API. The package archive, Node compatibility evidence, release record, OpenSpec state, and public registry entry are affected. No component runtime dependency is added.
