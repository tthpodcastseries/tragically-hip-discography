#!/usr/bin/env node
// build-show-pages.js (v6.0, 'Trouble at the Henhouse')
// The pages behind About This Map, which replaces the old tour map:
//   show/<date>-<city>.html   one for every show with a setlist, a recording, or a video
//   venue/<slug>.html         one for every venue, listing every show there (with or
//                             without a setlist)
//   city/<slug>.html          one for every city, with its venues and shows
//   data/about-this-map.json  the compact list the About This Map page draws from
//   sitemap.xml               the block between <!-- shows:start --> and <!-- shows:end -->
//                             (venues and cities only when at least one show there has a page)
//
// Reads tth-tour-data.json (shows, recordings), setlists.min.json (songs), canonical-songs.json
// (song names, matched the same way as build-song-index.js), show-videos.json (YouTube), and
// show-episodes.json (podcast episodes about a show, which jD fills by hand).
//
// Never edit the pages by hand: change this script or the data, then run it.
// Usage: node scripts/build-show-pages.js           write everything
//        node scripts/build-show-pages.js --check   only report whether anything is out of date

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const SITE = 'https://thehiphandbook.com';
const CHECK = process.argv.includes('--check');
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const readJson = f => JSON.parse(read(f));

const tour = readJson('data/tth-tour-data.json');
const setlists = new Map(readJson('data/setlists.min.json').setlists.map(s => [s.id, s]));
const canon = readJson('data/canonical-songs.json');
const videos = readJson('data/show-videos.json').byShow || {};
const episodes = readJson('data/show-episodes.json');

