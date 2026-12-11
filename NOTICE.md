# Scope of licenses and third-party attribution

## Independently authored software

The MIT license in [LICENSE](LICENSE) applies to the original MSKFit viewer software and its original software documentation, including the original procedural rendering implementation and tests, to the extent MSKFit holds the rights to license them. It does not relicense third-party material. References, anatomical identifiers, source-specific parameters and other data derived from third-party assets retain any applicable source terms; the MIT grant is not a claim of ownership of those materials. The MSKFit name and marks are not granted as trademarks by the software license.

## Model data (not included)

This repository does not distribute model binaries, extraction reports, catalogs, tendon sidecars, pain-map illustrations or proprietary educational datasets. The local review supports only a pinned, separately obtained reference dataset. Do not interpret the MIT software license as permission to redistribute that dataset.

The source model uses Z-Anatomy and BodyParts3D. The upstream attribution notice identifies:

- BodyParts3D, The Database Center for Life Science, CC BY-SA 2.1 Japan (historical attribution retained as requested by Z-Anatomy). [Original download](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/download.html) and [historical license](https://creativecommons.org/licenses/by-sa/2.1/jp/).
- Z-Anatomy, the libre 3D atlas of anatomy, CC BY-SA 4.0. [Source](https://github.com/Z-Anatomy/Models-of-human-anatomy), [upstream attribution and license](https://github.com/Z-Anatomy/Models-of-human-anatomy/blob/master/License.txt), [license terms](https://creativecommons.org/licenses/by-sa/4.0/).
- The upstream notice also identifies University of Dundee cranial nerve/foramina material under CC BY 4.0, inner ear material under CC BY-NC-SA 4.0, kidney material by Lissie Cowley under CC BY-NC 4.0, and Brainder/white matter reference materials without a specific license in that notice. These references do not establish that any of those contributions are present in the selected viewer dataset.

The upstream source's general license does not override third-party exceptions. Keep all applicable notices, identify changes and retain applicable ShareAlike rights and the rights of recipients. Noncommercial or uncleared third-party contributions must not be distributed for commercial use without appropriate rights. Model-specific derived data in this software is not a substitute for a provenance manifest or an authorization to relicense model assets.

The reference preparation includes a subset extraction/conversion to GLB, material-range recovery and illustrative procedural muscle surface rendering. Display-only name corrections and review exclusions do not alter the underlying source geometry. None of this establishes independent clinical accuracy or commercial clearance for the asset package.

The Z-Anatomy maintainer has requested open access to model-reading application code in [issue #12](https://github.com/Z-Anatomy/Models-of-human-anatomy/issues/12#issuecomment-6317595745). The scope of that request has not been conclusively resolved. Providing the viewer source does not constitute an agreement by the upstream authors, third-party asset clearance, or endorsement.

## Dependencies

Three.js, Vite, TypeScript and their dependencies have their own license and notice requirements. Obtain dependencies from their normal package distribution and retain the applicable notices. Do not infer a dependency license from this repository's MIT license.

No proprietary educational content, authentication implementation, customer records, or commercial service credentials are licensed or included here.
