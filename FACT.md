# Fact check: spdx-licenses

Claims: the description, README lede and "What stands out", the caveat counts and the chart (title, description, labels).

Recompute from the CSVs:

```sh
python3 - <<'PY'
import csv
L=list(csv.DictReader(open('data/licenses.csv'))); E=list(csv.DictReader(open('data/exceptions.csv'))); R=list(csv.DictReader(open('data/releases.csv')))
cur=[l for l in L if l['is_deprecated']=='false']
print(len(L), len(E), len(cur), sum(l['is_osi_approved']=='true' for l in cur), sum(l['is_fsf_libre']=='true' for l in cur))
print([ (r['version'],r['release_date'],r['licenses'],r['exceptions']) for r in R if r['version'] in ('2.4','3.19','3.29.0')])
PY
```

Rebuild: `node scripts/build.mjs` must leave `data/` unchanged. Cross-check against source: the live tag file https://raw.githubusercontent.com/spdx/license-list-data/v3.29.0/json/licenses.json (740 entries) and https://raw.githubusercontent.com/spdx/license-list-data/v2.4/json/licenses.json (334 entries).
