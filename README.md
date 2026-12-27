SPDX identifiers are the short names, such as `MIT`, `Apache-2.0` and `GPL-3.0-or-later`, that software packages, code scanners and data catalogues use to say which licence applies. This dataset lists all 740 licences and 86 licence exceptions on the SPDX License List (release 3.29.0, September 2026), with whether each is approved by the Open Source Initiative (OSI) or counted as free by the Free Software Foundation (FSF), and how big the list was at every release since 2016.

## What stands out

- **The list has more than doubled in ten years.** It had 334 licences in April 2016 and 500 by the end of 2022; 240 more have been added since, to 740 in September 2026. Exceptions went from 25 to 86.
- **Most listed licences carry neither approval.** Of the 708 current (not deprecated) licences, 141 are OSI-approved and 109 are marked free by the FSF; 63 have both marks and 521 have neither. SPDX records an FSF verdict for only 147 licences, so many have simply not been assessed. The list records licences found in real code, not recommended ones.
- **Variants make up much of the list.** Among current licences there are 55 Creative Commons identifiers (plus CC0), 41 BSD variants, 34 GNU identifiers (GPL, LGPL, AGPL and GFDL) and 26 "Historical Permission Notice and Disclaimer" (HPND) variants.

## Data

- `data/licenses.csv`: one row per licence identifier (740), with name, deprecated, OSI-approved and FSF-free flags, the first release that lists it and its spdx.org page.
- `data/exceptions.csv`: one row per exception (86), the clauses added to a licence with `WITH`, as in `GPL-2.0-or-later WITH Classpath-exception-2.0`.
- `data/links.csv`: other places each licence or exception text is published (SPDX's "see also" links), one row per link.
- `data/releases.csv`: number of licences, deprecated licences, OSI-approved licences and exceptions at each of 33 list releases from 2.4 (April 2016) to 3.29.0.

The licence texts themselves are not included: follow `reference_url` to read them on spdx.org.

## Caveats

- **Listed is not used.** SPDX gives no usage counts; a licence found in one old package counts the same as MIT.
- **Deprecated identifiers are still in the data** (32 licences, 1 exception), because older documents use them. `GPL-2.0` and `GPL-2.0+`, for example, were replaced by `GPL-2.0-only` and `GPL-2.0-or-later`. Filter on `is_deprecated` for the current list.
- **A blank FSF flag is not "no".** SPDX gives an FSF value for only 147 licences; blank means it records none.
- **`first_listed` starts at 2.4.** Earlier releases are not in SPDX's data repository, so 334 identifiers show "2.4 or earlier". Identifiers match case-insensitively (`WXwindows` in 2.4 is `wxWindows` today). `KiCad-libraries-exception` first appeared as a licence (3.17) and moved to the exceptions list.

## Source and licence

[SPDX License List](https://spdx.org/licenses/), maintained by the SPDX Legal Team (a Linux Foundation project), from the tagged release files in [spdx/license-list-data](https://github.com/spdx/license-list-data): `json/licenses.json` and `json/exceptions.json` at tag `v3.29.0` (released 16 September 2026; commit `31ba1a5`) and at each earlier tag back to `v2.4`, retrieved 12 December 2026 and archived in `archive/`.

SPDX states no licence for the list itself: its data repository says "Please see the respective repositories for licensing information", and the `CC0-1.0` notices in the source repository cover only its schema and build files. The identifiers, names, approval flags and links here are facts, and we dedicate whatever rights we hold in this compilation to the public domain under [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). The licence texts, which have their own copyright, are left out. Please credit "SPDX License List, spdx.org/licenses".

Changes made here: JSON converted to CSV, "see also" links split into their own table, release dates in ISO format (the 2.6 file states "6 Jan 2016", corrected to 2017), and `first_listed` and the release counts computed from the archived releases. SPDX has not reviewed or endorsed them.

## Upkeep

Frozen snapshot of release 3.29.0, retrieved 12 December 2026. SPDX releases new versions a few times a year; `scripts/build.mjs` rebuilds every CSV from the archived JSON, and a new release can be added by saving its two files to `archive/releases/` and running it again.
