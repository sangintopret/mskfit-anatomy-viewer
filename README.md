# MSKFit Anatomy Viewer

Independent Three.js viewer source for local anatomical model review. The viewer provides structure selection, search, regional and layer controls, rotation, zoom, isolation, transparency and illustrative procedural bone and muscle materials. The Natural V4 profiles cover 307 source muscle meshes; their directions are illustrative and not clinically validated.

## Run locally

Use Node.js 22.16 or newer with type-stripping support and an installed npm. From this repository's root:

```sh
npm install
npm test
npm run build
npm run dev
```

Open http://127.0.0.1:4174/. The development server is loopback-only. The viewer intentionally disables model loading outside the local development environment. A successful production compilation is not a production-ready anatomical viewer.

### Reference files

The local-file loader currently accepts only the audited GLB and matching report and catalog, with an optional tendon-materials JSON sidecar. Their identity and hash checks are defined in `src/review/nativeReview.ts` and `src/review/main.ts`. All such input files must be obtained separately under their applicable licenses. They are not shipped with this repository, and arbitrary or differently registered datasets are not supported. File loading occurs in the browser; the viewer does not upload model files.

No model binary, catalog, report, pain-map image, educational database, proprietary service or credential is included. Do not commit input datasets or build products. The model-input distribution and provenance questions remain separate from the source-code release.

## Integration contract

The viewer emits `mskfit:anatomy-selection` on `window`. See `src/review/selectionBridge.ts`. Its detail is null for no selection, otherwise schemaVersion=1, modelSha256, sourceName, kind and candidateLegacyId (nullable). No geometry, private content or user data is passed. A host must resolve identity against the matching model revision and independently authorize any private data access. A UI event is neither permission nor clinical evidence. This is a local UI event, not a cross-origin protocol. No host application or API implementation is included.

## License

Original viewer software and original software documentation: [MIT](LICENSE). Third-party material and model-derived data remain subject to applicable source terms. See [NOTICE.md](NOTICE.md) for the scope, upstream attribution, third-party exceptions and limitations. Model assets are not relicensed under MIT. This is a source-only local review tool, not a clinical atlas or a clearance for commercial asset distribution.
