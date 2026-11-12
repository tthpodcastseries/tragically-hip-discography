// home.js - The Hip Handbook home page (moved out of index.html in v5.4.17 so the
// security policy can block inline scripts, audit SEC-03)
// Escape data and visitor text before it goes into innerHTML
function esc(v) {
  return String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}
// Links from setlist.fm and the Hip Archive data: https: only (audit SEC-11)
function httpsOnly(u) {
  return (typeof u === 'string' && /^https:\/\//i.test(u.trim())) ? u.trim() : '';
}

// On This Day and Show of the Day are worked out when the page loads. A page left open
// past midnight reloads when the fan comes back to it, so it never shows yesterday
// (audit FUNC-15)
(function() {
  var loadedDay = new Date().toDateString();
  function freshDay() {
    if (document.visibilityState === 'visible' && new Date().toDateString() !== loadedDay) location.reload();
  }
  document.addEventListener('visibilitychange', freshDay);
  window.addEventListener('pageshow', function(e) { if (e.persisted) freshDay(); });
})();

(async function() {
  // Both boxes show from the first paint with placeholder text, so nothing jumps
  // when the data arrives (audit PERF-06); on a failed load they go away
  function hideToday() {
    document.getElementById('onThisDay').hidden = true;
    document.getElementById('sotd').hidden = true;
  }
  const MONTH_NAMES = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  document.getElementById('onThisDayTitle').textContent = 'On This Day - ' + MONTH_NAMES[new Date().getMonth()] + ' ' + new Date().getDate();

  // Start the On This Day download now instead of after discography.json
  const otdPromise = fetch('data/on-this-day.json').then(function(r) { return r.ok ? r.json() : null; }).catch(function() { return null; });

  // ─── Load discography data ───
  let discographyData = null;
  try {
    const resp = await fetch('data/discography.json');
    if (resp.ok) discographyData = await resp.json();
  } catch (e) { console.error('Failed to load discography data:', e); }

  if (!discographyData) { hideToday(); return; }

  const albums = discographyData.albums;
  const milestones = discographyData.milestones;

  // ─── On This Day ───
  const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  const now = new Date();
  const todayMonth = now.getMonth() + 1;
  const todayDay = now.getDate();
  const events = [];
  let allSetlists = []; // kept for Show of the Day

  // Check album release dates
  for (const a of albums) {
    if (!a.releaseDate) continue;
    const match = a.releaseDate.match(/^(\w+)\s+(\d+),\s+(\d{4})$/);
    if (match) {
      const mIdx = MONTHS.indexOf(match[1]) + 1;
      const d = parseInt(match[2]);
      if (mIdx === todayMonth && d === todayDay) {
        events.push({ year: parseInt(match[3]), tag: 'release', desc: '<b>' + esc(a.title) + '</b> (' + esc(a.type) + ') released.' });
      }
    }
  }

  // Check milestones
  for (const m of milestones) {
    if (m.month === todayMonth && m.day === todayDay) {
      events.push({ year: m.year, tag: 'milestone', desc: esc(m.desc) });
    }
  }

  // Check for concerts on this day. data/on-this-day.json (scripts/build-light-data.js) has
  // every show without its setlist, so phones skip the 2 MB setlist file (audit PERF-03).
  // Shows flagged in data/setlist-corrections.json have a guessed date and aren't in it.
  try {
    const setData = await otdPromise;
    {
      if (setData && setData.shows) {
        allSetlists = setData.shows;
        const dayStr = String(todayDay).padStart(2, '0');
        const monthStr = String(todayMonth).padStart(2, '0');
        const matches = setData.shows.filter(function(s) {
          const parts = s.date.split('-');
          return parts[0] === dayStr && parts[1] === monthStr;
        });
        for (const s of matches) {
          const yr = parseInt(s.date.split('-')[2]);
          const venue = s.venue || 'Unknown venue';
          const city = s.city || '';
          const state = s.state || '';
          const loc = [city, state, s.country].filter(Boolean).join(', ');
          const songCount = s.songCount;
          const tourInfo = s.tour ? ' (' + window.tthAlbumCase(s.tour) + ')' : '';
          const noSetlist = !songCount ? ' <span style="color:var(--muted);font-size:0.75rem;">(no setlist yet)</span>' : '';
          const hasVideo = !!s.video;
          // Only link when the tour map can actually show something (gigs span 1985 to 2022, audit DATA-04)
          const linkable = !!s.id && yr >= 1985 && yr <= 2022 && (songCount > 0 || hasVideo);
          events.push({ year: yr, tag: 'show', desc: 'Live at <b>' + esc(venue) + '</b>, ' + esc(loc) + esc(tourInfo) + (songCount ? ' - ' + songCount + ' songs' : '') + noSetlist, showId: linkable ? s.id : null, hasVideo: hasVideo });
        }
      }
    }
  } catch (e) { /* setlist data may not be available */ }

  events.sort(function(a, b) { return a.year - b.year; });

  const container = document.getElementById('onThisDayEvents');
  const wrapper = document.getElementById('onThisDay');
  const titleEl = document.getElementById('onThisDayTitle');
  titleEl.textContent = 'On This Day - ' + MONTHS[todayMonth - 1] + ' ' + todayDay;

  if (events.length === 0) {
    container.innerHTML = '<div class="otd-empty">No known events for The Hip on this date.</div>';
  } else {
    container.innerHTML = events.map(function(e) {
      var inner = '<span class="otd-year">' + e.year + '</span><span class="otd-desc"><span class="otd-tag otd-tag-' + e.tag + '">' + e.tag + '</span> ' + e.desc + (e.showId ? ' <span class="otd-view">' + (e.hasVideo ? '🎬 ' : '') + 'View show →</span>' : '') + '</span>';
      if (e.showId) {
        return '<a class="otd-event" href="/about-this-map#show=' + encodeURIComponent(e.showId) + '" title="Open this show\'s page">' + inner + '</a>';
      }
      return '<div class="otd-event">' + inner + '</div>';
    }).join('');
  }
  wrapper.classList.remove('otd-loading');

  // ─── Show of the Day (v5) ───
  // One recorded show per day, the same for everyone: a show played on today's
  // date if the Hip Archive has one, otherwise a stepped walk through all of
  // the recordings so consecutive days jump around without repeating for ~614 days.
  try {
    const recorded = allSetlists.filter(function(s) { return s.rec; })
      .sort(function(a, b) { return a.id < b.id ? -1 : 1; });
    if (recorded.length) {
      const dayNumber = Math.floor(Date.UTC(now.getFullYear(), todayMonth - 1, todayDay) / 86400000);
      const dd = String(todayDay).padStart(2, '0'), mm = String(todayMonth).padStart(2, '0');
      const onThisDate = recorded.filter(function(s) { const p = s.date.split('-'); return p[0] === dd && p[1] === mm; })
        .sort(function(a, b) { return a.date.split('-')[2] - b.date.split('-')[2]; });
      const pick = onThisDate.length ? onThisDate[dayNumber % onThisDate.length] : recorded[(dayNumber * 7919) % recorded.length];
      const pp = pick.date.split('-');
      const songCount = pick.namedCount != null ? pick.namedCount : pick.songCount;
      const loc = [pick.city, pick.state, pick.country].filter(Boolean).join(', ');
      document.getElementById('sotdVenue').textContent = pick.venue || 'A show by The Hip';
      document.getElementById('sotdMeta').textContent = [new Date(+pp[2], +pp[1] - 1, +pp[0]).toLocaleDateString('en-CA', { year: 'numeric', month: 'short', day: 'numeric' }), loc, pick.tour, songCount ? songCount + ' songs' : ''].filter(Boolean).join(' \u00b7 ');
      document.getElementById('sotdWhy').textContent = onThisDate.length ? 'Played on this day in ' + pp[2] + '.' : 'Today\'s pick from The Hip Archive.';
      document.getElementById('sotdPlay').href = '/about-this-map#play=' + encodeURIComponent(pick.id);
    } else {
      document.getElementById('sotd').hidden = true;
    }
  } catch (e) { document.getElementById('sotd').hidden = true; /* Show of the Day is optional */ }

  // ─── Search ───
  // The search itself lives in js/site-search.js (v6.0), shared with every other page.
  // Elsewhere a show in the results opens its page; here it opens the show card below.
  // The search hands over its setlists, so the card can show the full setlist.
  var setlistLookup = {};
  window.tthSearchOpenShow = function(g, lookup) {
    if (lookup) setlistLookup = lookup;
    showDetailCard(g);
  };

  // ─── Show Detail Card ───
  function formatShowDate(iso) {
    if (!iso) return 'Unknown date';
    var d = new Date(iso + 'T12:00:00');
    return d.toLocaleDateString('en-CA', { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' });
  }

  var tracksPromise = null;
  function loadTracks() {
    if (!tracksPromise) tracksPromise = fetch('data/tour-tracks.json').then(function(r) { return r.ok ? r.json() : {}; }).catch(function() { tracksPromise = null; return {}; });
    return tracksPromise;
  }

  function showDetailCard(g) {
    document.getElementById('sdDate').textContent = formatShowDate(g.isoDate);
    document.getElementById('sdVenue').textContent = g.venue || 'Unknown venue';
    document.getElementById('sdCity').textContent = (g.city || '') + (g.state ? ', ' + g.state : '') + (g.countryName ? ' - ' + g.countryName : '');
    document.getElementById('sdTour').textContent = g.tour || '';
    document.getElementById('sdTour').style.display = g.tour ? '' : 'none';
    document.getElementById('sdSongs').textContent = g.songCount > 0 ? g.songCount + ' songs in setlist' : '';

    // Show track list if available
    var setlistEl = document.getElementById('sdSetlist');
    setlistEl.style.display = 'none';
    if (g.trackCount) {
      loadTracks().then(function(all) {
        var list = all[g.id];
        if (!list || document.getElementById('sdVenue').textContent !== (g.venue || 'Unknown venue')) return;
        var ol = '<ol>';
        // File-style names show as "Track N" (js/track-names.js, audit DATA-07 / BRAND-01)
        list.forEach(function(t, i) { ol += '<li>' + esc(window.tthTrackName ? window.tthTrackName(t.name, i + 1) : (t.name || 'Unknown')) + '</li>'; });
        ol += '</ol>';
        setlistEl.innerHTML = ol;
        setlistEl.style.display = '';
      });
    }

    var actions = document.getElementById('sdActions');
    actions.innerHTML = '';

    // Play button
    if (g.trackCount) {
      var playBtn = document.createElement('button');
      playBtn.className = 'sd-play';
      playBtn.textContent = '🎧 Play this show';
      playBtn.addEventListener('click', function() {
        document.getElementById('showDetailOverlay').classList.remove('active');
        window.location.href = '/about-this-map#play=' + encodeURIComponent(g.id);
      });
      actions.appendChild(playBtn);
    }

    // Download button
    if (httpsOnly(g.archiveUrl) && !g.trackCount) {
      var dlBtn = document.createElement('a');
      dlBtn.className = 'sd-download';
      dlBtn.href = httpsOnly(g.archiveUrl);
      dlBtn.target = '_blank';
      dlBtn.rel = 'noopener noreferrer';
      dlBtn.textContent = '🎧 Download this show';
      actions.appendChild(dlBtn);
    }

    // View setlist button
    if (g.setlistUrl || setlistLookup[g.id]) {
      var setlistBtn = document.createElement('button');
      setlistBtn.className = 'sd-setlist-link';
      setlistBtn.textContent = 'View full setlist →';
      setlistBtn.addEventListener('click', function() {
        document.getElementById('showDetailOverlay').classList.remove('active');
        showSetlistCard(g);
      });
      actions.appendChild(setlistBtn);
    }

    // Show on map
    var mapBtn = document.createElement('a');
    mapBtn.className = 'sd-setlist-link';
    mapBtn.href = '/about-this-map';
    mapBtn.textContent = 'About This Map';
    actions.appendChild(mapBtn);

    document.getElementById('showDetailOverlay').classList.add('active');
  }

  document.getElementById('showDetailClose').addEventListener('click', function() {
    document.getElementById('showDetailOverlay').classList.remove('active');
  });
  document.getElementById('showDetailOverlay').addEventListener('click', function(e) {
    if (e.target === e.currentTarget) e.currentTarget.classList.remove('active');
  });

  // Setlist overlay logic
  function showSetlistCard(g) {
    var sl = setlistLookup[g.id];
    var overlay = document.getElementById('setlistOverlay');

    // If no setlist data at all, fall back to setlist.fm in new tab
    if (!sl && httpsOnly(g.setlistUrl)) {
      window.open(httpsOnly(g.setlistUrl), '_blank', 'noopener,noreferrer');
      return;
    }

    // Header
    document.getElementById('slDate').textContent = formatShowDate(g.isoDate);
    document.getElementById('slVenue').textContent = (sl ? sl.venue : g.venue) || 'Unknown venue';

    var cityParts = [];
    if (sl) {
      if (sl.city) cityParts.push(sl.city);
      if (sl.state && !/^\d+$/.test(sl.state)) cityParts.push(sl.state); // not setlist.fm's number codes (audit FUNC-08)
    } else {
      if (g.city) cityParts.push(g.city);
      if (g.state) cityParts.push(g.state);
      if (g.countryName) cityParts.push(g.countryName);
    }
    document.getElementById('slCity').textContent = cityParts.join(', ');

    var tourName = (sl && sl.tour) || g.tour || '';
    document.getElementById('slTour').textContent = tourName;
    document.getElementById('slTour').style.display = tourName ? '' : 'none';

    // Songs
    var songsWrap = document.getElementById('slSongsWrap');
    songsWrap.innerHTML = '';

    if (sl && sl.songs && sl.songs.length > 0) {
      var sets = {};
      var setOrder = [];
      sl.songs.forEach(function(song) {
        var setName = song.set || 'Set';
        if (!sets[setName]) {
          sets[setName] = [];
          setOrder.push(setName);
        }
        sets[setName].push(song);
      });

      var songNum = 0;
      setOrder.forEach(function(setName) {
        var header = document.createElement('div');
        header.className = 'setlist-set-header';
        header.textContent = window.tthSetLabel ? window.tthSetLabel(setName) : setName;
        songsWrap.appendChild(header);

        sets[setName].forEach(function(song) {
          songNum++;
          var row = document.createElement('div');
          row.className = 'setlist-song' + (song.tape ? ' setlist-song-tape' : '');

          var num = document.createElement('span');
          num.className = 'setlist-song-num';
          num.textContent = songNum;
          row.appendChild(num);

          var name = document.createElement('span');
          name.className = 'setlist-song-name';
          name.textContent = song.name;
          row.appendChild(name);

          if (song.cover) {
            var cover = document.createElement('span');
            cover.className = 'setlist-song-cover';
            cover.textContent = '(cover)';
            row.appendChild(cover);
          }

          if (song.tape) {
            var tape = document.createElement('span');
            tape.className = 'setlist-song-tape-label';
            tape.textContent = '[tape]';
            row.appendChild(tape);
          }

          songsWrap.appendChild(row);
        });
      });

      document.getElementById('slCount').textContent = songNum + ' song' + (songNum !== 1 ? 's' : '');
    } else {
      songsWrap.innerHTML = '<div class="setlist-empty">No setlist for this one yet.</div>';
      document.getElementById('slCount').textContent = '';
    }

    // Actions
    var slActions = document.getElementById('slActions');
    slActions.innerHTML = '';

    if (g.trackCount) {
      var playBtn = document.createElement('button');
      playBtn.className = 'setlist-play-btn';
      playBtn.textContent = '\uD83C\uDFA7 Play this show';
      playBtn.addEventListener('click', function() {
        overlay.classList.remove('active');
        window.location.href = '/about-this-map#play=' + encodeURIComponent(g.id);
      });
      slActions.appendChild(playBtn);
    }

    var closeBtn = document.createElement('button');
    closeBtn.className = 'setlist-close-btn';
    closeBtn.textContent = 'Close';
    closeBtn.addEventListener('click', function() { overlay.classList.remove('active'); });
    slActions.appendChild(closeBtn);

    // Credit
    var credit = document.getElementById('slCredit');
    var setlistUrl = httpsOnly((sl && sl.url) || g.setlistUrl || '');
    if (setlistUrl) {
      credit.innerHTML = '<a href="' + esc(setlistUrl) + '" target="_blank" rel="noopener noreferrer">Setlist data from setlist.fm</a>';
    } else {
      credit.innerHTML = '';
    }

    overlay.classList.add('active');
  }

  document.getElementById('setlistClose').addEventListener('click', function() {
    document.getElementById('setlistOverlay').classList.remove('active');
  });
  document.getElementById('setlistOverlay').addEventListener('click', function(e) {
    if (e.target === e.currentTarget) e.currentTarget.classList.remove('active');
  });

})();
