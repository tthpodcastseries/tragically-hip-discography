// js/game-setup.js - jD's setup page (/game-setup, v6.0.4). Not for fans: every save
// needs jD's passphrase, which the database checks (setup_* functions, see
// docs/The Hip Handbook - Game Setup.sql). Saved picks wait in the database until
// node scripts/pull-game-setup.js copies them into data/clip-starts.json.
//
// 'Little Bones' for now: pick where each upcoming clip starts, hear exactly what players
// hear on each try (2, 4, 8, 15 and 30 seconds), and mark a tape that plays the wrong song.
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
      $('gsApp').hidden = false;
      await loadGame();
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

  // ─── Start ───
  const saved = remembered();
  if (saved) signIn(saved, true);
})();
