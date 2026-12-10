#!/usr/bin/env node
// send-family-drafts.js
// Sends Claude Code's draft 'Are We Family' puzzles (data/source/family-drafts.json) to the
// setup page (/game-setup), where jD fixes the details and approves them. Checks them first
// with check-family-drafts.js and refuses if any fails.
//
// Each puzzle goes with its evidence, so jD can check every song without looking it up:
// the album and track, the Countdown place, the live count, or the lyric line with the word.
//
// It never overwrites jD's work: a puzzle already on the page is skipped unless jD marked it
// "Needs a change" (then the reworked draft replaces it), or --replace N is given for it.
//
// Needs SETUP_PASSPHRASE in the gitignored .env:
//   node --env-file=.env scripts/send-family-drafts.js            (sends)
//   node --env-file=.env scripts/send-family-drafts.js --check    (only reports)
//   node --env-file=.env scripts/send-family-drafts.js --replace 17

const fs = require('fs');
const path = require('path');
const h = require('./check-family-drafts.js');

const ROOT = path.resolve(__dirname, '..');
const CHECK = process.argv.includes('--check');
const ri = process.argv.indexOf('--replace');
const REPLACE = ri > 0 ? new Set(process.argv[ri + 1].split(',').map(Number)) : new Set();
const NUM = ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen'];

const pass = (process.env.SETUP_PASSPHRASE || '').trim();
if (!pass) { console.error('STOPPED - no SETUP_PASSPHRASE in .env. Run: node --env-file=.env scripts/send-family-drafts.js'); process.exit(1); }
const gate = fs.readFileSync(path.join(ROOT, 'js', 'tth-member-gate.js'), 'utf8');
const url = gate.match(/SUPABASE_URL = '([^']+)'/)[1], key = gate.match(/SUPABASE_ANON_KEY = '([^']+)'/)[1];
const rpc = async (name, body) => {
  const res = await fetch(url + '/rest/v1/rpc/' + name, { method: 'POST', headers: { apikey: key, Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  const out = await res.json().catch(() => null);
  if (!res.ok) throw new Error('The database said no: ' + ((out && out.message) || res.status));
  if (out === null) throw new Error('The database says SETUP_PASSPHRASE is wrong.');
  return out;
};

// One line of evidence for a song in a group
function evidence(rule, t) {
  const s = h.byTitle.get(t);
  const st = h.stat(s);
  switch (rule.type) {
    case 'album': return `on "${rule.album}"`;
    case 'title': return '';
    case 'rank': return `No. ${st.rank} on the Countdown`;
    case 'top': return { e: `${st.encores} encores`, o: `opened ${st.opened} shows`, p: `played ${st.played} times` }[rule.stat];
    case 'played': return `played ${st.played} time${st.played === 1 ? '' : 's'}`;
    case 'track': return `Track ${NUM[st.track] || st.track} on "${st.album}"`;
    case 'lyrics': {
      const lyr = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'lyrics.json'), 'utf8')).songs[s.l] || '';
      const line = lyr.split('\n').find(l => rule.words.some(w => (' ' + h.norm(l) + ' ').includes(' ' + h.norm(w) + ' ')));
      return line ? `"${line.trim()}"` : '';
    }
    default: return '';
  }
}

(async () => {
  const drafts = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'source', 'family-drafts.json'), 'utf8')).puzzles;
  const failed = drafts.map(d => h.check(d, `Draft No. ${d.no}`)).filter(r => r.problems.length);
  if (failed.length) { failed.forEach(r => r.problems.forEach(p => console.error('✗ ' + p))); console.error('STOPPED - fix the drafts first (node scripts/check-family-drafts.js).'); process.exit(1); }

  const onPage = new Map((await rpc('setup_list_picks', { p_pass: pass, p_game: 'are-we-family' })).map(p => [p.no, p]));
  for (const d of drafts) {
    const there = onPage.get(d.no);
    if (there && there.status !== 'change' && !REPLACE.has(d.no)) { console.log(`No. ${d.no}: already on the page (${there.status}) - left alone`); continue; }
    const { herrings } = h.check(d, `No. ${d.no}`);
    const data = {
      groups: d.groups.map(g => {
        const out = { label: g.label, songs: g.songs.slice() };
        if (g.note) out.note = g.note;
        if (g.hl) out.hl = g.hl;
        out.why = Object.fromEntries(g.songs.map(t => [t, evidence(g.rule, t)]).filter(([, v]) => v));
        return out;
      }),
      herrings,
      from: 'Claude Code',
    };
    if (CHECK) { console.log(`No. ${d.no}: would send${there ? ' (replacing ' + there.status + ')' : ''}`); continue; }
    await rpc('setup_save_puzzle', { p_pass: pass, p_game: 'are-we-family', p_no: d.no, p_status: 'draft', p_note: null, p_data: data });
    console.log(`No. ${d.no}: sent${there ? ' (replaced ' + there.status + ')' : ''}`);
  }
})().catch(e => { console.error(e.message); process.exit(1); });
