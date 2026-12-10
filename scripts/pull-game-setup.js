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
// 'Are We Family' (v6.0.8):
//   Puzzles jD approved on the page go on the END of data/family-puzzles.json, in number
//   order, only if they are the next numbers (an unapproved No. 17 holds back No. 18).
//   Each is checked again first: 4 groups of 4, 16 different songs on the official list,
//   hidden words in their titles, and, against the rules
//   in data/source/family-drafts.json, that every song fits its group and there is only one
//   way to sort them. A group jD changed so a song no longer fits its rule is listed and the
//   puzzle held back: Claude Code looks, then --accept N writes it anyway (jD's call).
//   The page's evidence ("why") and red herrings stay out of the game file.
//
// Needs SETUP_PASSPHRASE in the gitignored .env (the same words as on the page):
//   node --env-file=.env scripts/pull-game-setup.js          (writes data/clip-starts.json)
//   node --env-file=.env scripts/pull-game-setup.js --check  (only reports)
//   node --env-file=.env scripts/pull-game-setup.js --accept 18   (writes No. 18 despite a flag)
// Then: node scripts/build-clip-pool.js (start points) or
//       node scripts/check-game-schedule.js --update-lock ('Are We Family'), then
//       node scripts/check-game-schedule.js and node scripts/audit-site.js --no-network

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