// ─── Text helpers ───
// setlist.fm text is written by anyone: escape it, and turn its odd dashes into " - "
// spellings the brand guide allows (no em or en dashes on a page fans read)
const clean = s => String(s == null ? '' : s).replace(/\s*[\u2013\u2014]\s*/g, ' - ').replace(/[\u2010\u2011\u2012\u2015]/g, '-').trim();
const esc = s => clean(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const slugify = s => String(s || '').toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
  .replace(/&/g, ' and ').replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'x';
const WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
const timesPhrase = n => n === 1 ? 'once' : n === 2 ? 'twice' : `${n <= 10 ? WORDS[n] : n.toLocaleString('en-US')} times`;

// Same as window.tthAlbumCase in js/tth-member-gate.js: the brand guide's album casing
const albumCase = t => t == null ? t : String(t)
  .replace(/\bUp To Here\b/g, 'Up to Here').replace(/\bDay For Night\b/g, 'Day for Night')
  .replace(/\bTrouble At The Henhouse\b/g, 'Trouble at the Henhouse').replace(/\bWe Are The Same\b/g, 'We Are the Same')
  .replace(/\bNow For Plan A\b/g, 'Now for Plan A');

// Same as window.tthSetLabel in js/shared-footer.js
const SET_WORDS = { one: 1, two: 2, three: 3, four: 4, five: 5, first: 1, second: 2, third: 3, fourth: 4, fifth: 5, i: 1, ii: 2, iii: 3, iv: 4, v: 5 };
const setNum = w => { w = String(w).toLowerCase(); if (SET_WORDS[w]) return SET_WORDS[w]; w = w.replace(/(st|nd|rd|th)$/, ''); return /^\d+$/.test(w) ? +w : undefined; };
function setLabel(name) {
  const t = String(name == null ? '' : name).replace(/\s+/g, ' ').replace(/:\s*$/, '').trim();
  let m = t.match(/^(?:main )?set #?(\w+)$/i) || t.match(/^(\w+) set$/i);
  if (m && setNum(m[1])) return 'Set ' + setNum(m[1]);
  m = t.match(/^encore #?(\w+)$/i) || t.match(/^(\w+) encore$/i);
  if (m && setNum(m[1])) return 'Encore ' + setNum(m[1]);
  return t || 'Set';
}

const fmtDate = (iso, opts) => new Date(iso + 'T12:00:00Z').toLocaleDateString('en-US', Object.assign({ timeZone: 'UTC', year: 'numeric', month: 'long', day: 'numeric' }, opts || {}));
const longDate = iso => fmtDate(iso, { weekday: 'long' });
const shortDate = iso => fmtDate(iso, { month: 'short' });

// ─── Song matching: the same keys as scripts/build-song-index.js ───
const norm = s => String(s || '').normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
  .toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]/g, '');
const NOT_SONGS = /^\s*(interview|introduction|intro|outro)\b/i;
const aliases = canon.aliases || {};
const songKey = name => { const k = norm(name); return aliases[k] || k; };
const songSlug = t => t.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
  .replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const byKey = new Map();
for (const c of canon.songs) for (const k of c.setlistKeys) byKey.set(k, { s: songSlug(c.title), t: c.title });

// ─── Places ───
// State codes mean something to fans in Canada, the US, and Australia; elsewhere setlist.fm
// uses number codes ("Amsterdam, 07"), so those show the country instead (audit FUNC-08)
const STATE_COUNTRIES = new Set(['CA', 'US', 'AU']);
const regionOf = g => (STATE_COUNTRIES.has(g.country) && g.state ? g.state : '');
const cityKey = g => [g.city, regionOf(g), g.country].join('|');
const placeLine = c => [c.name, c.region, c.countryName].filter(Boolean).join(', ');

const shows = tour.slice().sort((a, b) => a.isoDate.localeCompare(b.isoDate) || a.id.localeCompare(b.id));

const cities = new Map();
const venues = new Map();
for (const g of shows) {
  const ck = cityKey(g);
  if (!cities.has(ck)) cities.set(ck, { key: ck, name: clean(g.city), region: regionOf(g), country: g.country, countryName: g.countryName, shows: [], venues: [] });
  const city = cities.get(ck);
  const vk = norm(g.venue) + '|' + ck;
  if (!venues.has(vk)) {
    // setlist.fm has no venue for a few shows: they share one "Venue unknown" page a city
    const unknown = !clean(g.venue);
    const v = { key: vk, name: unknown ? 'Venue unknown' : clean(g.venue), unknown, city, shows: [], lat: g.lat, lng: g.lng };
    venues.set(vk, v);
    city.venues.push(v);
  }
  const v = venues.get(vk);
  v.shows.push(g);
  city.shows.push(g);
  g._venue = v;
  g._city = city;
}

// Slugs: readable and stable. A clash gets the next part added, then a number.
function claim(taken, ...candidates) {
  for (const c of candidates) if (c && !taken.has(c)) { taken.add(c); return c; }
  const base = candidates[candidates.length - 1];
  for (let n = 2; ; n++) if (!taken.has(base + '-' + n)) { taken.add(base + '-' + n); return base + '-' + n; }
}
const citySlugs = new Set();
for (const c of [...cities.values()].sort((a, b) => a.key.localeCompare(b.key))) {
  c.slug = claim(citySlugs, slugify(c.name + ' ' + (c.region || c.countryName)));
}
const venueSlugs = new Set();
for (const v of [...venues.values()].sort((a, b) => a.key.localeCompare(b.key))) {
  v.slug = claim(venueSlugs, slugify((v.unknown ? 'unknown venue' : v.name) + ' ' + v.city.name));
}

const hasPage = g => g.songCount > 0 || (g.tracks || []).length > 0 || !!g.archiveUrl || !!(videos[g.id] && videos[g.id].length);
const showSlugs = new Set();
for (const g of shows) {
  if (!hasPage(g)) continue;
  g._slug = claim(showSlugs, `${g.isoDate}-${slugify(g._city.name)}`, `${g.isoDate}-${slugify(g._city.name)}-${slugify(g._venue.name)}`);
}
const showHref = g => g._slug ? '/show/' + g._slug : `/venue/${g._venue.slug}#show-${g.id}`;
const venueHref = v => '/venue/' + v.slug;
const cityHref = c => '/city/' + c.slug;

// Tours: setlist.fm's tour names, in the brand guide's album casing. Shows with no tour
// name are counted by year instead.
const tourGroups = new Map();
const yearGroups = new Map();
for (const g of shows) {
  g._tour = g.tour ? clean(albumCase(g.tour)) : '';
  const grp = g._tour ? tourGroups : yearGroups;
  const k = g._tour || g.isoDate.slice(0, 4);
  if (!grp.has(k)) grp.set(k, []);
  grp.get(k).push(g);
}

// Podcast episodes about a show (hand-made by jD: data/show-episodes.json)
const problems = [];
const byId = new Map(shows.map(g => [g.id, g]));
const epsByShow = episodes.byShow || {};
for (const [id, list] of Object.entries(epsByShow)) {
  if (!byId.has(id)) problems.push(`data/show-episodes.json: "${id}" is not a show id (use the setlist.fm id)`);
  else if (!byId.get(id)._slug) problems.push(`data/show-episodes.json: show ${id} has no page (no setlist, recording, or video)`);
  if (!Array.isArray(list)) { problems.push(`data/show-episodes.json: "${id}" should be a list`); continue; }
  for (const e of list) {
    if (!e || !String(e.title || '').trim()) problems.push(`data/show-episodes.json: "${id}" has an episode with no title`);
    if (!e || !/^https:\/\/\S+$/.test(e.url || '')) problems.push(`data/show-episodes.json: "${id}" has an episode without an https link`);
  }
}

// ─── Page shell ───
const OG_IMAGE = SITE + '/assets-optimized/band/link-preview-1200x630.jpg';
function shell({ title, desc, pathName, noindex, header, main, css, scripts, after, ld }) {
  const url = SITE + pathName;
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(desc)}">
${noindex ? '  <meta name="robots" content="noindex, follow">\n' : ''}  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(desc)}">
  <meta property="og:image" content="${OG_IMAGE}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="The Tragically Hip - The Final Show, Kingston 2016">
  <meta property="og:type" content="website">
  <meta property="og:url" content="${url}">
  <meta property="og:site_name" content="The Hip Handbook">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="canonical" href="${url}">
  <script src="/js/clean-address.js"></script>
  <script defer src="https://cloud.umami.is/script.js" data-website-id="5a328248-7e6f-4440-aa23-1add33d46f33" data-domains="thehiphandbook.com" data-do-not-track="true" data-before-send="tthCleanAddress" data-performance="true" data-errors="true"></script>
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="manifest" href="/manifest.json">
  <link rel="apple-touch-icon" href="/icons/apple-touch-icon-180x180.png">
  <meta name="apple-mobile-web-app-capable" content="yes">
  <meta name="mobile-web-app-capable" content="yes">
  <meta name="apple-mobile-web-app-status-bar-style" content="black">
  <meta name="apple-mobile-web-app-title" content="The Handbook">
  <meta name="theme-color" content="#0e0b16">
  <link rel="preload" href="/fonts/poppins-400-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="/fonts/poppins-600-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/css/shared.css">
  <link rel="stylesheet" href="/css/live-pages.css">
