#!/usr/bin/env node
// pull-game-setup.js
// Copies jD's picks from the setup page (/game-setup) into the repo. The page saves them in
// the database (setup_picks, see docs/The Hip Handbook - Game Setup.sql); nothing reaches a
// game until this runs, the builder runs, and jD pushes.
//
// 'Little Bones':
//   Saved start points for puzzles not yet played go into data/clip-starts.json (starts).
//   Start points are details, not part of the locked schedule, so this needs no approval.
//   "Wrong song" marks are only LISTED: swapping a scheduled recording changes the locked
//   schedule, so jD approves each by puzzle number (APPROVED in check-game-schedule.js).
//   Puzzles already played are left alone and listed.
//
// Needs SETUP_PASSPHRASE in the gitignored .env (the same words as on the page):
//   node --env-file=.env scripts/pull-game-setup.js          (writes data/clip-starts.json)
//   node --env-file=.env scripts/pull-game-setup.js --check  (only reports)
// Then: node scripts/build-clip-pool.js, node scripts/check-game-schedule.js,
//       node scripts/audit-site.js --no-network

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const CHECK = process.argv.includes('--check');
const STARTS = path.join(ROOT, 'data', 'clip-starts.json');
const POOL = path.join(ROOT, 'data', 'clip-pool.json');

const pass = (process.env.SETUP_PASSPHRASE || '').trim();
if (!pass) {
  console.error('STOPPED - no SETUP_PASSPHRASE. Add a line to .env (never to a tracked file):');
  console.error('  SETUP_PASSPHRASE=yer passphrase words');
  console.error('then run: node --env-file=.env scripts/pull-game-setup.js');
  process.exit(1);
}

// The project address and public key, from the one place the site keeps them
const gate = fs.readFileSync(path.join(ROOT, 'js', 'tth-member-gate.js'), 'utf8');
const url = (gate.match(/SUPABASE_URL = '([^']+)'/) || [])[1];
const key = (gate.match(/SUPABASE_ANON_KEY = '([^']+)'/) || [])[1];
if (!url || !key) throw new Error('Could not find SUPABASE_URL and SUPABASE_ANON_KEY in js/tth-member-gate.js');

// Today's puzzle number, Toronto time, as the game counts it
const js = fs.readFileSync(path.join(ROOT, 'js', 'little-bones.js'), 'utf8');
const em = js.match(/const EPOCH = '(\d{4})-(\d{2})-(\d{2})'/);
if (!em) throw new Error('Could not find EPOCH in js/little-bones.js');
const [ty, tm, td] = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Toronto', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date()).split('-').map(Number);
const todayNo = Math.floor((Date.UTC(ty, tm - 1, td) - Date.UTC(+em[1], +em[2] - 1, +em[3])) / 86400000) + 1;

(async () => {
  const res = await fetch(url + '/rest/v1/rpc/setup_list_picks', {
    method: 'POST',
    headers: { apikey: key, Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' },
    body: JSON.stringify({ p_pass: pass, p_game: 'little-bones' }),
  });
  const list = await res.json().catch(() => null);
  if (!res.ok) { console.error('The database said no:', (list && list.message) || res.status); process.exit(1); }
  if (list === null) { console.error('STOPPED - the database says SETUP_PASSPHRASE is wrong.'); process.exit(1); }

  const pool = JSON.parse(fs.readFileSync(POOL, 'utf8'));
  const byKey = new Map(pool.puzzles.map((p, i) => [p.s + '@' + p.id, i + 1]));
  const hand = JSON.parse(fs.readFileSync(STARTS, 'utf8'));
  hand.starts = hand.starts || {};

  const changed = [], same = [], played = [], wrong = [], later = [], gone = [];
  for (const pick of list) {
    const no = byKey.get(pick.key);
    if (!no) { gone.push(pick.key); continue; }
    const title = pool.puzzles[no - 1].t;
    const label = `No. ${no} '${title}'`;
    if (pick.status === 'wrong') { wrong.push(`${label}${pick.note ? ' - ' + pick.note : ''}`); continue; }
    if (pick.status === 'later') { later.push(label); continue; }
    if (pick.at == null) continue;
    if (no <= todayNo) { played.push(label); continue; }
    const at = Math.round(+pick.at * 10) / 10;
    if (hand.starts[pick.key] === at) { same.push(label); continue; }
    changed.push(`${label}: ${hand.starts[pick.key] ?? '30% in'} -> ${at}s`);
    hand.starts[pick.key] = at;
  }

  console.log(`'Little Bones': ${list.length} pick(s) saved on the setup page; today is No. ${todayNo}.`);
  if (changed.length) console.log(`\nStart points ${CHECK ? 'to copy' : 'copied'} (${changed.length}):\n  ` + changed.join('\n  '));
  if (same.length) console.log(`\nAlready in the repo (${same.length}).`);
  if (wrong.length) console.log(`\nMarked WRONG SONG (${wrong.length}) - nothing changed. Each needs jD's say-so by puzzle number:\n  ` + wrong.join('\n  '));
  if (later.length) console.log(`\nMarked come back later (${later.length}):\n  ` + later.join('\n  '));
  if (played.length) console.log(`\nAlready played, left alone (${played.length}):\n  ` + played.join('\n  '));
  if (gone.length) console.log(`\nNot in the schedule any more (${gone.length}): ` + gone.join(', '));

  if (CHECK || !changed.length) { console.log(CHECK ? '\n--check: nothing written.' : '\nNothing new to write.'); return; }
  fs.writeFileSync(STARTS, JSON.stringify(hand, null, 2) + '\n');
  console.log('\nWrote data/clip-starts.json. Next: node scripts/build-clip-pool.js');
})().catch(e => { console.error(e.message); process.exit(1); });
