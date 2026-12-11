# MSKFit Anatomy Viewer (private publication candidate)

Standalone source-only snapshot of the accepted local native review viewer. Not yet a public release, not a deployed service and not a clinical atlas. This package deliberately contains no model binaries, extracted reports/catalog JSON, pain maps, educational content, membership code, backend, secrets, or customer data.

## Development

Node >=22.16 with type stripping support; use the existing Three.js, Vite and TypeScript dependency ranges from the parent project. In an independent checkout install dependencies (owner-approved environment step), then run npm test, npm run build and npm run dev. The current demo intentionally retains the dev-only loopback restriction and exact audited local-file input gate. It does not send files to any server. The build is a compilation check, not permission or support for a production deployment.

Use the previously audited local GLB, extraction report, catalog and optional tendon-materials sidecar. These files are not included or cleared for public distribution. Do not fetch arbitrary remote models or mix skeletons. 307 Natural V4 profiles are illustrative, not clinically validated. The two fascia lata exclusions, original keys, accepted trapezius labels and source geometry are unchanged.

## Host boundary

The standalone viewer emits mskfit:anatomy-selection on window. See src/review/selectionBridge.ts. Detail is null for no selection, otherwise schemaVersion=1, modelSha256, sourceName, kind and candidateLegacyId (nullable). No geometry, clinical content, authentication state, or patient data. The eventual private host resolves the exact model revision and source name against an approved identity map, and enforces membership server-side before returning proprietary content. Candidate IDs and UI events are untrusted inputs, never permission or clinical validation. This event is a local UI contract, not a cross-origin protocol. No private host integration, membership, or API exists in this package.

## Licensing / publication gate

Viewer code license must be selected and confirmed before public release. No implicit permission is granted by preparing this private candidate. Third-party libraries have their own licenses. Model provenance and applicable CC BY-SA obligations are separate: https://github.com/Z-Anatomy/Models-of-human-anatomy/blob/master/License.txt ; https://creativecommons.org/licenses/by-sa/4.0/ . Noncommercial or uncleared contributions must be excluded or cleared. The author has requested open access to model-reading application code: https://github.com/Z-Anatomy/Models-of-human-anatomy/issues/12#issuecomment-6317595745 . The scope of that request remains unresolved; publishing this viewer is not a legal clearance.

Publish only a separately reviewed allowlisted tree in a NEW repository with fresh independent history; never make the parent repository public, mirror its branches/history, or copy its raw-data, docs, private content or credentials. This snapshot is staged in the parent private repository pending full tests/build/browser review and explicit publication/visibility gate. Keep package.json private until any separately authorized package registry release. No binary or asset distribution authorized.