${(css || []).map(c => `  <link rel="stylesheet" href="${c}">\n`).join('')}${ld ? `  <script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>\n` : ''}</head>
<body>
<script src="/js/tth-member-gate.js"></script>
<a href="#main-content" class="skip-link">Skip to content</a>

${header}

<main id="main-content" class="lp-main">
${main}
</main>
${after || ''}
<footer id="site-footer"></footer>

${(scripts || []).map(s => `<script src="${s}"></script>\n`).join('')}<script src="/js/shared-footer.js"></script>
</body>
</html>
`;
}

const headerHtml = (eyebrow, h1, descHtml) => `<header class="page-header">
  <div class="subtitle">${eyebrow}</div>
  <h1>${h1}</h1>
  <p class="header-desc">${descHtml}</p>
  <a href="/about-this-map" class="back-link">&larr; About This Map</a>
</header>`;

const PLAYER = `
<div class="audio-player" id="audioPlayer" role="region" aria-label="Audio player">
  <div class="ap-progress-wrap" id="apProgressWrap">
    <div class="ap-progress-bar" id="apProgressBar"></div>
    <input type="range" class="ap-seek" id="apSeek" min="0" max="100" step="0.1" value="0" aria-label="Seek" aria-valuetext="0:00 of 0:00">
  </div>
  <div class="ap-main">
    <div class="ap-controls">
      <button class="ap-btn" id="apPrev" title="Previous track" aria-label="Previous track">
        <svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 6h2v12H6zm3.5 6l8.5 6V6z"/></svg>
      </button>
      <button class="ap-btn ap-btn-play" id="apPlayPause" title="Play" aria-label="Play">
        <svg viewBox="0 0 24 24" fill="currentColor" id="apPlayIcon" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>
      </button>
      <button class="ap-btn" id="apNext" title="Next track" aria-label="Next track">
        <svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z"/></svg>
      </button>
    </div>
    <div class="ap-info">
      <div class="ap-show-title" id="apShowTitle">No show loaded</div>
      <div class="ap-track-title" id="apTrackTitle" role="status" aria-live="polite">-</div>
    </div>
    <div class="ap-time" id="apTime">0:00 / 0:00</div>
    <div class="ap-volume">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="#929292"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z"/></svg>
      <input type="range" id="apVolume" min="0" max="1" step="0.05" value="0.8" aria-label="Volume">
    </div>
    <button class="ap-popout" id="apPopOut" type="button">
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 19H5V5h7V3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7h-2v7zM14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3h-7z"/></svg>
      <span>Keep playing in its own window</span>
    </button>
    <button class="ap-btn" id="apListToggle" title="Show tracklist" aria-label="Show tracklist" aria-expanded="false" aria-controls="apTracklist">
      <svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 13h2v-2H3v2zm0 4h2v-2H3v2zm0-8h2V7H3v2zm4 4h14v-2H7v2zm0 4h14v-2H7v2zM7 7v2h14V7H7z"/></svg>
    </button>
    <button class="ap-close" id="apClose" title="Close player" aria-label="Close player">&times;</button>
  </div>
  <div class="ap-tracklist" id="apTracklist"></div>
