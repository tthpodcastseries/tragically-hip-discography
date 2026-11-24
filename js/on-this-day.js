// on-this-day.js - On This Day (/on-this-day): a day of Hip history, like the Mac widget.
//
// Reads data/on-this-day/MM.json (scripts/build-on-this-day.js), one month at a time, and
// data/on-this-day-schedule.json for tonight's live stream. A day is #MM-DD in the address
// (#02-19), so a day can be shared; no address means today on the visitor's own calendar.
// Order (jD, November 23, 2026): a show live tonight first, then anything from this very year,
// then birthdays and Remembering, anniversaries, notable factoids, podcast episodes, and the
// shows, oldest first. Anything dated after today stays hidden until its day comes.
// The music app a visitor picks for Listen stays in their browser (localStorage).
(function () {
  'use strict';

  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const DAYS_IN = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  const LABEL = { birthday: 'Birthday', remembering: 'Remembering', anniversary: 'Anniversary', factoid: 'Notable Factoid', podcast: 'Podcast Episode', show: 'Show' };
  const RANK = { remembering: 0, birthday: 0, anniversary: 1, factoid: 2, podcast: 4 };
  const LIVE_MINUTES = 75; // "live now" lasts this long after the start (jD, November 24, 2026)
  const STREAM = 'https://www.youtube.com/@tthpods/live';
  const SERVICES = [
    { id: 'apple', name: 'Apple Music', search: 'https://music.apple.com/search?term={q}' },
    { id: 'spotify', name: 'Spotify', search: 'https://open.spotify.com/search/{q}' },
    { id: 'youtube', name: 'YouTube Music', search: 'https://music.youtube.com/search?q={q}' },
    { id: 'tidal', name: 'Tidal', search: 'https://tidal.com/search?q={q}' },
    { id: 'deezer', name: 'Deezer', search: 'https://www.deezer.com/search/{q}' }
  ];
  const LISTEN_KEY = 'otdListen';

  const $ = (id) => document.getElementById(id);
  const statusEl = $('otdpStatus');
  const dayEl = $('otdpDay');
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };

  const monthCache = {};
  const loadMonth = (m) => monthCache[m] || (monthCache[m] = fetch('/data/on-this-day/' + String(m).padStart(2, '0') + '.json')
    .then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .catch((e) => { delete monthCache[m]; throw e; }));
  const schedulePromise = fetch('/data/on-this-day-schedule.json').then((r) => (r.ok ? r.json() : null)).catch(() => null);

  let picked = null;
  try { picked = localStorage.getItem(LISTEN_KEY); } catch (_) { /* private mode: no pick kept */ }

  // ─── Which day ───
  function today() { const t = new Date(); return { m: t.getMonth() + 1, d: t.getDate() }; }
  function fromHash() {
    const h = /^#(\d{2})-(\d{2})$/.exec(location.hash || '');
    if (!h) return null;
    const m = +h[1], d = +h[2];
    return m >= 1 && m <= 12 && d >= 1 && d <= DAYS_IN[m - 1] ? { m, d } : null;
  }
  const isToday = (day) => { const t = today(); return t.m === day.m && t.d === day.d; };
  function step(day, by) {
    let { m, d } = day;
    d += by;
    if (d < 1) { m = m === 1 ? 12 : m - 1; d = DAYS_IN[m - 1]; }
    if (d > DAYS_IN[m - 1]) { m = m === 12 ? 1 : m + 1; d = 1; }
    return { m, d };
  }
  const hashOf = (day) => '#' + String(day.m).padStart(2, '0') + '-' + String(day.d).padStart(2, '0');

  // ─── Tonight's live stream (Eastern time, daylight saving included) ───
  function easternOffsetMinutes(utcMs) {
    const part = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Toronto', timeZoneName: 'shortOffset' })
      .formatToParts(new Date(utcMs)).find((p) => p.type === 'timeZoneName');
    const m = /GMT([+-]\d+)(?::(\d+))?/.exec(part ? part.value : '');
    return m ? (+m[1]) * 60 + Math.sign(+m[1]) * (+(m[2] || 0)) : -300;
  }
  function startOf(time, y, m, d) {
    const t = /^\s*(\d{1,2})(?::(\d{2}))?\s*([ap]m)\s+ET\s*$/i.exec(time || '');
    if (!t) return null;
    const hour = (+t[1] % 12) + (t[3].toLowerCase() === 'pm' ? 12 : 0);
    const wall = Date.UTC(y, m - 1, d, hour, +(t[2] || 0));
    return new Date(wall - easternOffsetMinutes(wall) * 60000);
  }
  function nightsTonight(schedule, now) {
    if (!schedule || !Array.isArray(schedule.runs)) return [];
    const y = now.getFullYear(), m = now.getMonth() + 1, d = now.getDate();
    const dayNum = (s) => { const p = String(s).split('-').map(Number); return Date.UTC(p[0], p[1] - 1, p[2]) / 864e5; };
    const todayNum = Date.UTC(y, m - 1, d) / 864e5;
    return schedule.runs.filter((r) => {
      const first = dayNum(r.first);
      if (!(todayNum >= first) || (todayNum - first) % 7 !== 0) return false;
      if (r.last && todayNum > dayNum(r.last)) return false;
      return !(r.skip || []).some((s) => dayNum(s) === todayNum);
    }).map((r) => {
      const start = startOf(r.time, y, m, d);
      return { show: r.show, time: r.time, start, end: start ? new Date(start.getTime() + (r.minutes || LIVE_MINUTES) * 60000) : null };
    });
  }
  function countdown(start, now) {
    const mins = Math.max(0, Math.round((start - now) / 60000));
    if (mins < 1) return 'Starts in under a minute';
    const h = Math.floor(mins / 60), m = mins % 60;
    const parts = [];
    if (h) parts.push(h + (h === 1 ? ' hour' : ' hours'));
    if (m) parts.push(m + (m === 1 ? ' minute' : ' minutes'));
    return 'Starts in ' + parts.join(', ');
  }

  // ─── Listen ───
  function listenUrl(e) {
    if (!e.listen || !picked) return null;
    const s = SERVICES.find((x) => x.id === picked);
    if (!s) return null;
    if (s.id === 'apple') return e.apple || null; // not on Apple Music: no button
    if (s.id === 'spotify' && e.spotify) return e.spotify;
    return s.search.replace('{q}', encodeURIComponent(e.listen));
  }

  // ─── Drawing ───
  function line(e, year) {
    return e.ageFrom ? e.text.replace('{age}', String(year - e.ageFrom)) : e.text;
  }
  function linkOrSpan(url, cls, text) {
    if (!url) return el('span', cls, text);
    const a = el('a', cls, text);
    a.href = url;
    if (/^https?:/.test(url)) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
    return a;
  }
  function label(kind, year) {
    const l = el('div', 'otdp-label');
    l.appendChild(el('span', 'otdp-dot otdp-dot-' + kind));
    l.appendChild(document.createTextNode(LABEL[kind] + (year && kind !== 'birthday' ? ' · ' + year : '')));
    return l;
  }
  function eventCard(e, year) {
    const card = el('article', 'otdp-card' + (e.y === year ? ' otdp-card-lead' : ''));
    card.appendChild(label(e.kind, e.y));
    card.appendChild(linkOrSpan(e.url, 'otdp-text', line(e, year)));
    if (e.detail) card.appendChild(el('div', 'otdp-detail', e.detail));
    const u = listenUrl(e);
    if (u) {
      const b = linkOrSpan(u, 'otdp-listen-btn', 'Listen');
      b.setAttribute('aria-label', 'Listen to ' + e.text.replace(/ released\.$/, '') + ' on ' + SERVICES.find((x) => x.id === picked).name);
      card.appendChild(b);
    }
    return card;
  }
  function liveCard(n, now) {
    const live = n.start && now >= n.start;
    const card = el('article', 'otdp-card otdp-card-lead otdp-card-live');
    card.appendChild(label('podcast'));
    if (live) {
      card.appendChild(linkOrSpan(STREAM, 'otdp-text', n.show + ' is live now. Watch on YouTube.'));
    } else {
      card.appendChild(linkOrSpan('/podcasts', 'otdp-text', n.show + ' is live tonight at ' + n.time + '.'));
      if (n.start) card.appendChild(el('div', 'otdp-countdown', countdown(n.start, now)));
    }
    return card;
  }
  function showRow(s) {
    const row = el('li', 'otdp-show');
    row.appendChild(el('span', 'otdp-show-year', String(s.y)));
    const body = el('div', 'otdp-show-body');
    const name = linkOrSpan(s.url, 'otdp-show-venue', s.text);
    body.appendChild(name);
    if (s.rec) {
      const mark = el('span', 'otdp-play');
      mark.setAttribute('role', 'img');
      mark.setAttribute('aria-label', 'The Hip Archive has the recording');
      mark.title = 'The Hip Archive has the recording';
      body.appendChild(mark);
    }
    body.appendChild(el('div', 'otdp-show-place', [s.place, s.tour].filter(Boolean).join(' · ')));
    row.appendChild(body);
    return row;
  }

  let current = null;
  let timer = null;

  async function draw(day) {
    current = day;
    $('otdpTitle').textContent = MONTHS[day.m - 1] + ' ' + day.d;
    document.title = 'On This Day: ' + MONTHS[day.m - 1] + ' ' + day.d + ' in The Tragically Hip\'s History - The Hip Handbook';
    $('otdpToday').hidden = isToday(day);
    statusEl.textContent = 'Loading the day...';
    statusEl.hidden = false;
    clearInterval(timer);

    let month;
    try { month = await loadMonth(day.m); } catch (_) {
      statusEl.textContent = 'This day didn\'t load. Check yer connection and try again.';
      dayEl.replaceChildren();
      return;
    }
    if (current !== day) return; // a newer day was picked while this one loaded

    const now = new Date();
    const year = now.getFullYear();
    const todayDay = today();
    const dayIsPast = day.m < todayDay.m || (day.m === todayDay.m && day.d <= todayDay.d);
    const all = (month.days[day.d] || []).filter((e) => (e.y || 0) < year || ((e.y || 0) === year && dayIsPast));
    const nights = isToday(day) ? nightsTonight(await schedulePromise, now).filter((n) => !(n.end && now >= n.end)) : [];
    const liveShows = new Set(nights.map((n) => n.show));
    // That night's own episode waits for later years, as on the widget.
    const others = all.filter((e) => e.kind !== 'show' && !(e.kind === 'podcast' && e.y === year && liveShows.has(e.detail)))
      .sort((a, b) => ((a.y === year ? -1 : RANK[a.kind]) - (b.y === year ? -1 : RANK[b.kind])) || ((a.y || 0) - (b.y || 0)));
    const shows = all.filter((e) => e.kind === 'show').sort((a, b) => a.y - b.y);

    const frag = document.createDocumentFragment();
    nights.forEach((n) => frag.appendChild(liveCard(n, now)));
    others.forEach((e) => frag.appendChild(eventCard(e, year)));
    if (shows.length) {
      const sec = el('section', 'otdp-shows');
      const head = el('div', 'otdp-label');
      head.appendChild(el('span', 'otdp-dot otdp-dot-show'));
      head.appendChild(document.createTextNode(shows.length === 1 ? 'Show' : shows.length + ' Shows'));
      sec.appendChild(head);
      const list = el('ul', 'otdp-show-list');
      shows.forEach((s) => list.appendChild(showRow(s)));
      sec.appendChild(list);
      if (shows.some((s) => s.rec)) {
        const note = el('p', 'otdp-note');
        note.appendChild(el('span', 'otdp-play'));
        note.appendChild(document.createTextNode(' The Hip Archive has the recording: click the show to hear it.'));
        sec.appendChild(note);
      }
      frag.appendChild(sec);
    }
    if (!nights.length && !others.length && !shows.length) {
      frag.appendChild(el('p', 'otdp-empty', 'No known events for The Hip on this date.'));
      const next = await nextDay(day, year);
      if (next && current === day) {
        const p = el('p', 'otdp-next');
        p.appendChild(document.createTextNode('Next up: '));
        const a = el('a', null, MONTHS[next.day.m - 1] + ' ' + next.day.d);
        a.href = hashOf(next.day);
        p.appendChild(a);
        p.appendChild(document.createTextNode(', ' + (next.e.kind === 'show' ? [next.e.text, next.e.place].filter(Boolean).join(', ') : line(next.e, year))));
        frag.appendChild(p);
      }
    }
    if (current !== day) return;
    statusEl.hidden = true;
    dayEl.replaceChildren(frag);
    // A countdown or "live now" tonight: keep it current.
    if (nights.length) timer = setInterval(() => { if (current === day) draw(day); }, 30000);
  }

  async function nextDay(day, year) {
    let d = day;
    for (let i = 0; i < 366; i++) {
      d = step(d, 1);
      let month;
      try { month = await loadMonth(d.m); } catch (_) { return null; }
      const e = (month.days[d.d] || []).find((x) => (x.y || 0) < year);
      if (e) return { day: d, e };
    }
    return null;
  }

  function drawChoices() {
    const box = $('otdpChoices');
    box.replaceChildren();
    [...SERVICES, { id: null, name: 'No music app' }].forEach((s) => {
      const b = el('button', 'otdp-choice', s.name);
      b.type = 'button';
      b.setAttribute('role', 'radio');
      b.setAttribute('aria-checked', String(picked === s.id));
      b.addEventListener('click', () => {
        picked = s.id;
        try { if (s.id) localStorage.setItem(LISTEN_KEY, s.id); else localStorage.removeItem(LISTEN_KEY); } catch (_) { /* not kept */ }
        drawChoices();
        if (current) draw(current);
      });
      box.appendChild(b);
    });
  }

  function go(day) { if (location.hash !== hashOf(day)) location.hash = hashOf(day); else draw(day); }
  $('otdpPrev').addEventListener('click', () => go(step(current || today(), -1)));
  $('otdpNext').addEventListener('click', () => go(step(current || today(), 1)));
  $('otdpToday').addEventListener('click', () => { history.replaceState(null, '', location.pathname + location.search); draw(today()); });
  window.addEventListener('hashchange', () => draw(fromHash() || today()));

  drawChoices();
  draw(fromHash() || today());
})();
