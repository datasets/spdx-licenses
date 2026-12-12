# Provenance

Retrieved 12 December 2026 (UTC) with `curl -fsS`, User-Agent `datahub-commons-refresh/1.0 (+https://github.com/datasets; hello@datahub.io)`.

Files: `releases/<tag>-licenses.json` and `releases/<tag>-exceptions.json`, from `https://raw.githubusercontent.com/spdx/license-list-data/<tag>/json/licenses.json` (and `exceptions.json`), for every tag of github.com/spdx/license-list-data (v2.4 to v3.29.0). Tag v3.1.1 was left out: it is a data-repository re-tag of list version 3.1 with the same 373 licences and 29 exceptions.

Current release: tag `v3.29.0` (annotated tag object `76c9a79bb7d2bf851143b76b3935a4d7cbaa644b`, commit `31ba1a50e5397e00a304dbadc76531740e89ee48`), GitHub release published 2026-09-16T17:49:27Z, `licenseListVersion` 3.29.0, `releaseDate` 2026-09-16T00:00:00Z.

SHA-256:
- `releases/v3.29.0-licenses.json`: 47d1cc681abe31166b342b6cc4aab13a6ba8ea5c48794697fe3bf8b1dbaf509a
- `releases/v3.29.0-exceptions.json`: 59ee7c150de521d635cbf9367b8cf543b8da6781ea3ac1c073d305524f84ada2

Untagged `main/json/licenses.json` is a later, unreleased state (licenseListVersion `4103e93`, 25 Nov 2026 when checked on 10 Dec); it is deliberately not used.

Terms, as published (checked 12 December 2026):
- github.com/spdx/license-list-data README, "Licensing Information": "Please see the respective repositories for licensing information." (points to spdx/license-list-XML and the tools repository).
- spdx/license-list-XML carries `SPDX-License-Identifier: CC0-1.0` only on schema and build files (Makefile, schema/ListedLicense.xsd, validate-schema.py), not on the licence entries.
- `accessingLicenses.md` in license-list-data is itself CC-BY-3.0; that covers the report, not the list.
Decision (Factory review, 10 Dec 2026, factory-but.28.1): ship identifiers, names, flags and links only, as CC0-1.0 (facts are not copyrightable); leave the licence texts out.