</div>
`;

// ─── Show pages ───
function setlistHtml(g, sl) {
  const songs = ((sl && sl.songs) || []).filter(s => s.name && s.name.trim());
  if (!songs.length) {
    const url = /^https:\/\//.test(g.setlistUrl || '') ? g.setlistUrl : '';
    return `<p class="lp-empty">No setlist for this one yet.${url ? ` Know it? <a href="${esc(url)}" target="_blank" rel="noopener">Add it on setlist.fm</a>.` : ''}</p>`;
  }
  const sets = [];
  for (const s of songs) {
    const label = setLabel(s.set);
    if (!sets.length || sets[sets.length - 1].label !== label) sets.push({ label, songs: [] });
    sets[sets.length - 1].songs.push(s);
  }
  let n = 0;
  return sets.map(set => {
    const start = n + 1;
    const items = set.songs.map(s => {
      n++;
      const parts = clean(s.name).split(' / ');
      const name = parts.map(p => {
        const hit = !s.cover && !s.tape && !NOT_SONGS.test(p) && byKey.get(songKey(p));
        return hit ? `<a href="/song/${hit.s}">${esc(hit.t)}</a>` : esc(p);
      }).join(' / ');
      const notes = [];
      if (s.cover) notes.push(esc(s.cover) + ' cover');
      if (s.tape) notes.push('on tape');
      if (s.info) notes.push(esc(s.info));
      return `      <li${s.tape ? ' class="lp-tape"' : ''}>${name}${notes.length ? ` <span class="lp-songnote">(${notes.join('; ')})</span>` : ''}</li>`;
    }).join('\n');
    const head = sets.length > 1 ? `    <h3 class="lp-set">${esc(set.label)}</h3>\n` : '';
    return `${head}    <ol class="lp-setlist" start="${start}">\n${items}\n    </ol>`;
  }).join('\n');
}

function positionLine(g) {
  const list = g._tour ? tourGroups.get(g._tour) : yearGroups.get(g.isoDate.slice(0, 4));
  const i = list.indexOf(g) + 1;
  return g._tour
    ? { label: 'Tour', html: `${esc(g._tour)} <span class="lp-muted">(show ${i} of ${list.length})</span>` }
    : { label: 'Year', html: `${g.isoDate.slice(0, 4)} <span class="lp-muted">(show ${i} of ${list.length} that year with no tour name)</span>` };
}

function showPage(g, idx) {
  const sl = setlists.get(g.id);
  const v = g._venue, c = g._city;
  const tracks = (g.tracks || []);
  const vids = videos[g.id] || [];
  const eps = epsByShow[g.id] || [];
  const nSongs = ((sl && sl.songs) || []).filter(s => s.name && s.name.trim() && !s.tape).length;
  const at = v.unknown ? `in ${c.name}` : `at ${v.name}, ${c.name}`;
  const title = `The Tragically Hip ${at} - ${fmtDate(g.isoDate)} - The Hip Handbook`;
  const bits = [];
  if (nSongs) bits.push(`the ${nSongs}-song setlist`);
  if (tracks.length) bits.push('a live recording to play');
  if (vids.length) bits.push('video');
  const desc = `The Tragically Hip ${v.unknown ? 'in' : `at ${v.name} in`} ${placeLine(c)} on ${longDate(g.isoDate)}${bits.length ? ': ' + (bits.length > 2 ? bits.slice(0, -1).join(', ') + ', and ' + bits[bits.length - 1] : bits.join(' and ')) : ''}, plus where it sat on the tour.`;
  const pos = positionLine(g);
  const prev = shows[idx - 1], next = shows[idx + 1];
  const venueCount = v.shows.length;

  const notes = [];
  if (g.dateNote) notes.push(`Date unconfirmed: ${esc(g.dateNote)}`);
  if (tracks.length && g.recordingNote) notes.push(`About the recording: ${esc(g.recordingNote)}`);

  const actions = [];
  if (tracks.length) actions.push(`<button type="button" class="lp-btn lp-btn-main" id="lpPlay">🎧 Play this show <span class="lp-muted">(${tracks.length} track${tracks.length === 1 ? '' : 's'})</span></button>`);
  if (/^https:\/\//.test(g.archiveUrl || '')) actions.push(`<a class="lp-btn" href="${esc(g.archiveUrl)}" target="_blank" rel="noopener">Download it from The Hip Archive</a>`);
  actions.push(`<button type="button" class="lp-btn lp-iwt" id="lpIwt" aria-pressed="false" data-show="${esc(g.id)}">I Was There</button>`);

  const slUrl = /^https:\/\//.test((sl && sl.url) || g.setlistUrl || '') ? ((sl && sl.url) || g.setlistUrl) : '';
  const main = `  <dl class="lp-facts">
    <div><dt>Date</dt><dd>${longDate(g.isoDate)}</dd></div>
    <div><dt>Venue</dt><dd><a href="${venueHref(v)}">${esc(v.name)}</a>${venueCount > 1 ? ` <span class="lp-muted">(played there ${timesPhrase(venueCount)})</span>` : ''}</dd></div>
    <div><dt>City</dt><dd><a href="${cityHref(c)}">${esc(placeLine(c))}</a></dd></div>
    <div><dt>${pos.label}</dt><dd>${pos.html}</dd></div>
  </dl>
