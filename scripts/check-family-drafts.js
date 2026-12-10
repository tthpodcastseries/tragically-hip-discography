#!/usr/bin/env node
// check-family-drafts.js
// Checks Claude Code's draft 'Are We Family' puzzles in data/source/family-drafts.json before
// they go to jD on the setup page (scripts/send-family-drafts.js sends them).
//
// Each group in a draft has a rule, so its membership comes from the Handbook's own data,
// never from memory:
//   { "type": "album", "album": "Day for Night" }        on that studio album or EP (data/discography.json)
//   { "type": "title", "words": ["red", "blue"] }        a whole word in the title (official song list spelling)
//   { "type": "lyrics", "words": ["rain"] }              a whole word in the hand-corrected lyrics (data/lyrics.json)
//   { "type": "rank", "from": 13, "to": 16 }             Top Forty Countdown places (song-index k.rank)
//   { "type": "top", "stat": "e" | "o" | "p", "n": 4 }    the n highest for encores, openers or shows played
//   { "type": "track", "n": 3 }                          that track number on its first studio album or EP
//   { "type": "played", "min": 0, "max": 0 }             shows played live, between min and max
//   { "type": "list", "songs": [...] }                   a hand-made group: no automatic check, say why in "why"
//
// For each draft it checks: 4 groups of 4 songs, 16 different songs, every title on the official
// list, every song fits its own group's rule, and there is exactly ONE way to sort the 16 songs
// into the four groups (a song that also fits another group is a red herring, and is listed).
//
// Usage: node scripts/check-family-drafts.js [--quiet]
//   Prints each draft's red herrings; fails if any draft breaks a rule.
//   Also exports the helpers, for exploring: require('./check-family-drafts.js').

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const DRAFTS = path.join(ROOT, 'data', 'source', 'family-drafts.json');
const si = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'song-index.json'), 'utf8'));
const disc = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'discography.json'), 'utf8'));
const lyr = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'lyrics.json'), 'utf8')).songs;

