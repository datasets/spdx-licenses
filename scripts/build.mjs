// Builds data/*.csv from the tag-pinned SPDX JSON in archive/releases/. No dependencies.
// node scripts/build.mjs
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';

const dir = 'archive/releases';
const CURRENT = 'v3.29.0';
const load = (tag, kind) => JSON.parse(readFileSync(`${dir}/${tag}-${kind}.json`, 'utf8'));
const cell = (v) => {
  if (v === undefined || v === null) return '';
  const s = String(v);
  return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};
const write = (path, header, rows) =>
  writeFileSync(path, [header, ...rows].map((r) => r.map(cell).join(',')).join('\n') + '\n');

// Release dates as stated in each file are in several formats; normalise to ISO.
// v2.6 states "6 Jan 2016" but follows v2.5 (18 July 2016) and its tag was committed on
// 2017-01-07, so the year is a typo for 2017.
const MONTHS = { January: 1, Jan: 1, February: 2, April: 4, July: 7, December: 12 };
function isoDate(tag, stated) {
  if (tag === 'v2.6') return '2017-01-06';
  const m = stated.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (m) return `${m[1]}-${m[2]}-${m[3]}`;
  const [d, mon, y] = stated.split(' ');
  if (!MONTHS[mon]) throw new Error(`unparsed date ${stated}`);
  return `${y}-${String(MONTHS[mon]).padStart(2, '0')}-${d.padStart(2, '0')}`;
}

const tags = [...new Set(readdirSync(dir).map((f) => f.replace(/-(licenses|exceptions)\.json$/, '')))];
const releases = tags
  .map((tag) => {
    const lic = load(tag, 'licenses');
    const exc = load(tag, 'exceptions');
    return { tag, lic, exc, version: String(lic.licenseListVersion).replace(/^v/, ''), date: isoDate(tag, lic.releaseDate) };
  })
  .sort((a, b) => a.date.localeCompare(b.date));

// First release (in the files kept here, from 2.4) in which each identifier appears. SPDX
// identifiers match case-insensitively (WXwindows in 2.4 is wxWindows today), so key by lower case.
const firstSeen = new Map();
for (const r of releases) {
  for (const l of r.lic.licenses) if (!firstSeen.has(l.licenseId.toLowerCase())) firstSeen.set(l.licenseId.toLowerCase(), r);
  for (const e of r.exc.exceptions) if (!firstSeen.has(e.licenseExceptionId.toLowerCase())) firstSeen.set(e.licenseExceptionId.toLowerCase(), r);
}
const first = releases[0];
const firstListed = (id) => {
  const r = firstSeen.get(id.toLowerCase());
  return r === first ? `${first.version} or earlier` : r.version;
};

const cur = releases.find((r) => r.tag === CURRENT);
const bool = (v) => (v === true ? 'true' : v === false ? 'false' : '');
const byId = (a, b) => (a < b ? -1 : a > b ? 1 : 0);

const lic = [...cur.lic.licenses].sort((a, b) => byId(a.licenseId, b.licenseId));
write(
  'data/licenses.csv',
  ['license_id', 'name', 'is_deprecated', 'is_osi_approved', 'is_fsf_libre', 'first_listed', 'reference_url'],
  lic.map((l) => [l.licenseId, l.name, bool(l.isDeprecatedLicenseId), bool(l.isOsiApproved), bool(l.isFsfLibre), firstListed(l.licenseId), l.reference]),
);
const exc = [...cur.exc.exceptions].sort((a, b) => byId(a.licenseExceptionId, b.licenseExceptionId));
write(
  'data/exceptions.csv',
  ['exception_id', 'name', 'is_deprecated', 'first_listed', 'reference_url'],
  exc.map((e) => [e.licenseExceptionId, e.name, bool(e.isDeprecatedLicenseId), firstListed(e.licenseExceptionId), e.reference]),
);
const links = [];
for (const l of lic) (l.seeAlso || []).forEach((u, i) => links.push(['license', l.licenseId, i + 1, u]));
for (const e of exc) (e.seeAlso || []).forEach((u, i) => links.push(['exception', e.licenseExceptionId, i + 1, u]));
write('data/links.csv', ['kind', 'id', 'link_order', 'url'], links);

write(
  'data/releases.csv',
  ['version', 'release_date', 'stated_release_date', 'licenses', 'licenses_current', 'licenses_deprecated', 'osi_approved', 'exceptions'],
  releases.map((r) => {
    const L = r.lic.licenses;
    const dep = L.filter((l) => l.isDeprecatedLicenseId).length;
    return [r.version, r.date, r.lic.releaseDate, L.length, L.length - dep, dep, L.filter((l) => l.isOsiApproved).length, r.exc.exceptions.length];
  }),
);
console.log(`licenses ${lic.length}, exceptions ${exc.length}, links ${links.length}, releases ${releases.length}`);