${notes.map(n => `  <p class="lp-note">${n}</p>`).join('\n')}
  <div class="lp-actions">
    ${actions.join('\n    ')}
  </div>
  <p class="lp-iwt-note" id="lpIwtNote" hidden></p>

  <section aria-labelledby="lpSetlistHead">
    <h2 class="lp-heading" id="lpSetlistHead">Setlist</h2>
${setlistHtml(g, sl)}
${slUrl && nSongs ? `    <p class="lp-credit">Setlist from <a href="${esc(slUrl)}" target="_blank" rel="noopener">setlist.fm</a>, where fans keep it up to date. Song names link to their pages here.</p>` : ''}
  </section>
${vids.length ? `
  <section aria-labelledby="lpVideoHead">
    <h2 class="lp-heading" id="lpVideoHead">Video</h2>
    <ul class="lp-videos">
${vids.map(x => `      <li><a href="${esc(x.url)}" target="_blank" rel="noopener noreferrer"><img src="${esc(x.thumbnail || `https://i.ytimg.com/vi/${x.videoId}/hqdefault.jpg`)}" alt="" width="320" height="180" loading="lazy"><span>${esc(x.title || 'Watch on YouTube')}</span></a></li>`).join('\n')}
    </ul>
  </section>` : ''}
${eps.length ? `
  <section aria-labelledby="lpPodHead">
    <h2 class="lp-heading" id="lpPodHead">On the Podcasts</h2>
    <ul class="lp-list">
${eps.map(e => `      <li><a href="${esc(e.url)}" target="_blank" rel="noopener">${esc(e.title)}</a></li>`).join('\n')}
    </ul>
  </section>` : ''}

  <nav class="lp-prevnext" aria-label="The shows before and after">
    ${prev ? `<a href="${showHref(prev)}" class="lp-prev"><span class="lp-muted">Show before</span>${shortDate(prev.isoDate)}, ${esc(prev._city.name)}</a>` : '<span></span>'}
    ${next ? `<a href="${showHref(next)}" class="lp-next"><span class="lp-muted">Show after</span>${shortDate(next.isoDate)}, ${esc(next._city.name)}</a>` : '<span></span>'}
  </nav>`;

  // What the player needs, read by js/show-page.js (a data block, never run as code)
  const data = tracks.length ? `<script type="application/json" id="lpShowData">${JSON.stringify({
    id: g.id, isoDate: g.isoDate, venue: clean(g.venue), city: clean(g.city), trackCount: tracks.length,
    recordingNote: g.recordingNote || undefined, tracks: tracks.map(t => ({ name: t.name, url: t.url, duration: t.duration || undefined })),
  }).replace(/</g, '\\u003c')}</script>\n` : '';

  const ld = {
    '@context': 'https://schema.org', '@type': 'MusicEvent',
    name: v.unknown ? `The Tragically Hip in ${c.name}` : `The Tragically Hip at ${v.name}`, startDate: g.isoDate,
    eventStatus: 'https://schema.org/EventScheduled',
    location: { '@type': 'Place', name: v.unknown ? c.name : v.name, address: { '@type': 'PostalAddress', addressLocality: c.name, addressRegion: c.region || undefined, addressCountry: g.country } },
    performer: { '@type': 'MusicGroup', name: 'The Tragically Hip' },
  };

  return shell({
    title, desc, pathName: '/show/' + g._slug, ld,
    header: headerHtml(longDate(g.isoDate), esc(v.name), `<a href="${cityHref(c)}">${esc(placeLine(c))}</a>`),
    main,
    after: tracks.length ? PLAYER + data : '',
    css: tracks.length ? ['/css/show-player.css'] : [],
    scripts: tracks.length ? ['/js/track-names.js', '/js/tour-map-player.js', '/js/show-page.js'] : ['/js/show-page.js'],
  });
}

// ─── Venue and city pages ───
function showRow(g, withVenue) {
  const flags = [];
  if (g.songCount > 0) flags.push('setlist');
  if ((g.tracks || []).length) flags.push('recording');
  if (videos[g.id] && videos[g.id].length) flags.push('video');
  const date = g._slug ? `<a href="/show/${g._slug}">${shortDate(g.isoDate)}</a>` : `<span class="lp-nolink">${shortDate(g.isoDate)}</span>`;
  const where = withVenue ? ` <span class="lp-where"><a href="${venueHref(g._venue)}">${esc(g._venue.name)}</a></span>` : '';
  return `      <li id="show-${esc(g.id)}">${date}${where}${g._tour ? ` <span class="lp-muted">${esc(g._tour)}</span>` : ''}${flags.length ? ` <span class="lp-flags">${flags.join(', ')}</span>` : ''}${g.dateNote ? ' <span class="lp-flags">date unconfirmed</span>' : ''}</li>`;
}
const years = list => { const a = list[0].isoDate.slice(0, 4), b = list[list.length - 1].isoDate.slice(0, 4); return a === b ? `in ${a}` : `from ${a} to ${b}`; };

function venuePage(v) {
  const c = v.city;
  const withPages = v.shows.filter(g => g._slug).length;
  const n = v.shows.length;
  const title = v.unknown ? `The Tragically Hip in ${c.name}, Venue Unknown - The Hip Handbook` : `The Tragically Hip at ${v.name}, ${c.name} - The Hip Handbook`;
  const desc = `Every show The Tragically Hip played ${v.unknown ? 'at a venue setlist.fm doesn\'t know' : 'at ' + v.name} in ${placeLine(c)}: ${n === 1 ? 'one show' : n + ' shows'} ${years(v.shows)}, with setlists and recordings where they exist.`;
  const others = c.venues.filter(x => x !== v).sort((a, b) => b.shows.length - a.shows.length || a.name.localeCompare(b.name));
  const main = `  <p class="lp-lede">${v.unknown ? `setlist.fm doesn't know the venue for ${n === 1 ? 'this show' : 'these shows'} in ${esc(c.name)}, ${years(v.shows)}.` : `The Hip played ${esc(v.name)} ${timesPhrase(n)}, ${years(v.shows)}.`}${withPages < n ? ` Shows with no setlist, recording, or video are listed without a page.` : ''}</p>
  <p class="lp-actions-line"><a class="lp-btn" href="/about-this-map#venue=${v.slug}">See it on the map</a></p>

  <section aria-labelledby="lpShowsHead">
    <h2 class="lp-heading" id="lpShowsHead">${n === 1 ? 'The Show' : 'Every Show Here'}</h2>
    <ul class="lp-shows">
