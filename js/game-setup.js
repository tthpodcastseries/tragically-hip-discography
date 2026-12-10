// js/game-setup.js - jD's setup page (/game-setup, v6.0.4). Not for fans: every save
// needs jD's passphrase, which the database checks (setup_* functions, see
// docs/The Hip Handbook - Game Setup.sql). Saved picks wait in the database until
// node scripts/pull-game-setup.js copies them into data/clip-starts.json.
//
// 'Little Bones': pick where each upcoming clip starts, hear exactly what players hear on
// each try (2, 4, 8, 15 and 30 seconds), and mark a tape that plays the wrong song.
// 'Are We Family' (v6.0.8): review Claude Code's draft puzzles (scripts/send-family-drafts.js),
// fix any detail, and approve; pull-game-setup.js adds approved ones to data/family-puzzles.json.
(function () {
  'use strict';
  const $ = id => document.getElementById(id);
  // Same project and public key as js/tth-member-gate.js (change both if the project moves)
  const SUPABASE_URL = 'https://deqslacywpwnjjckdygp.supabase.co';
  const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRlcXNsYWN5d3B3bmpqY2tkeWdwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzUxNTQyNjEsImV4cCI6MjA5MDczMDI2MX0.rrawa18owCmKbmryWRi6ROJX146FTqis2OGVT68K7jM';
  const AUDIO_BASE = 'https://f006.backblazeb2.com/file/tth-audio';
  const GAME = 'little-bones';
  const DEFAULT_START = 0.3; // same as js/little-bones.js
  const LONGEST = 30;        // the longest clip in the game
  const PASS_KEY = 'tth_setup_pass';
  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  let pass = '';
  let pool = null, epochUtc = 0, todayNo = 0;
  const picks = new Map(); // puzzle key -> saved pick
  let n = 1;               // the puzzle on screen
  let dur = 0, start = 0, startSource = '';
  let stopAt = Infinity, frame = 0, stopTimer = 0;
  const audio = $('gsAudio');

  // ─── Database calls ───
  async function rpc(name, params) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 15000);
    try {
      const res = await fetch(SUPABASE_URL + '/rest/v1/rpc/' + name, {
        method: 'POST',
        headers: { apikey: SUPABASE_ANON_KEY, Authorization: 'Bearer ' + SUPABASE_ANON_KEY, 'Content-Type': 'application/json' },
        body: JSON.stringify(params),
        signal: ctrl.signal,
      });
      const body = await res.json().catch(() => null);
      if (!res.ok) {
        const m = (body && body.message) || '';
        if (/too_many_attempts|slow_down/.test(m)) throw new Error('Too many wrong passphrases from here. Try again in an hour.');
        throw new Error('The database said no (' + (m || res.status) + ').');
      }
      return body;
    } catch (e) {
      if (e.name === 'AbortError') throw new Error('No answer from the database. Check the connection and try again.');
      throw e;
    } finally { clearTimeout(timer); }
  }

  // ─── Dates ───
  const torontoToday = () => {
    try {
      const s = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Toronto', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
      const [y, m, d] = s.split('-').map(Number);
      return Date.UTC(y, m - 1, d);
    } catch (e) { const d = new Date(); return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()); }
  };
  const dayOf = no => { const d = new Date(epochUtc + (no - 1) * 86400000); return DAYS[d.getUTCDay()] + ', ' + MONTHS[d.getUTCMonth()] + ' ' + d.getUTCDate() + ', ' + d.getUTCFullYear(); };
  const showDate = s => { const [y, m, d] = s.split('-').map(Number); return MONTHS[m - 1] + ' ' + d + ', ' + y; };
  const fmt = s => (s == null || isNaN(s)) ? '-' : Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0') + '.' + Math.floor((s * 10) % 10);

  // ─── Sign in ───
  function remembered() { try { return localStorage.getItem(PASS_KEY) || ''; } catch (e) { return ''; } }
  function remember(p) { try { p ? localStorage.setItem(PASS_KEY, p) : localStorage.removeItem(PASS_KEY); } catch (e) { /* private mode */ } }

  async function signIn(p, quiet) {
    const msg = $('gsSignInMsg');
    msg.textContent = quiet ? '' : 'Checking...';
    try {
      const list = await rpc('setup_list_picks', { p_pass: p, p_game: GAME });
      if (list === null) { msg.textContent = 'That passphrase is wrong.'; remember(''); return; }
      pass = p;
      if (!quiet) remember($('gsRemember').checked ? p : '');
      picks.clear();
      list.forEach(x => picks.set(x.key, x));
      msg.textContent = '';
      $('gsSignIn').hidden = true;
      $('gsSignOut').hidden = false;
      $('gsTabs').hidden = false;
      await openTab(/^#awf/.test(location.hash) ? 'awf' : 'lb');
    } catch (e) { msg.textContent = e.message; }
  }

  $('gsSignIn').addEventListener('submit', e => { e.preventDefault(); signIn($('gsPass').value.trim(), false); });
  $('gsSignOut').addEventListener('click', () => { remember(''); location.reload(); });

  // ─── The game's puzzles ───
  async function loadGame() {
    const [p, js] = await Promise.all([
      fetch('/data/clip-pool.json', { cache: 'no-cache' }).then(r => r.json()),
      fetch('/js/little-bones.js', { cache: 'no-cache' }).then(r => r.text()),
    ]);
    pool = p;
    const m = js.match(/const EPOCH = '(\d{4})-(\d{2})-(\d{2})'/);
    epochUtc = m ? Date.UTC(+m[1], +m[2] - 1, +m[3]) : 0;
    todayNo = Math.floor((torontoToday() - epochUtc) / 86400000) + 1;
    const fromHash = +(location.hash.match(/^#no(\d+)$/) || [])[1];
    n = fromHash || firstOpen(todayNo + 1) || todayNo + 1;
    show();
  }
  const keyOf = p => p.s + '@' + p.id;
  const total = () => pool.puzzles.length;
  const isSet = no => { const k = keyOf(pool.puzzles[no - 1]); return picks.has(k) && picks.get(k).status !== 'later'; };
  function firstOpen(from) { for (let i = Math.max(1, from); i <= total(); i++) if (!isSet(i)) return i; return 0; }

  function show() {
    n = Math.max(1, Math.min(total(), n));
    stop();
    const p = pool.puzzles[n - 1];
    const pick = picks.get(keyOf(p));
    const played = n <= todayNo;
    history.replaceState(null, '', '#no' + n);
    $('gsNoInput').value = n;
    $('gsNo').textContent = 'No. ' + n;
    $('gsDay').textContent = dayOf(n) + (n === todayNo ? ' (today)' : n === todayNo + 1 ? ' (tomorrow)' : played ? ' (played)' : '');
    $('gsTitle').textContent = "'" + p.t + "'";
    $('gsShow').textContent = showDate(p.d) + ' - ' + p.pl;
    $('gsNote').value = (pick && pick.note) || '';
    ['gsSave', 'gsWrong', 'gsLater', 'gsSetHere'].forEach(id => { $(id).disabled = played; });
    document.querySelectorAll('[data-nudge]').forEach(b => { b.disabled = played; });
    $('gsMsg').textContent = played ? 'Already played: you can listen, but not change it.' : '';
    renderState(pick);
    renderProgress();
    // Load the track; the start point needs its length
    dur = 0;
    $('gsLen').textContent = 'loading...';
    start = 0;
    audio.src = AUDIO_BASE + '/' + p.u.split('/').map(encodeURIComponent).join('/');
    audio.load();
  }

  function renderState(pick) {
    const el = $('gsState');
    el.className = 'gs-state';
    if (!pick) { el.textContent = 'Not set yet'; return; }
    const when = new Date(pick.updated).toLocaleDateString('en-CA', { month: 'long', day: 'numeric' });
    if (pick.status === 'wrong') { el.textContent = 'Marked: wrong song (' + when + ')'; el.classList.add('is-wrong'); }
    else if (pick.status === 'later') el.textContent = 'Marked: come back later (' + when + ')';
    else { el.textContent = 'Saved: starts at ' + fmt(+pick.at) + ' (' + when + ')'; el.classList.add('is-done'); }
  }

  function renderProgress() {
    const ahead = pool.puzzles.slice(todayNo);
    const set = ahead.filter((_, i) => isSet(todayNo + 1 + i)).length;
    const wrong = [...picks.values()].filter(x => x.status === 'wrong' && x.no > todayNo).length;
    $('gsProgress').textContent = set + ' of ' + ahead.length + ' puzzles to come are checked' + (wrong ? ' (' + wrong + ' marked wrong song)' : '') + '.';
    const list = $('gsList');
    list.textContent = '';
    list.start = todayNo + 1;
    ahead.forEach((p, i) => {
      const no = todayNo + 1 + i;
      const pick = picks.get(keyOf(p));
      const li = document.createElement('li');
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'gs-link' + (pick ? ' is-' + pick.status : '');
      b.textContent = "'" + p.t + "'" + (pick ? (pick.status === 'wrong' ? ' - wrong song' : pick.status === 'later' ? ' - later' : ' - set') : '');
      b.addEventListener('click', () => { n = no; show(); $('gsTitle').scrollIntoView({ block: 'center' }); });
      li.appendChild(b);
      list.appendChild(li);
    });
  }

  // ─── The track ───
  const maxStart = () => Math.max(0, dur - LONGEST - 1);
  function setStart(s, source) {
    start = Math.max(0, Math.min(Math.round(s * 10) / 10, maxStart()));
    startSource = source;
    $('gsStart').textContent = fmt(start);
    $('gsStartSource').textContent = source;
    const pct = v => (dur ? 100 * v / dur : 0) + '%';
    $('gsMarker').style.left = pct(start);
    $('gsWindow').style.left = pct(start);
    $('gsWindow').style.width = pct(Math.min(LONGEST, dur - start));
  }

  audio.addEventListener('loadedmetadata', () => {
    dur = audio.duration || 0;
    $('gsLen').textContent = fmt(dur);
    $('gsSeek').max = dur.toFixed(1);
    const p = pool.puzzles[n - 1];
    const pick = picks.get(keyOf(p));
    if (pick && pick.at != null) setStart(+pick.at, '(yer saved pick)');
    else if (typeof p.at === 'number') setStart(p.at, '(set earlier)');
    else setStart(dur * DEFAULT_START, '(30% in: nobody has picked it)');
    audio.currentTime = start;
    $('gsSeek').value = start;
    $('gsNow').textContent = fmt(start);
  });
  audio.addEventListener('error', () => { if (audio.src) $('gsMsg').textContent = 'This tape would not load. If it keeps failing, mark it and tell Claude Code.'; });

  function tick() {
    $('gsSeek').value = audio.currentTime;
    $('gsNow').textContent = fmt(audio.currentTime);
    if (audio.currentTime >= stopAt || audio.ended) { stop(); return; }
    if (!audio.paused) frame = requestAnimationFrame(tick);
  }
  function stop() {
    cancelAnimationFrame(frame);
    clearTimeout(stopTimer);
    audio.pause();
    stopAt = Infinity;
    $('gsPlay').textContent = 'Play from here';
    document.querySelectorAll('[data-hear]').forEach(b => b.classList.remove('is-on'));
  }
  async function playFrom(t, len, btn) {
    stop();
    if (!dur) return;
    audio.currentTime = t;
    stopAt = len ? t + len : Infinity;
    try { await audio.play(); } catch (e) { $('gsMsg').textContent = 'The phone blocked playback. Tap again.'; return; }
    if (btn) btn.classList.add('is-on'); else $('gsPlay').textContent = 'Pause';
    // A timer as well as the frame loop: frames slow down when the screen is busy or hidden,
    // and a 2-second clip has to stop at 2 seconds
    if (len) stopTimer = setTimeout(stop, Math.max(0, (stopAt - audio.currentTime) * 1000));
    frame = requestAnimationFrame(tick);
  }

  $('gsSeek').addEventListener('input', () => {
    audio.currentTime = +$('gsSeek').value;
    $('gsNow').textContent = fmt(+$('gsSeek').value);
  });
  $('gsPlay').addEventListener('click', () => { audio.paused ? playFrom(audio.currentTime) : stop(); });
  $('gsSetHere').addEventListener('click', () => { setStart(audio.currentTime, '(not saved yet)'); });
  document.querySelectorAll('[data-nudge]').forEach(b => b.addEventListener('click', () => {
    setStart(start + +b.dataset.nudge, '(not saved yet)');
    audio.currentTime = start;
    $('gsSeek').value = start;
    $('gsNow').textContent = fmt(start);
  }));
  document.querySelectorAll('[data-hear]').forEach(b => b.addEventListener('click', () => {
    if (b.classList.contains('is-on')) { stop(); return; }
    playFrom(start, +b.dataset.hear, b);
  }));

  // ─── Saving ───
  async function save(status) {
    const p = pool.puzzles[n - 1];
    if (n <= todayNo) return;
    if (status === 'done' && !dur) { $('gsMsg').textContent = 'Wait for the tape to load first.'; return; }
    const msg = $('gsMsg');
    msg.textContent = 'Saving...';
    try {
      const r = await rpc('setup_save_pick', {
        p_pass: pass, p_game: GAME, p_key: keyOf(p), p_no: n,
        p_at: status === 'done' ? start : null, p_status: status, p_note: $('gsNote').value,
      });
      if (r === null) { msg.textContent = 'The passphrase stopped working. Sign out and in again.'; return; }
      picks.set(r.key, r);
      renderState(r);
      renderProgress();
      $('gsStartSource').textContent = status === 'done' ? '(yer saved pick)' : startSource;
      msg.textContent = status === 'done' ? 'Saved No. ' + n + '.' : status === 'wrong' ? 'Marked No. ' + n + ' as the wrong song.' : 'Marked No. ' + n + ' for later.';
    } catch (e) { msg.textContent = e.message; }
  }
  $('gsSave').addEventListener('click', () => save('done'));
  $('gsWrong').addEventListener('click', () => save('wrong'));
  $('gsLater').addEventListener('click', () => save('later'));

  // ─── Moving between puzzles ───
  $('gsPrev').addEventListener('click', () => { n--; show(); });
  $('gsNext').addEventListener('click', () => { n++; show(); });
  $('gsNextOpen').addEventListener('click', () => { const o = firstOpen(Math.max(n + 1, todayNo + 1)); if (o) { n = o; show(); } else $('gsMsg').textContent = 'Every puzzle after this one is set.'; });
  $('gsNoInput').addEventListener('change', () => { n = +$('gsNoInput').value || n; show(); });

  // ─── Tabs ───
  let lbLoaded = false, awLoaded = false;
  async function openTab(tab) {
    stop();
    document.querySelectorAll('[data-tab]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.tab === tab)));
    $('gsApp').hidden = tab !== 'lb';
    $('gsFamily').hidden = tab !== 'awf';
    try {
      if (tab === 'lb') { if (!lbLoaded) { lbLoaded = true; await loadGame(); } else history.replaceState(null, '', '#no' + n); }
      else { if (!awLoaded) { awLoaded = true; await loadFamily(); } else showFam(); }
    } catch (e) { (tab === 'lb' ? $('gsMsg') : $('awMsg')).textContent = 'Could not load the puzzles: ' + e.message; }
  }
  document.querySelectorAll('[data-tab]').forEach(b => b.addEventListener('click', () => openTab(b.dataset.tab)));

  // ─── 'Are We Family': Claude Code writes the drafts, jD fixes the details and approves ───
  const FAM = 'are-we-family';
  let fam = [], famLive = 0, famEpoch = 0, fi = 0, titles = new Set(), work = null;
  const famDay = no => { const d = new Date(famEpoch + (no - 1) * 7 * 86400000); return DAYS[d.getUTCDay()] + ', ' + MONTHS[d.getUTCMonth()] + ' ' + d.getUTCDate() + ', ' + d.getUTCFullYear(); };
  const letters = t => t.toLowerCase().replace(/[^a-z]/g, '');
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };

  async function loadFamily() {
    const [list, live, si, js] = await Promise.all([
      rpc('setup_list_picks', { p_pass: pass, p_game: FAM }),
      fetch('/data/family-puzzles.json', { cache: 'no-cache' }).then(r => r.json()),
      fetch('/data/song-index.json', { cache: 'no-cache' }).then(r => r.json()),
      fetch('/js/are-we-family.js', { cache: 'no-cache' }).then(r => r.text()),
    ]);
    fam = (list || []).filter(x => x.data && Array.isArray(x.data.groups));
    famLive = live.puzzles.length;
    const m = js.match(/const EPOCH = '(\d{4})-(\d{2})-(\d{2})'/);
    famEpoch = m ? Date.UTC(+m[1], +m[2] - 1, +m[3]) : 0;
    titles = new Set(si.songs.map(s => s.t));
    const dl = $('awTitles');
    dl.textContent = '';
    [...titles].sort((a, b) => a.localeCompare(b)).forEach(t => { const o = document.createElement('option'); o.value = t; dl.appendChild(o); });
    const want = +(location.hash.match(/^#awf(\d+)$/) || [])[1];
    fi = Math.max(0, fam.findIndex(x => x.no === want));
    if (!want) { const o = fam.findIndex(x => x.status !== 'approved' && x.no > famLive); if (o >= 0) fi = o; }
    showFam();
  }

  const famDone = x => x.no <= famLive;
  function showFam() {
    const approved = fam.filter(x => x.status === 'approved').length, change = fam.filter(x => x.status === 'change').length;
    $('awProgress').textContent = fam.length ? approved + ' of ' + fam.length + ' drafts approved' + (change ? ', ' + change + ' sent back for a change' : '') + '.' : '';
    $('awEmpty').hidden = fam.length > 0;
    $('awCard').hidden = !fam.length;
    ['awPrev', 'awNext', 'awNextOpen'].forEach(id => { $(id).disabled = !fam.length; });
    if (!fam.length) { $('awNo').textContent = ''; return; }
    fi = Math.max(0, Math.min(fam.length - 1, fi));
    const x = fam[fi];
    history.replaceState(null, '', '#awf' + x.no);
    work = JSON.parse(JSON.stringify(x.data));
    $('awNo').textContent = 'No. ' + x.no;
    $('awDay').textContent = famDay(x.no);
    $('awNote').value = x.note || '';
    $('awMsg').textContent = famDone(x) ? 'This one is in the Handbook now: it can no longer change here.' : '';
    const st = $('awState');
    st.className = 'gs-state' + (x.status === 'approved' ? ' is-done' : x.status === 'change' ? ' is-wrong' : '');
    const when = new Date(x.updated).toLocaleDateString('en-CA', { month: 'long', day: 'numeric' });
    st.textContent = (x.status === 'approved' ? 'Approved' : x.status === 'change' ? 'Sent back: needs a change' : 'Draft from ' + (work.from || 'Claude Code') + ', waiting for you') + ' (' + when + ')';
    ['awApprove', 'awChange', 'awSaveEdits', 'awNote'].forEach(id => { $(id).disabled = famDone(x); });
    renderGroups();
    const hr = $('awHerrings');
    hr.textContent = '';
    if (work.herrings && work.herrings.length) {
      hr.appendChild(el('p', 'gs-label', 'Red herrings (songs that also fit another group)'));
      const ul = el('ul');
      work.herrings.forEach(h => ul.appendChild(el('li', null, h)));
      hr.appendChild(ul);
    }
  }

  const NAMES = ['Easiest', 'Second', 'Third', 'Hardest'];
  function renderGroups() {
    const box = $('awGroups');
    box.textContent = '';
    const locked = famDone(fam[fi]);
    work.groups.forEach((g, gi) => {
      const card = el('div', 'aw-group');
      const head = el('div', 'aw-head');
      head.appendChild(el('span', 'aw-rank', NAMES[gi]));
      [['-1', '↑', 'Move this group up'], ['1', '↓', 'Move this group down']].forEach(([d, sym, lab]) => {
        const b = el('button', 'gs-btn gs-quiet', sym);
        b.type = 'button'; b.setAttribute('aria-label', lab);
        b.disabled = locked || gi + +d < 0 || gi + +d > 3;
        b.addEventListener('click', () => { const j = gi + +d; [work.groups[gi], work.groups[j]] = [work.groups[j], work.groups[gi]]; renderGroups(); });
        head.appendChild(b);
      });
      card.appendChild(head);
      const lab = el('input', 'aw-labelin');
      lab.type = 'text'; lab.value = g.label; lab.maxLength = 120; lab.disabled = locked;
      lab.setAttribute('aria-label', NAMES[gi] + ' group: label');
      lab.addEventListener('input', () => { g.label = lab.value; checkFam(); });
      card.appendChild(lab);
      g.songs.forEach((t, si) => {
        const row = el('div', 'aw-song');
        const sin = el('input');
        sin.type = 'text'; sin.value = t; sin.setAttribute('list', 'awTitles'); sin.disabled = locked;
        sin.setAttribute('aria-label', NAMES[gi] + ' group: song ' + (si + 1));
        const hin = el('input', 'aw-hl');
        hin.type = 'text'; hin.placeholder = 'hidden word'; hin.value = (g.hl && g.hl[t]) || ''; hin.disabled = locked;
        hin.setAttribute('aria-label', 'Word hidden in song ' + (si + 1) + ' (optional)');
        const why = el('p', 'aw-why', (g.why && g.why[t]) || '');
        sin.addEventListener('input', () => {
          const old = g.songs[si];
          g.songs[si] = sin.value.trim();
          if (g.hl && g.hl[old] != null) { g.hl[g.songs[si]] = g.hl[old]; delete g.hl[old]; }
          why.textContent = (g.why && g.why[g.songs[si]]) || (g.songs[si] !== t ? 'Swapped in by you: Claude Code checks it fits when pulling.' : '');
          checkFam();
        });
        hin.addEventListener('input', () => {
          g.hl = g.hl || {};
          const w = hin.value.trim();
          if (w) g.hl[g.songs[si]] = w; else delete g.hl[g.songs[si]];
          if (!Object.keys(g.hl).length) delete g.hl;
          checkFam();
        });
        row.appendChild(sin); row.appendChild(hin);
        card.appendChild(row);
        card.appendChild(why);
      });
      const note = el('input', 'aw-notein');
      note.type = 'text'; note.value = g.note || ''; note.placeholder = 'Line under the group, once solved (optional)'; note.maxLength = 200; note.disabled = locked;
      note.setAttribute('aria-label', NAMES[gi] + ' group: note');
      note.addEventListener('input', () => { const v = note.value.trim(); if (v) g.note = v; else delete g.note; });
      card.appendChild(note);
      box.appendChild(card);
    });
    checkFam();
  }

  // The checks the page can make; the full check (one way to sort) runs again when Claude Code pulls
  function famProblems() {
    const out = [], all = work.groups.flatMap(g => g.songs);
    work.groups.forEach((g, gi) => { if (!g.label.trim()) out.push('The ' + NAMES[gi].toLowerCase() + ' group needs a label.'); });
    all.filter(t => !titles.has(t)).forEach(t => out.push((t ? "'" + t + "'" : 'A blank') + ' is not on the official song list (pick from the list as you type).'));
    const seen = new Set();
    all.forEach(t => { if (t && seen.has(t)) out.push("'" + t + "' is in the puzzle twice."); seen.add(t); });
    work.groups.forEach(g => g.hl && Object.entries(g.hl).forEach(([t, w]) => { if (!/^[a-z]+$/i.test(w) || !letters(t).includes(w.toLowerCase())) out.push("The hidden word '" + w + "' isn't in '" + t + "'."); }));
    return out;
  }
  function checkFam() {
    const p = famProblems();
    $('awCheck').textContent = p.length ? p.join(' ') : '';
    if (!famDone(fam[fi])) $('awApprove').disabled = p.length > 0;
    return p;
  }

  async function saveFam(status) {
    const x = fam[fi];
    if (famDone(x)) return;
    const msg = $('awMsg');
    if (status === 'approved' && checkFam().length) { msg.textContent = 'Fix the problems above first.'; return; }
    if (status === 'change' && !$('awNote').value.trim()) { msg.textContent = 'Say what needs changing in the note first.'; $('awNote').focus(); return; }
    work.groups.forEach(g => { g.label = g.label.trim(); if (g.why) Object.keys(g.why).forEach(t => { if (!g.songs.includes(t)) delete g.why[t]; }); });
    msg.textContent = 'Saving...';
    try {
      const r = await rpc('setup_save_puzzle', { p_pass: pass, p_game: FAM, p_no: x.no, p_status: status, p_note: $('awNote').value.trim() || null, p_data: work });
      if (r === null) { msg.textContent = 'The passphrase stopped working. Sign out and in again.'; return; }
      fam[fi] = r;
      showFam();
      $('awMsg').textContent = status === 'approved' ? 'Approved No. ' + x.no + '.' : status === 'change' ? 'Sent No. ' + x.no + ' back to Claude Code.' : 'Saved yer edits to No. ' + x.no + '.';
    } catch (e) { msg.textContent = e.message; }
  }
  $('awApprove').addEventListener('click', () => saveFam('approved'));
  $('awChange').addEventListener('click', () => saveFam('change'));
  $('awSaveEdits').addEventListener('click', () => saveFam(fam[fi].status === 'approved' ? 'draft' : fam[fi].status));
  $('awPrev').addEventListener('click', () => { fi--; showFam(); });
  $('awNext').addEventListener('click', () => { fi++; showFam(); });
  $('awNextOpen').addEventListener('click', () => {
    for (let k = 1; k <= fam.length; k++) { const j = (fi + k) % fam.length; if (fam[j].status !== 'approved' && !famDone(fam[j])) { fi = j; showFam(); return; } }
    $('awMsg').textContent = 'Every draft is approved.';
  });

  // ─── Start ───
  const saved = remembered();
  if (saved) signIn(saved, true);
})();
