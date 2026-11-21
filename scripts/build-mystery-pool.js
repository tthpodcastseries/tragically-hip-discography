#!/usr/bin/env node
// build-mystery-pool.js - the schedule for 'Mystery', the daily word game (v6.0 'Trouble at the Henhouse')
//
// Reads the hand-edited answer list (data/source/mystery-answers.txt) and writes:
//   data/mystery-pool.json      every scheduled answer, in order (puzzle one first), with where
//                               it comes from: a song title, an album, a lyric, or a note
//   data/mystery-words-N.json   the words a guess may be, one file for each length 5 to 8:
//                               the ENABLE list (data/source/enable-5-to-8.txt) plus every
//                               answer and every word from the song titles, albums, and lyrics
//
// Append-only, like the other games: a scheduled answer never moves. New words in the list
// go on the end, in a fixed shuffle, so every run gives the same schedule. The rules for
// where a new word may sit:
//   - a word that is also a 'Words Into Birds' answer waits until the day after that crossword opens
//   - the same song again only after 30 days
//   - never three days in a row with words of the same length
//   - never three lyric words in a row
// The words under "# Launch week" in the list go first, in order, when nothing is scheduled yet.
// A word sung in a song is refused if it is one of that song's '(Un)Locked' words (the
// "Sung in" line would give that puzzle away).
// Then it adds the new days to data/game-schedule-lock.json (check-game-schedule.js --update-lock).
//
// Usage: node scripts/build-mystery-pool.js           (build)
//        node scripts/build-mystery-pool.js --check   (report only, write nothing)

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const DATA = path.join(ROOT, 'data');
const OUT = path.join(DATA, 'mystery-pool.json');
const CHECK = process.argv.includes('--check');
const SONG_GAP = 30;
const SEED = 20261201;