${v.shows.map(g => showRow(g, false)).join('\n')}
    </ul>
  </section>
${others.length ? `
  <section aria-labelledby="lpOthersHead">
    <h2 class="lp-heading" id="lpOthersHead">More in ${esc(c.name)}</h2>
    <ul class="lp-list lp-cols">
${others.map(x => `      <li><a href="${venueHref(x)}">${esc(x.name)}</a> <span class="lp-muted">(${x.shows.length})</span></li>`).join('\n')}
    </ul>
  </section>` : ''}`;
  return shell({
    title, desc, pathName: '/venue/' + v.slug, noindex: !withPages,
    header: headerHtml('Venue', esc(v.name), `<a href="${cityHref(c)}">${esc(placeLine(c))}</a>`),
    main, scripts: [],
  });
}

function cityPage(c) {
  const withPages = c.shows.filter(g => g._slug).length;
  const n = c.shows.length;
  const vs = c.venues.slice().sort((a, b) => b.shows.length - a.shows.length || a.name.localeCompare(b.name));
  const title = `The Tragically Hip in ${c.name}${c.region ? ', ' + c.region : ''} - The Hip Handbook`;
  const desc = `Every show The Tragically Hip played in ${placeLine(c)}: ${n === 1 ? 'one show' : n + ' shows'} ${years(c.shows)}${vs.length > 1 ? ` at ${vs.length} venues` : ''}, with setlists and recordings where they exist.`;
  const byYear = new Map();
  for (const g of c.shows) { const y = g.isoDate.slice(0, 4); if (!byYear.has(y)) byYear.set(y, []); byYear.get(y).push(g); }
  const main = `  <p class="lp-lede">The Hip played ${esc(c.name)} ${timesPhrase(n)}, ${years(c.shows)}${vs.length > 1 ? `, at ${vs.length} venues` : ''}.</p>

  <section aria-labelledby="lpVenuesHead">
    <h2 class="lp-heading" id="lpVenuesHead">${vs.length === 1 ? 'The Venue' : 'Venues'}</h2>
    <ul class="lp-list lp-cols">
