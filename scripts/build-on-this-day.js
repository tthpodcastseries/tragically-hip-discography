#!/usr/bin/env node
// build-on-this-day.js - every day's Hip history for the On This Day page (/on-this-day).
//
// Writes data/on-this-day/01.json to 12.json, one small file a month, so a phone only
// fetches the month it is looking at. The same events the Mac widget shows, in jD's order
// (November 23, 2026): birthdays, anniversaries, notable factoids, shows, podcast episodes,
// with Gord Downie's passing tagged Remembering.
//
// Reads (never writes to): data/discography.json (releases, milestones), data/on-this-day.json
// (shows), data/about-this-map.json (show and venue pages), data/podcast-feed.json and
// data/podcast-shows.json with podcasts/<slug>.html (which episodes the Radio Show lists, and
// under which show), and data/on-this-day-extras.json (jD's hand-checked birthdays, awards,
// Remembering, dated launches, and album links).
//
//   node scripts/build-on-this-day.js            build
//   node scripts/build-on-this-day.js --check    report only: fails if a month file is out of date
//
// Run it after build-light-data.js, build-show-pages.js, or build-podcasts.js (CLAUDE.md, data
// pipeline step 11).

'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const CHECK = process.argv.includes('--check');
const readJSON = (p) => JSON.parse(fs.readFileSync(path.join(ROOT, p), 'utf8'));

const disco = readJSON('data/discography.json');
const otd = readJSON('data/on-this-day.json');
const atm = readJSON('data/about-this-map.json');
const pods = readJSON('data/podcast-shows.json');
const feed = readJSON('data/podcast-feed.json');
const extras = readJSON('data/on-this-day-extras.json');

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const problems = [];

// Same as window.tthAlbumCase in js/tth-member-gate.js.
function albumCase(t) {
  return t == null ? t : String(t)
    .replace(/\bUp To Here\b/g, 'Up to Here')
    .replace(/\bDay For Night\b/g, 'Day for Night')
    .replace(/\bTrouble At The Henhouse\b/g, 'Trouble at the Henhouse')
    .replace(/\bWe Are The Same\b/g, 'We Are the Same')
    .replace(/\bNow For Plan A\b/g, 'Now for Plan A');
}

// setlist.fm's en dashes become " - "; JUNO is spelled in capitals (jD, November 24, 2026).
const fix = (t) => (t == null ? t : String(t).replace(/\s*[–—]\s*/g, ' - ').replace(/\bJuno (?=Award|Humanitarian)/g, 'JUNO '));

function lint(where, s) {
  if (s == null) return;
  if (/[–—]/.test(s)) problems.push(`${where}: em or en dash in "${s}"`);
  if (/\bTragically Hip\b/.test(s) && !/\bThe Tragically Hip\b/.test(s)) problems.push(`${where}: "Tragically Hip" without "The" in "${s}"`);
  if (/\bJD\b/.test(s)) problems.push(`${where}: "JD" in "${s}"`);
  if (/\bJuno (Award|Humanitarian)/.test(s)) problems.push(`${where}: "Juno" should be "JUNO" in "${s}"`);
}

const RANK = { remembering: 0, birthday: 0, anniversary: 1, factoid: 2, show: 3, podcast: 4 };
const events = [];
function add(e) {
  for (const k of ['text', 'detail', 'place']) if (e[k] != null) e[k] = fix(e[k]);
  lint(`${e.m}/${e.d} ${e.kind}`, e.text);
  lint(`${e.m}/${e.d} ${e.kind}`, e.detail);
  events.push(e);
}

// Birthdays. Only Gord Downie carries a year: his line says how old he would have been.
for (const b of extras.birthdays) {
  add({ m: b.month, d: b.day, y: b.year || null, kind: 'birthday', text: b.text, ageFrom: b.year || null });
}

// Anniversaries: every release, with jD's date overrides. Listen opens the exact album in
// Apple Music or Spotify (the Handbook's checked links), or searches the other services.
for (const svc of ['apple', 'spotify']) for (const t of Object.keys(extras.albumLinks[svc])) {
  if (!disco.albums.some((a) => a.title === t)) problems.push(`on-this-day-extras.json albumLinks.${svc}: "${t}" is not in data/discography.json`);
}
const TYPE = { Studio: 'Studio album', Live: 'Live album', EP: 'EP', Video: 'Video', Compilation: 'Compilation', 'Box Set': 'Box set' };
for (const a of disco.albums) {
  const date = extras.releaseDateOverrides[a.title] || a.releaseDate;
  const mt = /^(\w+)\s+(\d+),\s+(\d{4})$/.exec(date || '');
  if (!mt) continue; // a year only (Heksenketel): no day to put it on
  const video = a.type === 'Video';
  add({
    m: MONTHS.indexOf(mt[1]) + 1, d: +mt[2], y: +mt[3], kind: 'anniversary',
    text: `"${albumCase(a.title)}" released.`,
    detail: TYPE[a.type] || a.type,
    url: `/discography.html#cat=${encodeURIComponent(a.category)}&album=${encodeURIComponent(a.title)}`,
    listen: video ? undefined : `The Tragically Hip ${a.title}`,
    apple: video ? undefined : extras.albumLinks.apple[a.title],
    spotify: video ? undefined : extras.albumLinks.spotify[a.title],
  });
}

