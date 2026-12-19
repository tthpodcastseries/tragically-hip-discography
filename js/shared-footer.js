// shared-footer.js - The Hip Handbook
// Injects site footer and registers service worker
(function() {
  var version = 'v6.0.10 (Trouble at the Henhouse - Patch)';

  // Search folding (audit FUNC-05): searches compare folded text on both sides, so a curly
  // apostrophe matches a straight one and "Montreal" finds "Montréal". Used by the setlist,
  // lyrics, home and tour-map searches.
  var COMBINING = /[̀-ͯ]/g;
  var APOS = /[‘’‛′`´]/g;
  var QUOTE = /[“”‟″]/g;
  var DASH = /[‐-―−]/g;
  window.tthFold = function(text) {
    return String(text == null ? '' : text).toLowerCase().normalize('NFKD')
      .replace(COMBINING, '').replace(APOS, "'").replace(QUOTE, '"').replace(DASH, '-')
      .replace(/\s+/g, ' ').trim();
  };
  // The ways a fan might type a show date (audit FUNC-09). Takes 1996-07-27 or 27-07-1996.
  var MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  window.tthDateForms = function(date) {
    var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(date || ''), y, mo, d;
    if (m) { y = m[1]; mo = +m[2]; d = +m[3]; }
    else if ((m = /^(\d{2})-(\d{2})-(\d{4})/.exec(date || ''))) { d = +m[1]; mo = +m[2]; y = m[3]; }
    else return [];
    if (mo < 1 || mo > 12) return [];
    var name = MONTH_NAMES[mo - 1], pad = function(n) { return (n < 10 ? '0' : '') + n; };
    return [y + '-' + pad(mo) + '-' + pad(d), name + ' ' + d + ', ' + y, name + ' ' + d + ' ' + y,
      d + ' ' + name + ' ' + y, name + ' ' + y, pad(d) + '/' + pad(mo) + '/' + y, pad(d) + '-' + pad(mo) + '-' + y];
  };
  // Folded text plus, for each folded character, where it sits in the original, so a
  // match found in the folded copy can be highlighted in the original text.
  window.tthFoldMap = function(text) {
    var src = String(text == null ? '' : text), out = '', map = [], i, j, piece, prevSpace = false;
    for (i = 0; i < src.length; i++) {
      piece = window.tthFold(src.charAt(i));
      if (!piece) {
        // whitespace: keep one space between words
        if (/\s/.test(src.charAt(i)) && out && !prevSpace) { out += ' '; map.push(i); prevSpace = true; }
        continue;
      }
      prevSpace = false;
      for (j = 0; j < piece.length; j++) { out += piece.charAt(j); map.push(i); }
    }
    return { s: out, map: map };
  };
  // Does the text contain what the fan typed? Folded on both sides, and also compared with
  // apostrophes and other punctuation dropped, so "dont" finds "Don't" and "fiddlers" finds
  // "Fiddler's Green" (audit FUNC-02, FUNC-14). Used by the Discography song box, Unplucked
  // Gems, Music Videos and Video For New Recruits searches.
  var bare = function(t) { return t.replace(/[^a-z0-9 ]/g, '').replace(/\s+/g, ' ').trim(); };
  window.tthBare = bare;
  window.tthMatch = function(text, query) {
    var t = window.tthFold(text), q = window.tthFold(query);
    if (!q) return true;
    if (t.indexOf(q) !== -1) return true;
    var qb = bare(q);
    return qb !== '' && bare(t).indexOf(qb) !== -1;
  };

  // Set headings as setlist.fm writes them come in about 20 spellings ("Set #1", "1st Set",
  // "First Set", "Set  I", "Set 1:"). Show one clean form; the data stays as it is
  // (jD, 2026-11-01, audit BRAND-14).
  var SET_WORDS = { one: 1, two: 2, three: 3, four: 4, five: 5, first: 1, second: 2, third: 3, fourth: 4, fifth: 5, i: 1, ii: 2, iii: 3, iv: 4, v: 5 };
  var setNum = function(w) { w = String(w).toLowerCase(); if (SET_WORDS[w]) return SET_WORDS[w]; w = w.replace(/(st|nd|rd|th)$/, ''); return /^\d+$/.test(w) ? +w : undefined; };
  window.tthSetLabel = function(name) {
    var t = String(name == null ? '' : name).replace(/\s+/g, ' ').replace(/:\s*$/, '').trim();
    var m = t.match(/^(?:main )?set #?(\w+)$/i) || t.match(/^(\w+) set$/i);
    if (m && setNum(m[1])) return 'Set ' + setNum(m[1]);
    m = t.match(/^encore #?(\w+)$/i) || t.match(/^(\w+) encore$/i);
    if (m && setNum(m[1])) return 'Encore ' + setNum(m[1]);
    return t;
  };

  var footerEl = document.getElementById('site-footer');
  if (footerEl) {
    footerEl.className = 'site-footer';
    footerEl.innerHTML =
      '<div class="footer-buttons">' +
        '<a href="mailto:tthpodcastseries@gmail.com" class="footer-btn">' +
          '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>' +
          'Connect with jD' +
        '</a>' +
      '</div>' +
      '<a href="https://subscribe.tthpods.com" target="_blank" rel="noopener noreferrer" class="yer-letter-link">Sign up for Yer Letter - The TTH Podcast Series Newsletter</a><br>' +
      '<strong style="color:#d9d9d9">The Tragically Hip</strong> - Gord Downie (1964-2017)<br>' +
      'Designed by <a href="https://tthpods.com/home" target="_blank" rel="noopener noreferrer">The Tragically Hip Podcast Series</a> - Coded by Claude<br>' +
      '<span style="color:#929292;font-size:0.72rem;">Unplucked Gems curated by Alonx</span><br>' +
      // Where the data comes from and who made the site (jD's wording, 2026-11-13)
      'An amalgamation of data from all across the world wide web and beyond!<br>' +
      'Made by a fan for the fans.<br>' +
      '<a href="/privacy.html">Privacy</a><br>' +
      '<span style="color:#929292;font-size:0.7rem;">' + version + '</span>';
  }

  // ─── Site search and section menu (v6.0) ───
  // Every page gets the search box and the six sections of the home page at the top of
  // its header, so nobody has to go Home to find the next thing. Wide screens show six
  // buttons, each opening its section's pages; phones show one Menu button that opens
  // all six. css/shared.css holds the space open (header::before), so nothing jumps.
  // The home page keeps its own search box and full menu, and gets only the search.
  // SECTIONS mirrors the menu in index.html: scripts/audit-site.js fails if they differ.
  var SECTIONS = [
    ['Shuffle', [
      ['/discography.html#randomSong', 'Random Song', 'Spin one from the catalogue'],
      ['/about-this-map#play=random', 'Random Live Show', 'Play a live recording']
    ]],
    ['Games', [
      ['/games.html#bring-it-all-back', 'Daily Setlist Game', 'Bring It All Back'],
      ['/games.html#unlocked', 'Daily Lyrics Game', '(Un)Locked in the Trunk of a Car'],
      ['/games.html#little-bones', 'Daily Live Clip Game', 'Little Bones'],
      ['/games.html#mystery', 'Daily Word Game', 'Mystery'],
      ['/games.html#are-we-family', 'Weekly Grouping Game', 'Are We Family'],
      ['/games.html#words-into-birds', 'Weekly Crossword', 'Words Into Birds']
    ]],
    ['Listen', [
      ['/discography.html', 'The Discography', 'Music @ Work'],
      ['/song', 'Songs', 'Every Song'],
      ['/top-40', 'Fan-Ranked Top 40', 'The Tragically Hip Top Forty Countdown'],
      ['/unplucked-gems.html', 'Unreleased Recordings', 'Unplucked Gems'],
      ['/podcasts', 'Podcasts', 'Radio Show']
    ]],
    ['Live Shows', [
      ['/about-this-map', 'Every Show, Venue, and City', 'About This Map'],
      ['/on-this-day', 'Hip History, Every Day', 'On This Day'],
      ['/setlists', 'Setlist Explorer', 'Family Band'],
      ['/my-shows', 'Yer Hip Passport', 'In View'],
      ['/live-stats.html', 'Live Show Stats', '38 Years Old']
    ]],
    ['Watch', [
      ['/video-for-new-recruits.html', 'Live Concert Videos', 'Video For New Recruits'],
      ['/music-videos.html', 'Official Music Videos', 'They Shot A Movie Once']
    ]],
    ['Dig Deeper', [
      ['/lyrics', 'Lyrics Search', 'Poets'],
      ['/links.html', 'Fan Community Links', 'Yer Hip Links']
    ]]
  ];
  var escHtml = function(v) { return String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); };
  var navHost = document.querySelector('body > header:not(.home-header):not(.map-header)');
  if (navHost) {
    // A div, not a <nav>: the Discography styles every <nav> in its header as its own
    var nav = document.createElement('div');
    nav.className = 'site-nav';
    nav.setAttribute('role', 'navigation');
    nav.setAttribute('aria-label', 'Search and sections');
    nav.innerHTML =
      '<div class="site-nav-inner">' +
        '<div class="site-nav-top">' +
          '<div class="site-nav-search">' +
            '<input type="text" class="site-nav-input" id="siteSearchInput" data-site-search placeholder="Search songs, lyrics, shows..." autocomplete="off" aria-label="Search songs, lyrics, and shows">' +
            '<div id="siteSearchDropdown" data-site-search-results></div>' +
          '</div>' +
          '<button type="button" class="site-nav-menu-btn" aria-expanded="false" aria-controls="siteNavPanel">Menu</button>' +
        '</div>' +
        '<div class="site-nav-tabs">' +
          SECTIONS.map(function(sec, i) {
            return '<button type="button" class="site-nav-tab" data-section="' + i + '" aria-expanded="false" aria-controls="siteNavPanel">' + escHtml(sec[0]) + '</button>';
          }).join('') +
        '</div>' +
        '<div class="site-nav-panel" id="siteNavPanel" hidden>' +
          SECTIONS.map(function(sec, i) {
            return '<div class="site-nav-group" role="group" aria-label="' + escHtml(sec[0]) + '" data-section="' + i + '">' +
              '<div class="site-nav-group-title" aria-hidden="true">' + escHtml(sec[0]) + '</div>' +
              '<div class="site-nav-links">' +
                sec[1].map(function(l) {
                  return '<a class="site-nav-link" href="' + escHtml(l[0]) + '">' + escHtml(l[1]) + '<small>' + escHtml(l[2]) + '</small></a>';
                }).join('') +
              '</div>' +
            '</div>';
          }).join('') +
        '</div>' +
      '</div>';
    navHost.insertBefore(nav, navHost.firstChild);

    var navPanel = nav.querySelector('.site-nav-panel');
    var navButtons = nav.querySelectorAll('.site-nav-tab, .site-nav-menu-btn');
    var navOpen = null; // the button whose pages are showing
    var closeNav = function() {
      navPanel.hidden = true;
      Array.prototype.forEach.call(navButtons, function(b) { b.setAttribute('aria-expanded', 'false'); });
      navOpen = null;
    };
    // A section button shows that section's pages; the phone's Menu button shows all six
    var openNav = function(btn) {
      var want = btn.getAttribute('data-section');
      Array.prototype.forEach.call(navPanel.querySelectorAll('.site-nav-group'), function(g) {
        g.hidden = want !== null && g.getAttribute('data-section') !== want;
      });
      Array.prototype.forEach.call(navButtons, function(b) { b.setAttribute('aria-expanded', String(b === btn)); });
      navPanel.hidden = false;
      navPanel.scrollTop = 0;
      navOpen = btn;
    };
    Array.prototype.forEach.call(navButtons, function(btn) {
      btn.addEventListener('click', function() { if (navOpen === btn) closeNav(); else openNav(btn); });
    });
    document.addEventListener('click', function(e) {
      if (navOpen && !navPanel.contains(e.target) && !(e.target.closest && e.target.closest('.site-nav-tab, .site-nav-menu-btn'))) closeNav();
    });
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape' && navOpen) { var back = navOpen; closeNav(); back.focus(); }
    });
    nav.querySelector('.site-nav-input').addEventListener('focus', closeNav);
    // A link to the page the fan is already on, with a new #link (Random Song from the
    // Discography): page scripts read the link once, on load, so load the page again
    navPanel.addEventListener('click', function(e) {
      var a = e.target.closest ? e.target.closest('a.site-nav-link') : null;
      if (!a) return;
      var clean = function(p) { return p.replace(/\.html$/, '').replace(/\/$/, ''); };
      if (a.hash && clean(a.pathname) === clean(location.pathname)) {
        e.preventDefault();
        location.hash = a.hash;
        location.reload();
      } else closeNav();
    });
  }

  // ─── Text size: Big, Bigger, Biggest (v6.0.1, three steps in v6.0.3, jD 2026-12-03) ───
  // One "Text size" button in the site menu bar, and at the top corner of the home page.
  // Each tap moves one step: Big (the normal size), Bigger (html.text-large, about 15%
  // bigger), Biggest (html.text-xlarge, about 30% bigger), then back to Big. The button
  // says the size it is on. The choice stays on this device (tth_text_size: nothing,
  // 'large', or 'xlarge'); js/clean-address.js applies it in the <head> so the page never
  // jumps. The games page's embedded games hear about a change through the storage event.
  // Umami keeps the old names (Regular, Large, Extra Large) so the counts carry on.
  var SIZE_KEY = 'tth_text_size';
  var SIZES = [
    { key: '', cls: '', word: 'Big', track: 'Regular' },
    { key: 'large', cls: 'text-large', word: 'Bigger', track: 'Large' },
    { key: 'xlarge', cls: 'text-xlarge', word: 'Biggest', track: 'Extra Large' }
  ];
  var sizeIndex = function(key) {
    for (var i = 1; i < SIZES.length; i++) if (SIZES[i].key === key) return i;
    return 0;
  };
  var sizeNow = 0;
  var setSize = function(i) {
    sizeNow = i;
    var root = document.documentElement;
    SIZES.forEach(function(s) { if (s.cls) root.classList.toggle(s.cls, s === SIZES[i]); });
    var next = SIZES[(i + 1) % SIZES.length];
    Array.prototype.forEach.call(document.querySelectorAll('.text-size-btn'), function(b) {
      b.querySelector('.text-size-now').textContent = SIZES[i].word;
      b.setAttribute('aria-label', 'Text size: ' + SIZES[i].word + '. Tap for ' + next.word + '.');
      b.title = 'Text size: ' + SIZES[i].word + ' (tap for ' + next.word + ')';
    });
  };
  try { sizeNow = sizeIndex(localStorage.getItem(SIZE_KEY)); } catch (e) { /* normal size */ }
  var makeSizeButton = function(extra) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'text-size-btn' + (extra ? ' ' + extra : '');
    b.innerHTML = '<span class="text-size-label" aria-hidden="true">Text size</span><span class="text-size-now" aria-hidden="true"></span>';
    b.addEventListener('click', function() {
      var i = (sizeNow + 1) % SIZES.length;
      try { if (SIZES[i].key) localStorage.setItem(SIZE_KEY, SIZES[i].key); else localStorage.removeItem(SIZE_KEY); } catch (e) { /* this page only */ }
      setSize(i);
      trackEvent('Text size - ' + SIZES[i].track);
    });
    return b;
  };
  var navTop = document.querySelector('.site-nav-top');
  if (navTop) navTop.appendChild(makeSizeButton());
  var homeHeader = document.querySelector('body > header.home-header');
  if (homeHeader) homeHeader.appendChild(makeSizeButton('text-size-corner'));
  setSize(sizeNow);
  window.addEventListener('storage', function(e) { if (e.key === SIZE_KEY) setSize(sizeIndex(e.newValue)); });

  // The search itself (js/site-search.js), for the box above or the home page's own
  if (document.querySelector('input[data-site-search]')) {
    var searchScript = document.createElement('script');
    searchScript.src = '/js/site-search.js';
    document.body.appendChild(searchScript);
  }

  // Pictures that fail to load (inline onerror until v5.4.17, audit SEC-03):
  // data-onerror="hide" hides the picture, "placeholder" swaps in its data-placeholder text.
  // Error events don't bubble, so this listens in the capture phase.
  function imageFailed(img) {
    var mode = img.getAttribute('data-onerror');
    if (mode === 'hide') img.style.display = 'none';
    else if (mode === 'placeholder' && img.parentNode) {
      var box = document.createElement('div');
      box.className = 'mv-thumb-placeholder';
      box.textContent = img.getAttribute('data-placeholder') || '';
      img.parentNode.replaceChild(box, img);
    }
  }
  document.addEventListener('error', function(e) {
    var t = e.target;
    if (t && t.tagName === 'IMG' && t.hasAttribute('data-onerror')) imageFailed(t);
  }, true);

  // Service worker registration
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
      // Offline copies are a bonus: some browsers (private windows, in-app browsers, a dropped
      // connection) refuse the worker, and an uncaught refusal was being logged as a "JS Error"
      navigator.serviceWorker.register('/service-worker.js').catch(function () { /* the site works without it */ });
    });
  }

  // Analytics events via Umami (script tag lives in each page's <head>)
  function trackEvent(name, data) {
    if (window.umami && typeof window.umami.track === 'function') {
      window.umami.track(name, data);
    }
  }

  // JS error reporting (max 3 per page view to avoid spam)
  var errorsSent = 0;
  function reportError(message, source) {
    if (errorsSent >= 3 || !message) return;
    errorsSent++;
    trackEvent('JS Error', {
      message: String(message).slice(0, 150),
      source: String(source || '').slice(0, 100),
      page: location.pathname
    });
  }
  window.addEventListener('error', function(e) {
    reportError(e.message, (e.filename || '') + ':' + (e.lineno || ''));
  });
  window.addEventListener('unhandledrejection', function(e) {
    var r = e.reason;
    reportError((r && r.message) || String(r), 'unhandledrejection');
  });

  // Outbound link tracking (Plausible did this automatically; Umami's script doesn't)
  document.addEventListener('click', function(e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a || !/^https?:/.test(a.href)) return;
    if (a.hostname === location.hostname) return;
    trackEvent('Outbound Link', { url: a.href.slice(0, 200), page: location.pathname });
  }, true);
})();