${vs.map(x => `      <li><a href="${venueHref(x)}">${esc(x.name)}</a> <span class="lp-muted">(${x.shows.length})</span></li>`).join('\n')}
    </ul>
  </section>

  <section aria-labelledby="lpShowsHead">
    <h2 class="lp-heading" id="lpShowsHead">${n === 1 ? 'The Show' : 'Every Show'}</h2>
${[...byYear].map(([y, list]) => `    <h3 class="lp-year">${y}</h3>
    <ul class="lp-shows">
${list.map(g => showRow(g, vs.length > 1)).join('\n')}
    </ul>`).join('\n')}
  </section>`;
  return shell({
    title, desc, pathName: '/city/' + c.slug, noindex: !withPages,
    header: headerHtml('City', esc(c.name), esc([c.region, c.countryName].filter(Boolean).join(', '))),
    main, scripts: [],
  });
}

// ─── The About This Map data ───
const cityList = [...cities.values()].sort((a, b) => a.countryName.localeCompare(b.countryName) || a.name.localeCompare(b.name));
cityList.forEach((c, i) => { c.i = i; });
const venueList = [...venues.values()].sort((a, b) => a.city.i - b.city.i || a.name.localeCompare(b.name));
venueList.forEach((v, i) => { v.i = i; });
const tourNames = [...tourGroups.keys()];
const mapData = {
  note: 'Built by scripts/build-show-pages.js for about-this-map.html. shows: [id, date, venue, tour (-1: none), page, flags (1 setlist, 2 recording, 4 video, 8 date unconfirmed)]. venues: [slug, name, city, lat, lng]. cities: [slug, name, region, country].',
  tours: tourNames,
  cities: cityList.map(c => [c.slug, c.name, c.region, c.countryName]),
  venues: venueList.map(v => [v.slug, v.name, v.city.i, Math.round(v.lat * 1e4) / 1e4, Math.round(v.lng * 1e4) / 1e4]),
  shows: shows.map(g => [g.id, g.isoDate, g._venue.i, g._tour ? tourNames.indexOf(g._tour) : -1, g._slug || '',
    (g.songCount > 0 ? 1 : 0) | ((g.tracks || []).length ? 2 : 0) | (videos[g.id] && videos[g.id].length ? 4 : 0) | (g.dateNote ? 8 : 0)]),
};

// ─── Write or check ───
const out = new Map();
shows.forEach((g, i) => { if (g._slug) out.set(`show/${g._slug}.html`, showPage(g, i)); });
for (const v of venueList) out.set(`venue/${v.slug}.html`, venuePage(v));
for (const c of cityList) out.set(`city/${c.slug}.html`, cityPage(c));
out.set('data/about-this-map.json', JSON.stringify(mapData) + '\n');

// Sitemap block: every show page, and venues and cities with at least one show page
const locs = [
  ...shows.filter(g => g._slug).map(g => '/show/' + g._slug),
  ...venueList.filter(v => v.shows.some(g => g._slug)).map(v => '/venue/' + v.slug),
  ...cityList.filter(c => c.shows.some(g => g._slug)).map(c => '/city/' + c.slug),
];
const smPath = 'sitemap.xml';
const sm = read(smPath);
// Dates already in the sitemap are kept; a new address is left undated for build-sitemap-dates.js
const lastmods = Object.fromEntries([...sm.matchAll(/<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)].map(m => [m[1], m[2]]));
const block = `<!-- shows:start -->\n${locs.map(l => `  <url>\n    <loc>${SITE}${l}</loc>\n${lastmods[SITE + l] ? `    <lastmod>${lastmods[SITE + l]}</lastmod>\n` : ''}    <priority>0.4</priority>\n  </url>`).join('\n')}\n  <!-- shows:end -->`;
let newSm;
if (sm.includes('<!-- shows:start -->')) newSm = sm.replace(/<!-- shows:start -->[\s\S]*?<!-- shows:end -->/, block);
else newSm = sm.replace('<!-- songs:end -->', '<!-- songs:end -->\n  ' + block);
out.set(smPath, newSm);

if (problems.length) { problems.forEach(p => console.error('  ' + p)); process.exit(1); }

const dirs = ['show', 'venue', 'city'];
const stale = [];
for (const [f, text] of out) {
  const p = path.join(ROOT, f);
  if (!fs.existsSync(p) || fs.readFileSync(p, 'utf8') !== text) stale.push(f);
}
const extra = [];
for (const d of dirs) {
  const dir = path.join(ROOT, d);
  if (!fs.existsSync(dir)) continue;
  for (const f of fs.readdirSync(dir)) if (f.endsWith('.html') && !out.has(`${d}/${f}`)) extra.push(`${d}/${f}`);
}

const summary = `${shows.filter(g => g._slug).length} show pages, ${venueList.length} venues, ${cityList.length} cities`;
if (CHECK) {
  if (stale.length || extra.length) {
    console.error(`Out of date: ${stale.length} to rewrite${extra.length ? `, ${extra.length} left over` : ''} (first: ${[...stale, ...extra][0]}). Run node scripts/build-show-pages.js`);
    process.exit(1);
  }
  console.log(`Show, venue, and city pages are up to date (${summary}).`);
} else {
  for (const d of dirs) fs.mkdirSync(path.join(ROOT, d), { recursive: true });
  for (const f of stale) fs.writeFileSync(path.join(ROOT, f), out.get(f));
  for (const f of extra) fs.unlinkSync(path.join(ROOT, f));
  console.log(`${summary}: ${stale.length} written${extra.length ? `, ${extra.length} old pages removed` : ''}. Sitemap: ${locs.length} addresses.`);
}
