// mystery.js - 'Mystery', the daily word game (v6.0 'Trouble at the Henhouse')
// One hidden word a day, the same for everyone, from the world of The Hip: a song title,
// an album, the band, or the lyrics. Five to eight letters, six tries. After each try a
// box is green (right letter, right spot), yellow (in the word, another spot), or grey.
// Everything runs in the browser from data/mystery-pool.json and the day's guess list,
// data/mystery-words-N.json (both from scripts/build-mystery-pool.js); there is no server
// and nothing is sent anywhere except anonymous Umami event names.
// Shares its frame and styles with bring-it-all-back.js / css; its own styles are css/mystery.css.
(async function () {
  const $ = id => document.getElementById(id);
  const track = (name, data) => { try { if (window.umami && window.umami.track) window.umami.track(name, data); } catch (e) { /* analytics optional */ } };

  // Date of puzzle one - the game opens at midnight Toronto time on this day. Before it the
  // page says when the game opens instead of showing a puzzle.
  const EPOCH = '2026-12-01';
  const TRIES = 6;
  const STORE_KEY = 'tth_mystery_v1';
  const SHARE_URL = 'thehiphandbook.tthpods.com/mystery';
  const NAME = 'Mystery';
  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  // Wordle's squares (jD, 2026-12-03): green = right spot, yellow = wrong spot, black = not in the word
  const SQ = { hit: '\u{1F7E9}', near: '\u{1F7E8}', miss: '\u{2B1B}' };
  const SAY = { hit: 'right spot', near: 'in the word, another spot', miss: 'not in the word' };
  const RANK = { miss: 1, near: 2, hit: 3 };

  // ?day=N and ?reset=1 are for testing, and only work on a local address
  const isLocal = ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);
  const params = new URLSearchParams(location.search);
  const forcedDay = isLocal && /^\d+$/.test(params.get('day') || '') ? Math.max(1, +params.get('day')) : 0;
  const songHref = s => isLocal ? '/song?s=' + s : '/song/' + s;

  // Numbers are spelled out (jD, 2026-11-03): 1 -> "One", 23 -> "Twenty-Three"
  const ONES = ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve',
    'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
  const TENS = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
  const words = n => {
    if (n < 20) return ONES[n];
    if (n < 100) return TENS[Math.floor(n / 10)] + (n % 10 ? '-' + ONES[n % 10] : '');
    if (n < 1000) return ONES[Math.floor(n / 100)] + ' Hundred' + (n % 100 ? ' ' + words(n % 100) : '');
    return n.toLocaleString('en-CA');
  };
  const small = n => words(n).toLowerCase();

  // ─── Storage (never trust it to be there) ───
  // dist[i] = wins on try i + 1
  const blank = () => ({ stats: { played: 0, won: 0, streak: 0, best: 0, dist: [0, 0, 0, 0, 0, 0], lastSolved: 0 }, today: null });
  const load = () => {
    try {
      if (isLocal && params.get('reset') === '1') localStorage.removeItem(STORE_KEY);
      const saved = JSON.parse(localStorage.getItem(STORE_KEY) || 'null');
      if (saved && saved.stats && Array.isArray(saved.stats.dist) && saved.stats.dist.length === TRIES) return saved;
    } catch (e) { /* private mode or bad data - start fresh */ }
    return blank();
  };
  const save = () => { try { localStorage.setItem(STORE_KEY, JSON.stringify(store)); } catch (e) { /* playing still works */ } };
  const store = load();

  // ─── Which day it is: Toronto's calendar date ───
  // Every fan gets the new puzzle at midnight Toronto time, wherever they are. The same code
  // is in unlocked.js and bring-it-all-back.js.
  let torontoClock = null;
  try {
    torontoClock = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Toronto', hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric' });
  } catch (e) { /* no time-zone data */ }
  const torontoWall = t => {
    const d = new Date(t);
    if (torontoClock) {
      try {
        const p = {};
        torontoClock.formatToParts(d).forEach(x => { p[x.type] = +x.value; });
        if (p.year && p.month && p.day) return Date.UTC(p.year, p.month - 1, p.day, p.hour % 24, p.minute, p.second);
      } catch (e) { /* fall back below */ }
    }
    return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate(), d.getHours(), d.getMinutes(), d.getSeconds());
  };
  const dayNumber = (t = Date.now()) => Math.floor(torontoWall(t) / 86400000);
  const msUntilDay = n => {
    const t = Date.now();
    const offset = at => torontoWall(at) - Math.floor(at / 1000) * 1000;
    let at = n * 86400000 - offset(t);
    at = n * 86400000 - offset(at);
    return at - t;
  };

  // ─── Which puzzle is today ───
  const epochParts = EPOCH.split('-');
  const epochDay = Math.floor(Date.UTC(+epochParts[0], +epochParts[1] - 1, +epochParts[2]) / 86400000);
  const naturalPuzzleNo = () => Math.max(1, dayNumber() - epochDay + 1);
  // Normally today's puzzle, but a saved game is kept when it is yesterday's and half played
  // (finish it first), or one day ahead (saved by a fan east of Toronto before midnight here)
  const natural = naturalPuzzleNo();
  const saved = store.today && Array.isArray(store.today.guesses) ? store.today : null;
  const carried = !forcedDay && !!saved && (saved.no === natural + 1 || (saved.no === natural - 1 && !saved.done && saved.guesses.length > 0));
  const puzzleNo = forcedDay || (carried ? saved.no : natural);
  const yesterdays = carried && puzzleNo < natural;

  // Not open yet: say when, and open itself when the day arrives
  if (!forcedDay && dayNumber() < epochDay) {
    const opens = new Date(Date.UTC(+epochParts[0], +epochParts[1] - 1, +epochParts[2]));
    $('myLoading').textContent = NAME + ' opens ' + DAYS[opens.getUTCDay()] + ', ' + MONTHS[+epochParts[1] - 1] + ' ' + (+epochParts[2]) + ', at midnight Toronto time (Eastern). One hidden word from the world of The Hip a day - come back then.';
    setTimeout(() => location.reload(), msUntilDay(dayNumber() + 1) + 1000);
    return;
  }

  // ─── Load the pool and the day's guess list ───
  let pool, allowed;
  try {
    pool = await fetch('/data/mystery-pool.json').then(r => { if (!r.ok) throw new Error('pool'); return r.json(); });
    if (!pool.puzzles || !pool.puzzles.length) throw new Error('empty');
  } catch (e) {
    $('myLoading').hidden = true;
    $('myError').hidden = false;
    return;
  }
  const puzzle = pool.puzzles[(puzzleNo - 1) % pool.puzzles.length];
  const ANSWER = puzzle.w;
  const LEN = ANSWER.length;
  try {
    // Written out in full so scripts/audit-site.js can check each file is there
    const WORD_FILES = { 5: '/data/mystery-words-5.json', 6: '/data/mystery-words-6.json', 7: '/data/mystery-words-7.json', 8: '/data/mystery-words-8.json' };
    const list = await fetch(WORD_FILES[LEN]).then(r => { if (!r.ok) throw new Error('words'); return r.json(); });
    allowed = new Set(String(list.words || '').split(' '));
  } catch (e) {
    allowed = null; // the list didn't load: take any guess rather than block the game
  }
  // Past the last puzzle the game starts again from the first one, and says so
  const rerunOf = puzzleNo > pool.puzzles.length ? ((puzzleNo - 1) % pool.puzzles.length) + 1 : 0;
  const puzzleName = 'Puzzle ' + words(puzzleNo) + (rerunOf ? ' (rerun)' : '');

  // ─── Today's game ───
  if (!saved || saved.no !== puzzleNo) store.today = { no: puzzleNo, guesses: [], done: false, won: false };
  const today = store.today;
  save();

  // The colours for one guess: hits first, then the letters left over, so a letter is only
  // marked as many times as it is in the word
  const mark = guess => {
    const out = Array(LEN).fill('miss');
    const left = {};
    for (let i = 0; i < LEN; i++) {
      if (guess[i] === ANSWER[i]) out[i] = 'hit';
      else left[ANSWER[i]] = (left[ANSWER[i]] || 0) + 1;
    }
    for (let i = 0; i < LEN; i++) {
      if (out[i] !== 'hit' && left[guess[i]]) { out[i] = 'near'; left[guess[i]]--; }
    }
    return out;
  };
  const marks = () => today.guesses.map(mark);
  const keyState = () => {
    const best = {};
    today.guesses.forEach((g, gi) => {
      const m = mark(g);
      for (let i = 0; i < LEN; i++) if (!best[g[i]] || RANK[m[i]] > RANK[best[g[i]]]) best[g[i]] = m[i];
    });
    return best;
  };

  const el = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  };

  let typed = '';
  let busy = false;

  // ─── The board ───
  const board = $('myBoard');
  board.style.setProperty('--len', LEN);
  board.classList.add('len-' + LEN);
  function renderBoard() {
    board.textContent = '';
    const done = marks();
    for (let r = 0; r < TRIES; r++) {
      const row = el('div', 'my-row');
      row.setAttribute('role', 'row');
      const g = r < today.guesses.length ? today.guesses[r] : r === today.guesses.length && !today.done ? typed : '';
      const m = r < today.guesses.length ? done[r] : null;
      const label = [];
      for (let i = 0; i < LEN; i++) {
        const t = el('div', 'my-tile' + (m ? ' ' + m[i] : g[i] ? ' filled' : ''), g[i] || '');
        t.setAttribute('role', 'gridcell');
        if (m) label.push(g[i] + ' ' + SAY[m[i]]);
        row.appendChild(t);
      }
      row.setAttribute('aria-label', m ? 'Try ' + small(r + 1) + ': ' + g + '. ' + label.join(', ') : g ? 'Typing: ' + g : 'Try ' + small(r + 1) + ', empty');
      if (r === today.guesses.length && !today.done) row.classList.add('current');
      board.appendChild(row);
    }
  }

  // ─── The keyboard ───
  const ROWS = ['QWERTYUIOP', 'ASDFGHJKL', '+ZXCVBNM-'];
  function renderKeys() {
    const box = $('myKeys');
    box.textContent = '';
    const state = keyState();
    ROWS.forEach(r => {
      const row = el('div', 'my-key-row');
      [...r].forEach(k => {
        const enter = k === '+', back = k === '-';
        const b = el('button', 'my-key' + (enter || back ? ' wide' : '') + (state[k] ? ' ' + state[k] : ''), enter ? 'Enter' : back ? '⌫' : k);
        b.type = 'button';
        b.dataset.key = enter ? 'Enter' : back ? 'Backspace' : k;
        if (back) b.setAttribute('aria-label', 'Delete');
        if (state[k]) b.setAttribute('aria-label', k + ', ' + SAY[state[k]]);
        b.disabled = today.done;
        row.appendChild(b);
      });
      box.appendChild(row);
    });
  }
  $('myKeys').addEventListener('click', e => {
    const b = e.target.closest('.my-key');
    if (b) press(b.dataset.key);
  });
  document.addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey || today.done) return;
    const tag = (document.activeElement && document.activeElement.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (e.key === 'Enter') {
      // Enter on a focused button presses that button, not the guess
      if (tag === 'BUTTON' && !document.activeElement.classList.contains('my-key')) return;
      e.preventDefault();
      press('Enter');
    } else if (e.key === 'Backspace') { e.preventDefault(); press('Backspace'); }
    else if (/^[a-zA-Z]$/.test(e.key)) press(e.key.toUpperCase());
  });

  const say = text => { $('myMsg').textContent = text; };
  const shake = () => {
    const row = board.querySelector('.my-row.current');
    if (!row) return;
    row.classList.remove('shake');
    void row.offsetWidth;
    row.classList.add('shake');
  };

  function press(key) {
    if (today.done || busy) return;
    if (key === 'Backspace') { typed = typed.slice(0, -1); say(''); renderBoard(); return; }
    if (key === 'Enter') { submit(); return; }
    if (/^[A-Z]$/.test(key) && typed.length < LEN) { typed += key; say(''); renderBoard(); }
  }

  function submit() {
    if (typed.length < LEN) { say('Not enough letters - today\'s word has ' + small(LEN) + '.'); shake(); return; }
    if (allowed && !allowed.has(typed)) { say(typed + ' isn\'t in the word list.'); shake(); return; }
    if (today.guesses.includes(typed)) { say('You already tried ' + typed + '.'); shake(); return; }
    if (!today.guesses.length) track('Mystery - Started', { length: LEN });
    today.guesses.push(typed);
    const won = typed === ANSWER;
    typed = '';
    if (won || today.guesses.length >= TRIES) finish(won);
    save();
    // A short flip on the row just played; the result shows once it lands
    busy = true;
    renderBoard();
    const rows = board.querySelectorAll('.my-row');
    const played = rows[today.guesses.length - 1];
    if (played) played.classList.add('flip');
    setTimeout(() => {
      busy = false;
      renderKeys();
      if (today.done) renderEnd(true);
      else say(TRIES - today.guesses.length === 1 ? 'Last try.' : '');
    }, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 450);
  }

  // ─── Finishing ───
  const continues = () => store.stats.lastSolved === puzzleNo - 1;
  const shownStreak = () => store.stats.lastSolved === puzzleNo || continues() ? store.stats.streak : 0;
  function finish(won) {
    today.done = true;
    today.won = won;
    const s = store.stats;
    s.played++;
    if (won) {
      s.won++;
      s.dist[today.guesses.length - 1]++;
      s.streak = continues() ? s.streak + 1 : 1;
      s.best = Math.max(s.best, s.streak);
      s.lastSolved = puzzleNo;
    } else {
      s.streak = 0;
    }
    track(won ? 'Mystery - Won' : 'Mystery - Missed', { tries: won ? today.guesses.length : 'X', length: LEN });
  }

  const resultLine = () => {
    const n = today.guesses.length;
    if (!today.won) return 'Not today. Six tries, no luck.';
    if (n === 1) return 'First try. Bang on.';
    return 'Got it in ' + small(n) + '.';
  };
  const scoreText = () => (today.won ? today.guesses.length : 'X') + ' of ' + TRIES;
  const shareText = () =>
    NAME + ' - ' + puzzleName + ' - ' + scoreText() + ' (' + small(LEN) + ' letters)\n' +
    marks().map(m => m.map(x => SQ[x]).join('')).join('\n') + '\nhttps://' + SHARE_URL + '\n';

  // Where the word comes from: a song title, an album, a lyric, or a note
  function sourceLine() {
    const p = el('div', 'meta my-source');
    const songs = (puzzle.songs || []).map(s => {
      const a = el(s[1] ? 'a' : 'span', '', '\'' + s[0] + '\'');
      if (s[1]) { a.href = songHref(s[1]); a.addEventListener('click', () => track('Mystery - Song page')); }
      return a;
    });
    const join = (lead, list) => {
      p.appendChild(document.createTextNode(lead));
      list.forEach((a, i) => { if (i) p.appendChild(document.createTextNode(' and ')); p.appendChild(a); });
    };
    if (puzzle.k === 't') join('From the song title ', songs);
    else if (puzzle.k === 'l') join('Sung in ', songs);
    else if (puzzle.k === 'a') p.textContent = 'From the album "' + (window.tthAlbumCase ? window.tthAlbumCase(puzzle.al) : puzzle.al) + '"';
    else p.textContent = puzzle.x || '';
    return p;
  }

  function renderStats() {
    const s = store.stats;
    const box = $('myStats');
    box.textContent = '';
    const row = el('div', 'bia-stat-row');
    [
      [s.played, 'Played'],
      [s.played ? Math.round(100 * s.won / s.played) : 0, 'Win %'],
      [shownStreak(), 'Streak'],
      [s.best, 'Best'],
    ].forEach(c => {
      const cell = el('div');
      cell.appendChild(el('b', String(c[0]).length > 4 ? 'long' : '', c[0]));
      cell.appendChild(el('span', '', c[1]));
      row.appendChild(cell);
    });
    box.appendChild(row);
    box.appendChild(el('p', 'my-dist-h', 'Tries when you got it'));
    const dist = el('div', 'bia-dist');
    const max = Math.max(1, ...s.dist);
    s.dist.forEach((n, i) => {
      const r = el('div', 'bia-dist-row');
      r.appendChild(el('span', '', i + 1));
      const bar = el('span', 'bia-dist-bar' + (today.won && today.guesses.length === i + 1 ? ' today' : ''), n);
      bar.style.width = Math.max(8, Math.round(100 * n / max)) + '%';
      r.appendChild(bar);
      dist.appendChild(r);
    });
    box.appendChild(dist);
  }

  function renderEnd(justNow) {
    $('myKeys').hidden = true;
    say('');
    $('myEnd').hidden = false;
    $('myResult').setAttribute('tabindex', '-1');
    $('myResult').textContent = resultLine();
    const reveal = $('myReveal');
    reveal.textContent = '';
    reveal.appendChild(el('div', 'when', 'Today\'s word'));
    reveal.appendChild(el('div', 'where my-word', ANSWER));
    reveal.appendChild(sourceLine());
    $('myShareText').textContent = shareText();
    renderStats();
    startCountdown();
    if (justNow) $('myResult').focus();
  }

  function renderAll() {
    $('myNo').textContent = puzzleName + (yesterdays ? ' (yesterday\'s)' : '');
    $('myLen').textContent = words(LEN) + ' letters';
    renderBoard();
    renderKeys();
    if (today.done) renderEnd(false);
  }

  // ─── Sharing ───
  async function copyText(text) {
    try { await navigator.clipboard.writeText(text); return true; } catch (e) { /* fall back below */ }
    const ta = el('textarea');
    ta.value = text;
    ta.style.cssText = 'position:fixed;opacity:0';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { /* nothing more to try */ }
    ta.remove();
    return ok;
  }
  $('myCopy').addEventListener('click', async () => {
    const btn = $('myCopy');
    const ok = await copyText(shareText());
    track('Mystery - Shared');
    btn.textContent = ok ? 'Copied!' : 'Copy failed - select the text above';
    setTimeout(() => { btn.textContent = 'Copy my score'; }, 2000);
  });
  if (navigator.share) {
    $('myShare').hidden = false;
    $('myShare').addEventListener('click', () => {
      navigator.share({ text: shareText() }).then(() => track('Mystery - Shared')).catch(() => { /* cancelled */ });
    });
  }

  // ─── Score card (image) ───
  // Same three sizes as the other games. No spoilers: the coloured boxes only, never a letter.
  const FORMATS = {
    facebook: { w: 1200, h: 630, file: 'facebook' },
    instagram: { w: 1080, h: 1350, file: 'instagram' },
    story: { w: 1080, h: 1920, file: 'instagram-story' },
  };
  const FILL = { hit: '#538d4e', near: '#b59f3b', miss: '#3a3a3c' };
  let cardFormat = 'facebook';
  let currentCard = null;
  const cardFile = () => 'mystery-' + puzzleNo + '-' + FORMATS[cardFormat].file + '.png';

  async function makeCard() {
    const fmt = FORMATS[cardFormat];
    const W = fmt.w, H = fmt.h, landscape = W > H, story = H > 1500;
    let name = '';
    try {
      const sess = window.TTHMember && window.TTHMember.getSession();
      if (sess && !sess.guest && sess.firstName) name = String(sess.firstName).trim().slice(0, 20);
    } catch (e) { /* no name then */ }
    try {
      await Promise.all(['900 300px Poppins', '700 48px Poppins', '600 40px Poppins'].map(f => document.fonts.load(f)));
    } catch (e) { /* fall back to the default sans-serif */ }

    const c = document.createElement('canvas');
    c.width = W; c.height = H;
    const x = c.getContext('2d');
    x.fillStyle = '#0e0b16';
    x.fillRect(0, 0, W, H);
    x.strokeStyle = 'rgba(204,162,60,0.45)';
    x.lineWidth = landscape ? 4 : 6;
    const inset = landscape ? 24 : 36;
    x.strokeRect(inset, inset, W - inset * 2, H - inset * 2);
    x.textBaseline = 'alphabetic';
    const put = (str, cx, y, weight, size, color, spacing, maxW, align) => {
      let px = size;
      x.textAlign = align || 'center';
      x.font = weight + ' ' + px + 'px Poppins, sans-serif';
      if ('letterSpacing' in x) x.letterSpacing = spacing || '0px';
      while (maxW && x.measureText(str).width > maxW && px > 20) { px -= 2; x.font = weight + ' ' + px + 'px Poppins, sans-serif'; }
      x.fillStyle = color;
      x.fillText(str, cx, y);
    };
    // The grid of boxes, fitted into a box of maxW by maxH
    const grid = (cx, top, maxW, maxH) => {
      const m = marks();
      const rows = Math.max(1, m.length), gapF = 0.14;
      const size = Math.min(maxW / (LEN + (LEN - 1) * gapF), maxH / (rows + (rows - 1) * gapF), 96);
      const gap = size * gapF, w = LEN * size + (LEN - 1) * gap;
      m.forEach((row, r) => row.forEach((s, i) => {
        x.beginPath();
        const tx = cx - w / 2 + i * (size + gap), ty = top + r * (size + gap);
        if (x.roundRect) x.roundRect(tx, ty, size, size, size * 0.14); else x.rect(tx, ty, size, size);
        x.fillStyle = FILL[s];
        x.fill();
      }));
    };

    const s = store.stats;
    const score = scoreText().replace(' of ', '/');
    const result = today.won
      ? (name ? name + ' got it in ' + small(today.guesses.length) : 'Got it in ' + small(today.guesses.length))
      : (name ? name + ' didn\'t find it today' : 'Not today');
    const statLine = 'Streak ' + shownStreak() + '   |   Win rate ' + (s.played ? Math.round(100 * s.won / s.played) : 0) + '%';
    const blurb = 'One hidden word from the world of The Hip, ' + small(LEN) + ' letters, six tries';

    if (landscape) {
      put(NAME.toUpperCase(), 330, 150, '700', 34, '#ffffff', '6px', 540);
      put(puzzleName.toUpperCase(), 330, 196, '700', 26, '#929292', '6px', 540);
      put(score, 330, 400, '900', 170, '#ffffff', '0px', 540);
      put(result, 330, 480, '700', 38, '#ffffff', '0px', 540);
      x.strokeStyle = 'rgba(204,162,60,0.3)';
      x.lineWidth = 2;
      x.beginPath(); x.moveTo(650, 110); x.lineTo(650, 530); x.stroke();
      grid(910, 110, 440, 330);
      put(statLine, 910, 490, '600', 26, '#d9d9d9', '0px', 460);
      put(SHARE_URL, W / 2, 585, '600', 24, '#929292', '2px', W - 120);
    } else {
      const y = story
        ? { label: 380, no: 440, score: 700, result: 790, grid: 860, gridH: 520, stats: 1470, blurb: 1530, site: 1640 }
        : { label: 150, no: 205, score: 420, result: 500, grid: 560, gridH: 470, stats: 1120, blurb: 1175, site: 1260 };
      put(NAME.toUpperCase(), W / 2, y.label, '700', 48, '#ffffff', '8px', W - 160);
      put(puzzleName.toUpperCase(), W / 2, y.no, '700', 34, '#929292', '6px', W - 160);
      put(score, W / 2, y.score, '900', story ? 230 : 200, '#ffffff', '0px', W - 160);
      put(result, W / 2, y.result, '700', story ? 56 : 50, '#ffffff', '0px', W - 160);
      grid(W / 2, y.grid, W - 240, y.gridH);
      put(statLine, W / 2, y.stats, '600', story ? 42 : 38, '#d9d9d9', '0px', W - 160);
      put(blurb, W / 2, y.blurb, '600', story ? 32 : 28, '#929292', '0px', W - 160);
      put(SHARE_URL, W / 2, y.site, '600', 32, '#929292', '2px', W - 140);
    }

    const blob = await new Promise(res => c.toBlob(res, 'image/png'));
    if (currentCard) URL.revokeObjectURL(currentCard.url);
    currentCard = { blob, url: URL.createObjectURL(blob), format: cardFormat };
    const img = $('myCardImg');
    img.src = currentCard.url;
    img.alt = 'Mystery, ' + puzzleName + ': ' + result + ', ' + scoreText() + '. ' + statLine.replace(/\s+\|\s+/, '. ') + '.';
    img.className = 'bia-card-img bia-card-' + cardFormat;
    $('myCardWrap').hidden = false;
    const file = new File([blob], cardFile(), { type: 'image/png' });
    $('myCardShare').hidden = !(navigator.canShare && navigator.canShare({ files: [file] }));
    track('Mystery - Card made - ' + cardFormat);
  }
  $('myMakeCard').addEventListener('click', () => { if (today.done) makeCard(); });
  document.querySelectorAll('.bia-fmt').forEach(btn => btn.addEventListener('click', () => {
    cardFormat = btn.dataset.format;
    document.querySelectorAll('.bia-fmt').forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
    if (today.done && currentCard) makeCard();
  }));
  $('myCardSave').addEventListener('click', () => {
    if (!currentCard) return;
    const a = el('a');
    a.href = currentCard.url;
    a.download = cardFile();
    document.body.appendChild(a); a.click(); a.remove();
    track('Mystery - Card saved');
  });
  $('myCardShare').addEventListener('click', async () => {
    if (!currentCard) return;
    const file = new File([currentCard.blob], cardFile(), { type: 'image/png' });
    try {
      await navigator.share({ files: [file], title: NAME + ' - ' + puzzleName, text: shareText() });
      track('Mystery - Card shared');
    } catch (e) { /* cancelled */ }
  });

  // ─── Countdown to the next word (midnight Toronto time) ───
  let timer = null;
  const behind = () => !forcedDay && naturalPuzzleNo() > puzzleNo;
  function startCountdown() {
    if (timer) return;
    const staleAtStart = behind();
    const box = $('myCountdown').parentNode;
    const tick = () => {
      if (behind()) {
        if (!staleAtStart) { location.reload(); return; }
        if (!box.querySelector('a')) {
          box.textContent = 'A new word is out. ';
          const a = el('a', '', 'Play it now');
          a.href = location.pathname;
          box.appendChild(a);
        }
        return;
      }
      const left = Math.max(0, Math.round(msUntilDay(epochDay + puzzleNo) / 1000));
      const p = n => String(n).padStart(2, '0');
      $('myCountdown').textContent = p(Math.floor(left / 3600)) + ':' + p(Math.floor(left / 60) % 60) + ':' + p(left % 60);
    };
    tick();
    timer = setInterval(tick, 1000);
  }

  // Phone left open overnight: new day, new word. Never in the middle of a game, though.
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && behind() && (today.done || !today.guesses.length)) location.reload();
  });

  // First game on this device: the rules sit open under the board
  if (!store.stats.played && !today.guesses.length) $('myHow').open = true;
  renderAll();
  if (yesterdays) say('Yesterday\'s word is still open - finish it, then today\'s is waiting.');
  $('myLoading').hidden = true;
  $('myGame').hidden = false;
})();
