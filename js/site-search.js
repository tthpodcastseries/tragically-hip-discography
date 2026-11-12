// site-search.js - The Hip Handbook's search: albums, songs, lyrics, and shows.
// It lived in home.js until v6.0; now every page shares this one copy. shared-footer.js
// loads it on any page with a search box marked data-site-search: the home page's own
// box, or the one in the site menu at the top of every other page.
//
// A result opens its page. The home page is the one exception: it sets
// window.tthSearchOpenShow, so a show opens the show card there instead.
(function() {
  var searchInput = document.querySelector('input[data-site-search]');
  var searchDropdown = document.querySelector('[data-site-search-results]');
  if (!searchInput || !searchDropdown) return;

  // Escape data and visitor text before it goes into innerHTML
  function esc(v) {
    return String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  // Same page, new #link: the page scripts read the link once, on load, so load again
  function go(href) {
    var a = document.createElement('a');
    a.href = href;
    var clean = function(p) { return p.replace(/\.html$/, '').replace(/\/$/, ''); };
    if (a.hash && clean(a.pathname) === clean(location.pathname) && a.search === location.search) {
      window.location.hash = a.hash;
      window.location.reload();
    } else window.location.href = href;
  }

  // Lazy-loaded data
  var albumsList = null; // data/discography.json albums
  var albumIndex = [];
  var lyricsData = null;
  var tourData = null;
  var setlistData = null;
  var setlistLookup = {};
  var songPages = null; // title key -> { s: slug, t: title }, from data/song-index.json (v5.1 song pages)
  var searchDebounce = null;
  var songKey = function(t) { return String(t).toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]/g, ''); };
  // The local preview server has no rewrites, so there song.html takes ?s=<slug>
  var songHref = function(slug) { return ['localhost', '127.0.0.1', '[::1]'].indexOf(location.hostname) >= 0 ? '/song?s=' + slug : '/song/' + slug; };

  // The search files download at the same time, each only once (audit PERF-03).
  // A download already running is shared, so fast typing never starts a second one;
  // a failed one is forgotten so the next search tries again.
  var searchFiles = [
    { url: '/data/discography.json', ready: function() { return !!albumsList; },
      use: function(d) {
        albumsList = (d && d.albums) || [];
        albumIndex = albumsList.map(function(a) { return { title: a.title, year: a.year, type: a.type, category: a.category }; });
      } },
    { url: '/data/song-index.json', ready: function() { return !!songPages; },
      use: function(d) { var map = {}; d.songs.forEach(function(s) { map[songKey(s.t)] = s; }); songPages = map; } },
    { url: '/data/lyrics.json', ready: function() { return !!lyricsData; }, use: function(d) { lyricsData = d; } },
    // The light show file (no track lists); the home page's show card gets tracks from tour-tracks.json
    { url: '/data/tour-map.json', ready: function() { return !!tourData; }, use: function(d) { tourData = d; } },
    { url: '/data/setlists.min.json', ready: function() { return !!setlistData; },
      use: function(d) { if (d.setlists) d.setlists.forEach(function(s) { setlistLookup[s.id] = s; }); setlistData = d; } }
  ];
  var searchLoading = 0; // downloads still running

  // Starts whatever isn't loaded yet; onLanded runs as each file arrives (or fails)
  function loadSearchData(onLanded) {
    var jobs = [];
    searchFiles.forEach(function(f) {
      if (f.ready()) return;
      if (!f.promise) {
        searchLoading++;
        f.promise = fetch(f.url)
          .then(function(r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
          .then(f.use)
          .catch(function() {})
          .then(function() { searchLoading--; f.promise = null; });
      }
      jobs.push(f.promise);
    });
    if (onLanded) jobs.forEach(function(p) { p.then(onLanded); });
    return Promise.all(jobs);
  }

  // Albums and songs show first; lyrics and shows join in as their files land
  function runSearch() {
    var q = searchInput.value.trim();
    if (q.length < 2) return;
    loadSearchData(function() {
      if (searchInput.value.trim() === q && document.activeElement === searchInput) {
        renderUniversalDropdown(universalSearch(q), q);
      }
    });
    renderUniversalDropdown(universalSearch(q), q);
  }

  // Folded text (tthFold in shared-footer.js): straight and curly apostrophes and accents all match.
  // Remembered, because the same song names are checked on every keystroke.
  var foldMemo = new Map();
  function fold(text) {
    var v = foldMemo.get(text);
    if (v === undefined) { v = window.tthFold(text); foldMemo.set(text, v); }
    return v;
  }

  function universalSearch(query) {
    if (!query || query.length < 2) return { albums: [], songs: [], lyrics: [], shows: [], livePerformances: [] };
    var q = window.tthFold(query);
    if (q.length < 2) return { albums: [], songs: [], lyrics: [], shows: [], livePerformances: [] };
    var results = { albums: [], songs: [], lyrics: [], shows: [], livePerformances: [] };

    // Albums
    albumIndex.forEach(function(a) {
      if (fold(a.title).includes(q)) {
        results.albums.push(a);
      }
    });
    results.albums.sort(function(a, b) {
      return (fold(a.title).startsWith(q) ? 0 : 1) - (fold(b.title).startsWith(q) ? 0 : 1) || a.title.localeCompare(b.title);
    });
    results.albums = results.albums.slice(0, 5);

    // Songs (from the album track lists)
    if (albumsList) {
      var seenSongs = new Set();
      albumsList.forEach(function(a) {
        if (a.tracks) a.tracks.forEach(function(t) {
          var name = typeof t === 'string' ? t : (t && t.title);
          if (name && fold(name).includes(q) && !seenSongs.has(name)) {
            // A song with its own page appears once, however many releases and versions it is on
            var page = songPages && songPages[songKey(name.replace(/\s*\((Live|Demo|Alternate Version)\)\s*$/i, ''))];
            var dedupeKey = page ? 'page:' + page.s : name;
            if (seenSongs.has(dedupeKey)) return;
            seenSongs.add(name);
            seenSongs.add(dedupeKey);
            results.songs.push(page ? { title: page.t, album: a.title, category: a.category, slug: page.s } : { title: name, album: a.title, category: a.category });
          }
        });
      });
      results.songs = results.songs.slice(0, 5);
    }

    // Lyrics
    if (lyricsData && lyricsData.songs) {
      Object.entries(lyricsData.songs).forEach(function(entry) {
        if (results.lyrics.length >= 3) return;
        var key = entry[0], text = entry[1];
        if (typeof text === 'string' && fold(text).includes(q)) {
          var parts = key.split('|||');
          // Find the match in the folded text, then map it back onto the original wording for the snippet
          var f = window.tthFoldMap(text);
          var idx = f.s.indexOf(q);
          var mStart = f.map[idx], mEnd = f.map[idx + q.length - 1] + 1;
          var start = Math.max(0, mStart - 30);
          results.lyrics.push({
            song: parts[1] || key, album: parts[0] || '', query: q,
            pre: (start > 0 ? '...' : '') + text.slice(start, mStart).replace(/\n/g, ' '),
            match: text.slice(mStart, mEnd).replace(/\n/g, ' '),
            post: text.slice(mEnd, mEnd + 40).replace(/\n/g, ' ') + '...'
          });
        }
      });
    }

    // Shows (by venue/city/date)
    if (tourData) {
      tourData.forEach(function(g) {
        if (results.shows.length >= 5) return;
        var haystack = fold([g.venue, g.city, g.state].concat(window.tthDateForms(g.isoDate)).filter(Boolean).join(' '));
        if (haystack.includes(q)) {
          results.shows.push(g);
        }
      });
    }

    // Live Performances (shows where a song was played)
    if (setlistData && setlistData.setlists && tourData) {
      var tourLookup = {};
      tourData.forEach(function(g) { tourLookup[g.id] = g; });
      setlistData.setlists.forEach(function(s) {
        if (results.livePerformances.length >= 5) return;
        var played = s.songs && s.songs.some(function(sg) { return fold(sg.name).includes(q); });
        if (played && tourLookup[s.id]) {
          results.livePerformances.push(tourLookup[s.id]);
        }
      });
    }

    return results;
  }

  // A show in the results: the home page opens its show card, every other page goes
  // to the show's own page (About This Map forwards #show=<id> to it)
  function openShow(g) {
    searchDropdown.classList.remove('open');
    if (typeof window.tthSearchOpenShow === 'function') window.tthSearchOpenShow(g, setlistLookup);
    else go('/about-this-map#show=' + encodeURIComponent(g.id));
  }

  var activeIdx = -1;

  // Screen readers (audit A11Y-07): the box is a combobox, the drop-down a listbox,
  // and the arrow keys point at the highlighted option. A hidden status line says
  // how many results came up.
  if (!searchDropdown.id) searchDropdown.id = 'siteSearchDropdown';
  searchDropdown.classList.add('ss-dropdown');
  searchInput.setAttribute('role', 'combobox');
  searchInput.setAttribute('aria-autocomplete', 'list');
  searchInput.setAttribute('aria-expanded', 'false');
  searchInput.setAttribute('aria-controls', searchDropdown.id);
  searchDropdown.setAttribute('role', 'listbox');
  searchDropdown.setAttribute('aria-label', 'Search results');
  var searchStatus = document.createElement('div');
  searchStatus.className = 'sr-only';
  searchStatus.setAttribute('role', 'status');
  searchDropdown.parentNode.appendChild(searchStatus);
  new MutationObserver(function() {
    var open = searchDropdown.classList.contains('open');
    searchInput.setAttribute('aria-expanded', String(open));
    if (!open) searchInput.removeAttribute('aria-activedescendant');
  }).observe(searchDropdown, { attributes: true, attributeFilter: ['class'] });

  // Give each result its option role and id, and say which group it is in
  function finishListbox() {
    var n = 0, group = '';
    Array.prototype.forEach.call(searchDropdown.children, function(el) {
      if (el.classList.contains('ss-label')) {
        el.setAttribute('aria-hidden', 'true');
        group = el.textContent;
      } else if (el.classList.contains('ss-option')) {
        el.setAttribute('role', 'option');
        el.setAttribute('aria-selected', 'false');
        el.id = 'siteSearchOpt' + n;
        if (group) el.insertAdjacentHTML('beforeend', '<span class="sr-only"> (' + esc(group) + ')</span>');
        if (el.hasAttribute('data-empty')) el.setAttribute('aria-disabled', 'true');
        else n++;
      }
    });
    return n;
  }

  function setActive(opts, idx) {
    opts.forEach(function(o, i) {
      o.classList.toggle('active', i === idx);
      o.setAttribute('aria-selected', String(i === idx));
    });
    if (opts[idx]) {
      searchInput.setAttribute('aria-activedescendant', opts[idx].id);
      opts[idx].scrollIntoView({ block: 'nearest' });
    }
  }

  // One group of results: its heading, then a row for each result
  function addGroup(title, items, html, pick) {
    if (!items.length) return false;
    var label = document.createElement('div');
    label.className = 'ss-label';
    label.textContent = title;
    searchDropdown.appendChild(label);
    items.forEach(function(item) {
      var opt = document.createElement('div');
      opt.className = 'ss-option';
      opt.innerHTML = html(item);
      opt.addEventListener('mousedown', function(e) { e.preventDefault(); pick(item); });
      searchDropdown.appendChild(opt);
    });
    return true;
  }

  function renderUniversalDropdown(results, query) {
    searchDropdown.innerHTML = '';
    var albumHref = function(category, title) { return '/discography.html#cat=' + encodeURIComponent(category) + '&album=' + encodeURIComponent(title); };
    var showHtml = function(g) { return '<span class="opt-song">' + esc(g.venue || 'Unknown') + '</span><span class="opt-album">' + esc(g.city || '') + ' - ' + esc(g.isoDate || '') + '</span>'; };
    var groups = [
      addGroup('Albums', results.albums,
        function(a) { return '<span class="opt-song">' + esc(a.title) + '</span><span class="opt-album">' + esc(a.type) + ' (' + esc(a.year) + ')</span>'; },
        function(a) { go(albumHref(a.category, a.title)); }),
      addGroup('Songs', results.songs,
        function(s) { return '<span class="opt-song">' + esc(s.title) + '</span><span class="opt-album">' + esc(s.album) + '</span>'; },
        function(s) { go(s.slug ? songHref(s.slug) : albumHref(s.category, s.album)); }),
      addGroup('Lyrics', results.lyrics,
        function(l) { return '<span class="opt-song">' + esc(l.song) + '</span><span class="opt-album">' + esc(l.album) + '</span><span class="opt-lyric">' + esc(l.pre) + '<strong>' + esc(l.match) + '</strong>' + esc(l.post) + '</span>'; },
        function(l) { go('/lyrics?q=' + encodeURIComponent(l.query)); }),
      addGroup('Live Shows', results.shows, showHtml, openShow),
      // Shows where a song by that name was played
      addGroup('Live Performances', results.livePerformances, showHtml, openShow)
    ];
    var hasResults = groups.some(Boolean);

    if (!hasResults && query.length >= 2) {
      var opt = document.createElement('div');
      opt.className = 'ss-option';
      // Some files may still be on their way: don't say "No results" until they're in
      opt.setAttribute('data-empty', '');
      opt.innerHTML = searchLoading
        ? '<span class="opt-song opt-quiet">Searching...</span>'
        : '<span class="opt-song opt-quiet">No results for "' + esc(query) + '"</span>';
      searchDropdown.appendChild(opt);
    }

    activeIdx = -1;
    var count = finishListbox();
    if (query.length >= 2) {
      searchDropdown.classList.add('open');
      searchStatus.textContent = count ? count + (count === 1 ? ' result' : ' results') + '. Use the up and down arrows to choose.' : (searchLoading ? 'Searching.' : 'No results.');
    } else searchDropdown.classList.remove('open');
  }

  searchInput.addEventListener('input', function() {
    var q = searchInput.value.trim();
    if (q.length < 2) { searchDropdown.classList.remove('open'); return; }
    clearTimeout(searchDebounce);
    searchDebounce = setTimeout(runSearch, 150);
  });

  searchInput.addEventListener('keydown', function(e) {
    var opts = searchDropdown.querySelectorAll('.ss-option:not([data-empty])');
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      activeIdx = Math.min(activeIdx + 1, opts.length - 1);
      setActive(opts, activeIdx);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      activeIdx = Math.max(activeIdx - 1, 0);
      setActive(opts, activeIdx);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (activeIdx >= 0 && opts[activeIdx]) {
        opts[activeIdx].dispatchEvent(new MouseEvent('mousedown', {bubbles: true}));
      } else if (opts.length > 0) {
        opts[0].dispatchEvent(new MouseEvent('mousedown', {bubbles: true}));
      }
    } else if (e.key === 'Escape') {
      searchDropdown.classList.remove('open');
    }
  });

  searchInput.addEventListener('blur', function() {
    setTimeout(function() { searchDropdown.classList.remove('open'); }, 150);
  });

  // Start the downloads as soon as the fan taps into the box, before the first letter (audit PERF-03)
  function onSearchFocus() {
    if (searchInput.value.trim().length >= 2) runSearch();
    else loadSearchData();
  }
  searchInput.addEventListener('focus', onSearchFocus);
  // The fan may have tapped in (or typed) before this file arrived
  if (document.activeElement === searchInput) onSearchFocus();
})();