async function listPicks(game) {
  const res = await fetch(url + '/rest/v1/rpc/setup_list_picks', {
    method: 'POST',
    headers: { apikey: key, Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' },
    body: JSON.stringify({ p_pass: pass, p_game: game }),
  });
  const list = await res.json().catch(() => null);
  if (!res.ok) { console.error('The database said no:', (list && list.message) || res.status); process.exit(1); }
  if (list === null) { console.error('STOPPED - the database says SETUP_PASSPHRASE is wrong.'); process.exit(1); }
  return list;
}

(async () => {
  await pullLittleBones(await listPicks('little-bones'));
  await pullFamily(await listPicks('are-we-family'));
})().catch(e => { console.error(e.message); process.exit(1); });

async function pullLittleBones(list) {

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
}

// ─── 'Are We Family' ───
async function pullFamily(list) {
  const h = require('./check-family-drafts.js');
  const FAMILY = path.join(ROOT, 'data', 'family-puzzles.json');
  const raw = fs.readFileSync(FAMILY, 'utf8');
  const live = JSON.parse(raw).puzzles;
  const draftsFile = path.join(ROOT, 'data', 'source', 'family-drafts.json');
  const drafts = fs.existsSync(draftsFile) ? JSON.parse(fs.readFileSync(draftsFile, 'utf8')).puzzles : [];
  const ai = process.argv.indexOf('--accept');
  const accept = new Set(ai > 0 ? String(process.argv[ai + 1]).split(',').map(Number) : []);

  console.log(`\n'Are We Family': ${list.length} puzzle(s) on the setup page; ${live.length} in the Handbook.`);
  const byNo = new Map(list.map(x => [x.no, x]));
  const waiting = list.filter(x => x.no > live.length && x.status !== 'approved').map(x => `No. ${x.no} (${x.status === 'change' ? 'sent back: ' + (x.note || 'no note') : 'waiting for jD'})`);
  const add = [], held = [];
  for (let no = live.length + 1; byNo.has(no) && byNo.get(no).status === 'approved'; no++) {
    const groups = byNo.get(no).data.groups.map(g => {
      const out = { label: String(g.label).trim(), songs: g.songs.slice() };
      if (g.note) out.note = g.note;
      if (g.hl && Object.keys(g.hl).length) out.hl = g.hl;
      return out;
    });
    const problems = [];
    // Basic checks (the same as the page makes, done again here)
    const all = groups.flatMap(g => g.songs);
    if (groups.length !== 4 || groups.some(g => g.songs.length !== 4 || !g.label)) problems.push('needs 4 labelled groups of 4');
    if (new Set(all).size !== all.length) problems.push('a song is in it twice');
    all.filter(t => !h.byTitle.has(t)).forEach(t => problems.push(`'${t}' is not on the official song list`));
    groups.forEach(g => g.hl && Object.entries(g.hl).forEach(([t, w]) => { if (!g.songs.includes(t) || !/^[a-z]+$/i.test(w) || !t.toLowerCase().replace(/[^a-z]/g, '').includes(w.toLowerCase())) problems.push(`hidden word '${w}' isn't in '${t}'`); }));
    // Repeats are allowed (the live puzzles repeat songs a week apart), only noted
    const prev = [...live, ...add].slice(-1)[0];
    const again = all.filter(t => prev.groups.some(g => g.songs.includes(t)));
    if (again.length) console.log(`  No. ${no}: also in the week before - ${again.map(t => "'" + t + "'").join(', ')} (allowed, just so you know)`);
    // The rules: match each group to the draft group it shares most songs with
    const draft = drafts.find(d => d.no === no);
    const flags = [];
    if (!problems.length && draft) {
      const used = new Set();
      const withRules = groups.map(g => {
        let best = -1, bestN = -1;
        draft.groups.forEach((dg, i) => { const n = dg.songs.filter(t => g.songs.includes(t)).length + (dg.label === g.label ? 1 : 0); if (!used.has(i) && n > bestN) { best = i; bestN = n; } });
        used.add(best);
        return { ...g, rule: draft.groups[best].rule };
      });
      const r = h.check({ groups: withRules }, `No. ${no}`);
      flags.push(...r.problems.map(p => p.replace(`No. ${no}: `, '')));
    } else if (!problems.length) flags.push('no draft with rules to check it against (only the basic checks ran)');
    if (problems.length) held.push(`No. ${no}: ` + problems.join('; '));
    else if (flags.length && !accept.has(no)) held.push(`No. ${no} (needs a look, then --accept ${no}): ` + flags.join('; '));
    else { add.push({ no, groups }); if (flags.length) console.log(`  No. ${no}: written with --accept despite: ${flags.join('; ')}`); }
    if (problems.length || (flags.length && !accept.has(no))) break; // the next ones wait for this one
  }

  if (add.length) console.log(`\nApproved, ${CHECK ? 'to add' : 'added'} to the end of the schedule (${add.length}): ` + add.map(a => 'No. ' + a.no).join(', '));
  if (held.length) console.log('\nHeld back:\n  ' + held.join('\n  '));
  if (waiting.length) console.log(`\nStill on the setup page (${waiting.length}):\n  ` + waiting.join('\n  '));
  const after = list.filter(x => x.no > live.length && x.status === 'approved' && !add.some(a => a.no === x.no) && !held.some(t => t.startsWith(`No. ${x.no}`)));
  if (after.length) console.log('\nApproved but waiting for an earlier number: ' + after.map(x => 'No. ' + x.no).join(', '));
  if (CHECK || !add.length) { console.log(CHECK ? '\n--check: nothing written.' : '\nNothing new to write.'); return; }

  // Keep the file's hand-edited look: one line per group
  const q = JSON.stringify;
  const block = add.map(a => '    {\n      "groups": [\n' + a.groups.map(g => '        { "label": ' + q(g.label) + ', "songs": [' + g.songs.map(q).join(', ') + ']' + (g.note ? ', "note": ' + q(g.note) : '') + (g.hl ? ', "hl": { ' + Object.entries(g.hl).map(([t, w]) => q(t) + ': ' + q(w)).join(', ') + ' }' : '') + ' }').join(',\n') + '\n      ]\n    }').join(',\n');
  const end = raw.lastIndexOf('    }\n  ]\n}');
  if (end < 0) throw new Error('data/family-puzzles.json does not end the way this script expects; add the puzzles by hand.');
  const out = raw.slice(0, end) + '    },\n' + block + '\n  ]\n}' + raw.slice(end + '    }\n  ]\n}'.length);
  const check = JSON.parse(out).puzzles;
  if (check.length !== live.length + add.length || JSON.stringify(check.slice(0, live.length)) !== JSON.stringify(live)) throw new Error('Writing would have changed a scheduled puzzle; stopped.');
  fs.writeFileSync(FAMILY, out);
  console.log('\nWrote data/family-puzzles.json. Next: node scripts/check-game-schedule.js --update-lock');
}