const norm = s => String(s).toLowerCase().replace(/[’']/g, "'").replace(/[^a-z0-9' ]+/g, ' ').replace(/\s+/g, ' ').trim();
const songs = si.songs;
const byTitle = new Map(songs.map(s => [s.t, s]));
const lyricsOf = s => (s.l && lyr[s.l]) ? norm(typeof lyr[s.l] === 'string' ? lyr[s.l] : JSON.stringify(lyr[s.l])) : '';
const studio = s => (s.a || []).filter(a => a[2] === 'studio' || a[2] === 'eps');
const firstStudio = s => studio(s).sort((a, b) => a[1] - b[1])[0] || null;
const albumTracks = new Map(disc.albums.map(a => [norm(a.title), (a.tracks || []).map(norm)]));
const hasWord = (text, w) => (' ' + text + ' ').includes(' ' + norm(w) + ' ');

function members(rule) {
  switch (rule.type) {
    case 'album': return songs.filter(s => studio(s).some(a => norm(a[0]) === norm(rule.album)) || (albumTracks.get(norm(rule.album)) || []).includes(norm(s.t)));
    case 'title': return songs.filter(s => rule.words.some(w => hasWord(norm(s.t), w)));
    case 'lyrics': return songs.filter(s => rule.words.some(w => hasWord(lyricsOf(s), w)));
    case 'rank': return songs.filter(s => s.k && s.k.rank >= rule.from && s.k.rank <= rule.to);
    case 'top': {
      // Places from..to (or 1..n) on the list for encores (e), openers (o) or shows played (p)
      const from = rule.from || 1, to = rule.to || rule.n;
      const v = s => rule.stat === 'p' ? (s.p || []).length : (s[rule.stat] || 0);
      const sorted = songs.slice().sort((a, b) => v(b) - v(a));
      if (v(sorted[to - 1]) === v(sorted[to])) throw new Error(`places ${from} to ${to} by ${rule.stat}: a tie at the bottom (${v(sorted[to])}), so the group isn't clear`);
      if (from > 1 && v(sorted[from - 2]) === v(sorted[from - 1])) throw new Error(`places ${from} to ${to} by ${rule.stat}: a tie at the top (${v(sorted[from - 1])}), so the group isn't clear`);
      return sorted.slice(from - 1, to);
    }
    case 'track': return songs.filter(s => { const f = firstStudio(s); return f && f[3] === rule.n; });
    case 'played': return songs.filter(s => (s.p || []).length >= rule.min && (s.p || []).length <= rule.max);
    case 'list': return rule.songs.map(t => byTitle.get(t)).filter(Boolean);
    default: throw new Error('unknown rule type ' + rule.type);
  }
}
const stat = s => ({ played: (s.p || []).length, encores: s.e || 0, opened: s.o || 0, rank: s.k ? s.k.rank : null, album: (firstStudio(s) || [])[0] || null, track: (firstStudio(s) || [])[3] || null });

// How many ways the 16 songs can be split into the 4 groups, each song in a group whose rule it fits
function sorts(groups, fits) {
  const all = groups.flatMap(g => g.songs);
  let count = 0;
  const left = groups.map(() => 4);
  (function place(i) {
    if (count > 1) return;
    if (i === all.length) { count++; return; }
    fits.get(all[i]).forEach(gi => { if (left[gi]) { left[gi]--; place(i + 1); left[gi]++; } });
  })(0);
  return count;
}

function check(draft, label) {
  const problems = [], herrings = [];
  const groups = draft.groups || [];
  if (groups.length !== 4 || groups.some(g => !g.label || !Array.isArray(g.songs) || g.songs.length !== 4)) return { problems: [`${label}: needs 4 groups, each with a label and 4 songs`], herrings };
  const all = groups.flatMap(g => g.songs);
  if (new Set(all).size !== 16) problems.push(`${label}: a song is used twice`);
  all.filter(t => !byTitle.has(t)).forEach(t => problems.push(`${label}: '${t}' is not on the official song list`));
  if (problems.length) return { problems, herrings };
  const sets = groups.map(g => new Set(members(g.rule).map(s => s.t)));
  const fits = new Map(all.map(t => [t, sets.map((set, i) => set.has(t) ? i : -1).filter(i => i >= 0)]));
  groups.forEach((g, gi) => g.songs.forEach(t => {
    if (!sets[gi].has(t)) problems.push(`${label}: '${t}' doesn't fit its own group "${g.label}"`);
    fits.get(t).filter(i => i !== gi).forEach(i => herrings.push(`'${t}' (in "${g.label}") also fits "${groups[i].label}"`));
  }));
  if (!problems.length) { const n = sorts(groups, fits); if (n !== 1) problems.push(`${label}: ${n > 1 ? 'more than one way' : 'no way'} to sort the 16 songs`); }
  groups.forEach((g, gi) => g.hl && Object.entries(g.hl).forEach(([t, w]) => { if (!g.songs.includes(t) || !norm(t).replace(/[^a-z]/g, '').includes(w.toLowerCase())) problems.push(`${label}: hidden word '${w}' isn't in '${t}' in "${g.label}"`); }));
  return { problems, herrings };
}

module.exports = { songs, byTitle, members, stat, lyricsOf, firstStudio, check, norm };

if (require.main === module) {
  const drafts = JSON.parse(fs.readFileSync(DRAFTS, 'utf8')).puzzles;
  const live = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'family-puzzles.json'), 'utf8')).puzzles;
  let bad = 0;
  drafts.forEach(d => {
    const label = `Draft No. ${d.no}`;
    const { problems, herrings } = check(d, label);
    if (d.no !== live.length + drafts.indexOf(d) + 1) problems.push(`${label}: numbered out of order (next on the schedule is No. ${live.length + drafts.indexOf(d) + 1})`);
    bad += problems.length;
    console.log(`\n${label}: ${problems.length ? 'PROBLEMS' : 'OK'}`);
    d.groups.forEach(g => console.log(`  ${g.label}: ${g.songs.join(', ')}`));
    problems.forEach(p => console.log('  ✗ ' + p));
    if (!process.argv.includes('--quiet')) herrings.forEach(h => console.log('  red herring: ' + h));
  });
  console.log(bad ? `\n${bad} problem(s).` : `\nAll ${drafts.length} drafts pass.`);
  process.exit(bad ? 1 : 0);
}