// Notable factoids: the Handbook's milestones and jD's awards. Gord Downie's passing is
// tagged Remembering instead.
const remembering = new Set(extras.remembering.map((r) => `${r.year}-${r.month}-${r.day}`));
const milestoneKeys = new Set(disco.milestones.map((m) => `${m.year}-${m.month}-${m.day}`));
for (const m of disco.milestones) {
  const kind = remembering.has(`${m.year}-${m.month}-${m.day}`) ? 'remembering' : 'factoid';
  add({ m: m.month, d: m.day, y: m.year, kind, text: m.desc });
}
for (const w of extras.awards) {
  const [y, m, d] = w.date.split('-').map(Number);
  if (milestoneKeys.has(`${y}-${m}-${d}`) && /Hall of Fame/.test(w.text)) continue; // already a milestone
  add({ m, d, y, kind: 'factoid', text: w.text });
}

// Shows: venue, "City, ST" (or "City, Country"), and the tour. Each opens its show; one with a
// Hip Archive recording opens its player.
const regionName = new Intl.DisplayNames(['en'], { type: 'region' });
const albumTitles = new Set(disco.albums.map((a) => albumCase(a.title)));
const pageOf = new Set(atm.shows.map(([id]) => id));
for (const s of otd.shows) {
  const [dd, mm, yyyy] = s.date.split('-').map(Number);
  const northAmerica = s.country === 'CA' || s.country === 'US';
  const place = [s.city, northAmerica ? s.state : (s.country ? regionName.of(s.country) : null)].filter(Boolean).join(', ');
  const tour = s.tour ? albumCase(s.tour) : null;
  // Through About This Map, as the Handbook's page scripts do: it forwards #show= and #play=
  // to the show's own page, so the link holds if page addresses change (CLAUDE.md).
  const rec = !!s.rec;
  const url = pageOf.has(s.id) ? `/about-this-map#${rec ? 'play' : 'show'}=${encodeURIComponent(s.id)}` : null;
  add({
    m: mm, d: dd, y: yyyy, kind: 'show',
    text: s.venue || 'Unknown venue',
    place,
    tour: tour ? (albumTitles.has(tour) ? `"${tour}"` : tour) : undefined,
    url: url || undefined,
    rec: rec && url ? true : undefined,
    songs: s.songCount || undefined,
  });
}

// Podcast episodes: only those the Radio Show lists, under the show it files them under.
const showName = Object.fromEntries(pods.shows.map((s) => [s.slug, s.extra ? 'The Tragically Hip Podcast Series' : s.name]));
const owner = {};
for (const f of fs.readdirSync(path.join(ROOT, 'podcasts')).filter((n) => n.endsWith('.html'))) {
  const html = fs.readFileSync(path.join(ROOT, 'podcasts', f), 'utf8');
  for (const id of html.match(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/g) || []) owner[id] = owner[id] || f.slice(0, -5);
}
for (const ep of feed.episodes) {
  const slug = owner[ep.id];
  if (!slug || ep.type === 'trailer') continue;
  const [y, m, d] = ep.date.split('-').map(Number);
  const show = showName[slug] || 'The Tragically Hip Podcast Series';
  const esc = show.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  add({
    m, d, y, kind: 'podcast',
    text: ep.title.replace(new RegExp('^' + esc + '\\s*(?:-|:)\\s*'), '') || ep.title,
    detail: show,
    url: pods.episodePage + ep.id,
    ep: ep.id,
  });
}
// Launches jD has dated: they show from their own date on.
for (const l of extras.launches) {
  const [y, m, d] = l.date.split('-').map(Number);
  add({ m, d, y, kind: 'podcast', text: l.text, detail: l.detail, url: '/podcasts', launch: true });
}

// Sort: each day in jD's order, each type oldest first.
events.sort((a, b) => a.m - b.m || a.d - b.d || RANK[a.kind] - RANK[b.kind] || (a.y || 0) - (b.y || 0));

if (problems.length) {
  console.error(`build-on-this-day: ${problems.length} problem(s):\n  ` + problems.join('\n  '));
  process.exit(1);
}

const outDir = path.join(ROOT, 'data', 'on-this-day');
let stale = 0;
const sizes = [];
for (let m = 1; m <= 12; m++) {
  const days = {};
  for (const e of events.filter((x) => x.m === m)) {
    const { m: _m, d, ...rest } = e;
    (days[d] = days[d] || []).push(rest);
  }
  const body = JSON.stringify({ month: m, days }) + '\n';
  const file = path.join(outDir, String(m).padStart(2, '0') + '.json');
  sizes.push(Buffer.byteLength(body));
  const old = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : null;
  if (old === body) continue;
  stale++;
  if (!CHECK) { fs.mkdirSync(outDir, { recursive: true }); fs.writeFileSync(file, body); }
}

const covered = new Set(events.map((e) => `${e.m}-${e.d}`)).size;
const byKind = events.reduce((acc, e) => ((acc[e.kind] = (acc[e.kind] || 0) + 1), acc), {});
console.log(`On This Day: ${events.length} events ${JSON.stringify(byKind)}, ${covered} of 366 days; month files ${Math.round(Math.min(...sizes) / 1024)} to ${Math.round(Math.max(...sizes) / 1024)} KB`);
if (CHECK) {
  if (stale) { console.error(`${stale} month file(s) out of date: run node scripts/build-on-this-day.js`); process.exit(1); }
  console.log('All 12 month files are up to date.');
} else {
  console.log(stale ? `Wrote ${stale} month file(s) in data/on-this-day/.` : 'Nothing changed.');
}