const fail = msg => { console.error('build-mystery-pool: ' + msg); process.exit(1); };
const readJson = f => JSON.parse(fs.readFileSync(path.join(DATA, f), 'utf8'));
const flat = s => String(s).toLowerCase().replace(/[’']/g, '').replace(/\(live\)/g, '').replace(/[^a-z0-9]/g, '');
const wordsOf = s => String(s).toUpperCase().replace(/[’']/g, '').replace(/[^A-Z]+/g, ' ').trim().split(' ').filter(Boolean);

// ─── The start date, from the game itself ───
const epochMatch = fs.readFileSync(path.join(ROOT, 'js', 'mystery.js'), 'utf8').match(/const EPOCH = '(\d{4})-(\d{2})-(\d{2})'/);
if (!epochMatch) fail('could not find EPOCH in js/mystery.js');
const epochDay = Math.floor(Date.UTC(+epochMatch[1], +epochMatch[2] - 1, +epochMatch[3]) / 86400000);
const dateOf = no => new Date((epochDay + no - 1) * 86400000).toLocaleDateString('en-CA', { timeZone: 'UTC', weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });

// ─── The answer list ───
const listed = [];
const seen = new Set();
let section = '';
fs.readFileSync(path.join(DATA, 'source', 'mystery-answers.txt'), 'utf8').split('\n').forEach((line, i) => {
  const text = line.trim();
  if (/^# \S/.test(line)) section = text.slice(2); // a heading line starts the next group
  if (!text || text.startsWith('#')) return;
  const [w, note] = text.split('|').map(x => x.trim());
  if (!/^[A-Z]{5,8}$/.test(w)) fail(`mystery-answers.txt line ${i + 1}: "${w}" must be 5 to 8 capital letters`);
  if (seen.has(w)) fail(`mystery-answers.txt line ${i + 1}: ${w} is listed twice`);
  seen.add(w);
  listed.push({ w, note: note || '', launch: section.startsWith('Launch week') });
});

// ─── Where words come from ───
const songIndex = readJson('song-index.json').songs;
const slugOf = {};
songIndex.forEach(s => { slugOf[flat(s.t)] = s; });
const canonical = readJson('canonical-songs.json').songs;
const titleSongs = {}; // word -> [{t, s}]
canonical.forEach(c => {
  const hit = slugOf[flat(c.title)];
  const song = { t: hit ? hit.t : c.title, s: hit ? hit.s : '' };
  new Set(wordsOf(c.title)).forEach(w => { (titleSongs[w] = titleSongs[w] || []).push(song); });
});
const albumOf = {}; // word -> album title (the first album that has it)
readJson('discography.json').albums.forEach(a => {
  new Set(wordsOf(a.title)).forEach(w => { if (!albumOf[w]) albumOf[w] = a.title; });
});
const lyricSongs = {}; // word -> [{t, s}]
for (const [key, text] of Object.entries(readJson('lyrics.json').songs)) {
  const title = key.split('|||')[1] || key;
  const hit = slugOf[flat(title)];
  const song = { t: hit ? hit.t : title, s: hit ? hit.s : '' };
  new Set(wordsOf(text)).forEach(w => { (lyricSongs[w] = lyricSongs[w] || []).push(song); });
}
// '(Un)Locked' words, by song
const trunkWords = {};
readJson('trunk-pool.json').puzzles.forEach(p => p.w.forEach(x => { (trunkWords[x[0].toUpperCase()] = trunkWords[x[0].toUpperCase()] || new Set()).add(p.s); }));
// 'Words Into Birds' answers: the first day a word may be a 'Mystery' answer is the day after its crossword opens
const birdsEpoch = fs.readFileSync(path.join(ROOT, 'js', 'words-into-birds.js'), 'utf8').match(/const EPOCH = '(\d{4})-(\d{2})-(\d{2})'/);
if (!birdsEpoch) fail('could not find EPOCH in js/words-into-birds.js');
const birdsDay = Math.floor(Date.UTC(+birdsEpoch[1], +birdsEpoch[2] - 1, +birdsEpoch[3]) / 86400000);
const birdFree = {}; // word -> first 'Mystery' puzzle number it may have
readJson('bird-puzzles.json').puzzles.forEach((p, i) => p.clues.forEach(c => {
  if (c.link || c.answer in birdFree) return;
  birdFree[c.answer] = birdsDay + 7 * i + 1 - epochDay + 1;
}));

// ─── One puzzle for each word ───
const problems = [];
const describe = ({ w, note }) => {
  if (note) return { w, k: 'x', x: note };
  if (titleSongs[w]) return { w, k: 't', songs: titleSongs[w].slice(0, 2).map(s => [s.t, s.s]) };
  if (albumOf[w]) return { w, k: 'a', al: albumOf[w] };
  const sung = lyricSongs[w];
  if (sung && sung.length <= 2) {
    const clash = sung.filter(s => trunkWords[w] && trunkWords[w].has(s.s));
    if (clash.length) { problems.push(`${w} is one of the '(Un)Locked' words for '${clash[0].t}': pick another word`); return null; }
    return { w, k: 'l', songs: sung.map(s => [s.t, s.s]) };
  }
  if (sung) problems.push(`${w} is sung in ${sung.length} songs: add a note after a "|" or pick another word`);
  else problems.push(`${w} is in no song title, album, or lyric: add a note after a "|"`);
  return null;
};

const old = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, 'utf8')) : null;
const kept = old ? old.puzzles : [];
const keptWords = new Set(kept.map(p => p.w));
const launch = new Set(listed.filter(x => x.launch).map(x => x.w));
const fresh = listed.filter(x => !keptWords.has(x.w)).map(describe).filter(Boolean);
if (problems.length) fail('\n  ' + problems.join('\n  '));

// ─── A fixed shuffle for the new words ───
let seed = SEED + kept.length;
const rand = () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const firsts = kept.length ? [] : fresh.filter(p => launch.has(p.w));
firsts.forEach(p => { if ((birdFree[p.w] || 1) > firsts.indexOf(p) + 1) fail(`launch week: ${p.w} is a coming 'Words Into Birds' answer, so it can't be puzzle ${firsts.indexOf(p) + 1}`); });
for (let i = fresh.length - 1; i >= 0; i--) if (firsts.includes(fresh[i])) fresh.splice(i, 1);
for (let i = fresh.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [fresh[i], fresh[j]] = [fresh[j], fresh[i]]; }

const puzzles = kept.concat(firsts);
const songKey = p => (p.songs || []).map(s => s[1] || s[0]);
const fits = (p, no, strict) => {
  if ((birdFree[p.w] || 1) > no) return false;
  if (!strict) return true;
  const recent = puzzles.slice(-SONG_GAP).flatMap(songKey);
  if (songKey(p).some(s => recent.includes(s))) return false;
  const a = puzzles[puzzles.length - 1], b = puzzles[puzzles.length - 2];
  if (a && b && a.w.length === p.w.length && b.w.length === p.w.length) return false;
  return !(p.k === 'l' && a && b && a.k === 'l' && b.k === 'l');
};
let early = 0;
while (fresh.length) {
  const no = puzzles.length + 1;
  let i = fresh.findIndex(p => fits(p, no, true));
  if (i < 0) { i = fresh.findIndex(p => fits(p, no, false)); early++; }
  if (i < 0) fail(`no word can go on puzzle ${no}: every word left is still a coming 'Words Into Birds' answer`);
  puzzles.push(fresh.splice(i, 1)[0]);
}

// ─── The words a guess may be ───
const enable = fs.readFileSync(path.join(DATA, 'source', 'enable-5-to-8.txt'), 'utf8').split('\n')
  .filter(l => l && !l.startsWith('#')).map(l => l.trim().toUpperCase());
const allowed = new Set(enable);
puzzles.forEach(p => allowed.add(p.w));
[titleSongs, albumOf, lyricSongs].forEach(m => Object.keys(m).forEach(w => { if (w.length >= 5 && w.length <= 8) allowed.add(w); }));
const byLength = {};
[5, 6, 7, 8].forEach(n => { byLength[n] = [...allowed].filter(w => w.length === n).sort(); });

// ─── Write ───
const body = { puzzles };
const sameAsOld = old && JSON.stringify(old.puzzles) === JSON.stringify(puzzles);
const out = { built: sameAsOld ? old.built : new Date().toISOString().slice(0, 10), ...body };
if (!CHECK) {
  fs.writeFileSync(OUT, JSON.stringify(out) + '\n');
  [5, 6, 7, 8].forEach(n => fs.writeFileSync(path.join(DATA, `mystery-words-${n}.json`), JSON.stringify({ n, words: byLength[n].join(' ') }) + '\n'));
}

const lens = [5, 6, 7, 8].map(n => puzzles.filter(p => p.w.length === n).length);
const kinds = { t: 'song titles', a: 'albums', l: 'lyrics', x: 'notes' };
console.log(`${CHECK ? 'would write' : 'wrote'} data/mystery-pool.json: ${puzzles.length} puzzles (${puzzles.length - kept.length} new, ${kept.length} kept), ${Math.round(JSON.stringify(out).length / 1024)} KB`);
console.log('  from ' + Object.entries(kinds).map(([k, v]) => `${puzzles.filter(p => p.k === k).length} ${v}`).join(', '));
console.log(`  lengths 5/6/7/8: ${lens.join('/')}`);
console.log('  guess lists: ' + [5, 6, 7, 8].map(n => `${n} letters ${byLength[n].length.toLocaleString('en-CA')} words`).join(', '));
if (early) console.log(`  ${early} puzzle(s) broke the song-gap, length, or lyric rule (not enough words left to keep it)`);
console.log(`  puzzle one: ${puzzles[0] && puzzles[0].w} on ${dateOf(1)}; last new puzzle ${puzzles.length} on ${dateOf(puzzles.length)}`);

if (!CHECK) {
  const run = require('child_process').spawnSync(process.execPath, [path.join(__dirname, 'check-game-schedule.js'), '--update-lock'], { stdio: 'inherit' });
  if (run.status !== 0) process.exitCode = 1;
}
