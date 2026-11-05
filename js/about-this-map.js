// about-this-map.js - About This Map (v6.0, 'Trouble at the Henhouse'), which replaces the old tour map.
// Draws from data/about-this-map.json (scripts/build-show-pages.js):
//   - forwards old links: #play=<id> and #show=<id> open that show's page (#play=random
//     picks a show with a recording), so the song pages, games, and shared links still land
//   - a map that never takes over the page: it scrolls with the page, zooms with the
//     buttons (or two fingers on a phone), and each pin is a venue with a small card
//   - search by venue, city, or date, and browsing by year, tour, and place
(function () {
  'use strict';

  const statusEl = document.getElementById('atmStatus');
  const WANT = (location.hash.match(/(?:^#|&)(play|show|venue)=([A-Za-z0-9_-]+)/) || []);
  const forwarding = WANT[1] === 'play' || WANT[1] === 'show';
  if (forwarding) statusEl.textContent = WANT[1] === 'play' ? 'Opening that show and its recording...' : 'Opening that show...';

  const dataPromise = fetch('/data/about-this-map.json').then(r => { if (!r.ok) throw new Error(r.status); return r.json(); });

  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const link = (href, text, cls) => { const a = el('a', cls, text); a.href = href; return a; };
  const shortDate = iso => new Date(iso + 'T12:00:00Z').toLocaleDateString('en-US', { timeZone: 'UTC', year: 'numeric', month: 'short', day: 'numeric' });
  const longDate = iso => new Date(iso + 'T12:00:00Z').toLocaleDateString('en-US', { timeZone: 'UTC', year: 'numeric', month: 'long', day: 'numeric' });
  const fmt = n => n.toLocaleString('en-US');

  dataPromise.then(d => {
    // ─── Unpack ───
    const cities = d.cities.map(([slug, name, region, country], i) => ({ i, slug, name, region, country, venues: [], shows: [] }));
    const venues = d.venues.map(([slug, name, ci, lat, lng], i) => ({ i, slug, name, city: cities[ci], lat, lng, shows: [] }));
    venues.forEach(v => v.city.venues.push(v));
    const shows = d.shows.map(([id, iso, vi, ti, page, flags]) => {
      const s = { id, iso, venue: venues[vi], tour: ti >= 0 ? d.tours[ti] : '', page, flags };
      s.venue.shows.push(s);
      s.venue.city.shows.push(s);
      return s;
    });
    const byId = new Map(shows.map(s => [s.id, s]));
    const showHref = s => s.page ? '/show/' + s.page : '/venue/' + s.venue.slug + '#show-' + s.id;
    const cityLine = c => [c.name, c.region].filter(Boolean).join(', ');

    // ─── Old links: forward to the show's page ───
    if (forwarding) {
      let s = null;
      if (WANT[1] === 'play' && WANT[2] === 'random') {
        const rec = shows.filter(x => x.flags & 2);
        s = rec[Math.floor(Math.random() * rec.length)];
      } else s = byId.get(WANT[2]);
      if (s && WANT[1] === 'play' && !(s.flags & 2)) { location.replace(showHref(s)); return; }
      if (s) { location.replace(showHref(s) + (WANT[1] === 'play' ? '#play' : '')); return; }
      statusEl.textContent = "Couldn't find that show. Try the search below.";
      statusEl.hidden = false;
    } else statusEl.hidden = true;

    // ─── Headline ───
    const countries = new Set(cities.map(c => c.country));
    const withSetlist = shows.filter(s => s.flags & 1).length;
    const withRec = shows.filter(s => s.flags & 2).length;
    document.getElementById('atmStats').textContent =
      `${fmt(shows.length)} shows in ${fmt(cities.length)} cities and ${countries.size} countries, at ${fmt(venues.length)} venues. ${fmt(withSetlist)} have a setlist and ${fmt(withRec)} have a recording you can play.`;
    const rnd = document.getElementById('atmRandom');
    rnd.hidden = false;
    rnd.addEventListener('click', () => {
      const rec = shows.filter(x => x.flags & 2);
      const s = rec[Math.floor(Math.random() * rec.length)];
      location.href = showHref(s) + '#play';
    });

    // ─── A show as a row ───
    function row(s) {
      const li = el('li');
      li.appendChild(link(showHref(s), shortDate(s.iso), s.page ? '' : 'atm-nopage'));
      const where = el('span', 'atm-where');
      where.appendChild(link('/venue/' + s.venue.slug, s.venue.name));
      where.appendChild(document.createTextNode(', ' + cityLine(s.venue.city)));
      li.appendChild(where);
      const flags = [];
      if (s.flags & 1) flags.push('setlist');
      if (s.flags & 2) flags.push('recording');
      if (s.flags & 4) flags.push('video');
      if (s.flags & 8) flags.push('date unconfirmed');
      if (flags.length) li.appendChild(el('span', 'atm-flags', flags.join(', ')));
      return li;
    }
    function fill(ul, list) { const frag = document.createDocumentFragment(); list.forEach(s => frag.appendChild(row(s))); ul.appendChild(frag); }

    // ─── Search ───
    const q = document.getElementById('atmQuery');
    const results = document.getElementById('atmResults');
    const countEl = document.getElementById('atmCount');
    const fold = t => String(t).toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '').replace(/['’.]/g, '');
    const hay = new Map(shows.map(s => [s, fold([s.iso, longDate(s.iso), shortDate(s.iso), s.venue.name, s.venue.city.name, s.venue.city.region, s.venue.city.country, s.tour].join(' '))]));
    let timer = null;
    function search() {
      const words = fold(q.value).split(/[\s,]+/).filter(Boolean);
      results.textContent = '';
      if (!words.length) { countEl.textContent = ''; return; }
      const hits = shows.filter(s => { const h = hay.get(s); return words.every(w => h.includes(w)); });
      countEl.textContent = hits.length ? `${fmt(hits.length)} show${hits.length === 1 ? '' : 's'}${hits.length > 60 ? ', the first 60 shown' : ''}` : 'No shows match. Try a venue, a city, or a year.';
      fill(results, hits.slice(0, 60));
    }
    q.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(search, 150); });

    // ─── Browse ───
    const panel = document.getElementById('atmPanel');
    const tabs = [...document.querySelectorAll('.atm-tabs [role="tab"]')];
    function group(title, count, list) {
      const det = el('details', 'atm-group');
      const sum = el('summary');
      sum.appendChild(el('span', 'atm-group-name', title));
      sum.appendChild(el('span', 'atm-group-count', count));
      det.appendChild(sum);
      det.addEventListener('toggle', () => {
        if (!det.open || det.dataset.filled) return;
        det.dataset.filled = '1';
        if (typeof list === 'function') list(det);
        else { const ul = el('ul', 'atm-rows'); fill(ul, list); det.appendChild(ul); }
      });
      return det;
    }
    const showsWord = n => `${fmt(n)} show${n === 1 ? '' : 's'}`;
    const views = {
      year() {
        const byYear = new Map();
        shows.forEach(s => { const y = s.iso.slice(0, 4); if (!byYear.has(y)) byYear.set(y, []); byYear.get(y).push(s); });
        byYear.forEach((list, y) => panel.appendChild(group(y, showsWord(list.length), list)));
      },
      tour() {
        const byTour = new Map();
        shows.forEach(s => { if (!s.tour) return; if (!byTour.has(s.tour)) byTour.set(s.tour, []); byTour.get(s.tour).push(s); });
        byTour.forEach((list, t) => {
          const span = list[0].iso.slice(0, 4) === list[list.length - 1].iso.slice(0, 4) ? list[0].iso.slice(0, 4) : list[0].iso.slice(0, 4) + ' to ' + list[list.length - 1].iso.slice(0, 4);
          panel.appendChild(group(t, `${showsWord(list.length)}, ${span}`, list));
        });
        const none = shows.filter(s => !s.tour).length;
        panel.appendChild(el('p', 'atm-note', `${fmt(none)} shows have no tour name on setlist.fm. They're all under By Year.`));
      },
      place() {
        const byCountry = new Map();
        cities.forEach(c => { if (!byCountry.has(c.country)) byCountry.set(c.country, []); byCountry.get(c.country).push(c); });
        [...byCountry].map(([name, cs]) => ({ name, cs, n: cs.reduce((t, c) => t + c.shows.length, 0) }))
          .sort((a, b) => b.n - a.n)
          .forEach(({ name, cs, n }) => {
            panel.appendChild(group(name, `${showsWord(n)}, ${cs.length} ${cs.length === 1 ? 'city' : 'cities'}`, det => {
              cs.slice().sort((a, b) => a.name.localeCompare(b.name)).forEach(c => {
                det.appendChild(group(cityLine(c), showsWord(c.shows.length), inner => {
                  const ul = el('ul', 'atm-rows atm-venues');
                  const all = el('li'); all.appendChild(link('/city/' + c.slug, 'Every show in ' + c.name)); ul.appendChild(all);
                  c.venues.slice().sort((a, b) => b.shows.length - a.shows.length || a.name.localeCompare(b.name)).forEach(v => {
                    const li = el('li'); li.appendChild(link('/venue/' + v.slug, v.name)); li.appendChild(el('span', 'atm-flags', showsWord(v.shows.length))); ul.appendChild(li);
                  });
                  inner.appendChild(ul);
                }));
              });
            }));
          });
      },
    };
    function show(view, focus) {
      tabs.forEach(t => {
        const on = t.dataset.view === view;
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.tabIndex = on ? 0 : -1;
        if (on) { panel.setAttribute('aria-labelledby', t.id); if (focus) t.focus(); }
      });
      panel.textContent = '';
      views[view]();
    }
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => show(t.dataset.view));
      t.addEventListener('keydown', e => {
        const k = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (k) { e.preventDefault(); show(tabs[(i + k + tabs.length) % tabs.length].dataset.view, true); }
      });
    });
    show('year');

    // ─── The map ───
    drawMap(venues, showHref, cityLine);
  }).catch(() => {
    statusEl.hidden = false;
    statusEl.textContent = "The shows didn't load. Check yer connection and refresh.";
  });

  function drawMap(venues, showHref, cityLine) {
    const mapEl = document.getElementById('atmMap');
    const hint = document.getElementById('atmHint');
    if (typeof L === 'undefined' || typeof L.markerClusterGroup !== 'function') {
      mapEl.textContent = "The map didn't load, but every show is still in the search and the lists below.";
      mapEl.classList.add('atm-map-off');
      return;
    }
    // Phones: one finger scrolls the page, two fingers move and zoom the map, so the map
    // can never trap the page. Computers: drag to move, the buttons zoom, the scroll
    // wheel scrolls the page.
    const touch = window.matchMedia('(pointer: coarse)').matches;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (touch) hint.textContent = 'Tap a pin for the city, its venues, and its shows. Use two fingers to move or zoom the map; one finger scrolls the page.';
    else hint.textContent = 'Click a pin for the city, its venues, and its shows. Drag to move the map; the + and - buttons zoom.';

    const map = L.map(mapEl, {
      center: [46, -88], zoom: touch ? 3 : 4, minZoom: 2, maxZoom: 16,
      scrollWheelZoom: false, dragging: !touch, touchZoom: true, doubleClickZoom: true,
      zoomAnimation: !still, fadeAnimation: !still, markerZoomAnimation: !still,
      attributionControl: true,
    });
    // The CARTO map key lives in js/map-key.js (one copy, shared with the Passport map)
    const CARTO_KEY = window.TTH_CARTO_KEY;
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png?key=' + CARTO_KEY, {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> &copy; <a href="https://carto.com/">CARTO</a>',
      subdomains: 'abcd', maxZoom: 18,
    }).addTo(map);

    const icon = L.divIcon({
      className: 'atm-pin',
      html: '<svg width="22" height="31" viewBox="0 0 20 28" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M10 0C4.5 0 0 4.5 0 10c0 7.5 10 18 10 18s10-10.5 10-18C20 4.5 15.5 0 10 0z" fill="#C8102E" opacity="0.92"/><circle cx="10" cy="10" r="4" fill="#0e0b16"/></svg>',
      iconSize: [22, 31], iconAnchor: [11, 31], popupAnchor: [0, -30],
    });

    // One pin a city: setlist.fm places every venue at its city's centre, so venue pins
    // would only stack on top of each other
    const cities = [];
    venues.forEach(v => { if (!cities.includes(v.city)) cities.push(v.city); });
    function card(c) {
      const box = el('div', 'atm-card');
      box.appendChild(link('/city/' + c.slug, [c.name, c.region].filter(Boolean).join(', '), 'atm-card-venue'));
      box.appendChild(el('div', 'atm-card-city', c.country));
      const n = c.shows.length;
      const span = c.shows[0].iso.slice(0, 4) === c.shows[n - 1].iso.slice(0, 4) ? 'in ' + c.shows[0].iso.slice(0, 4) : c.shows[0].iso.slice(0, 4) + ' to ' + c.shows[n - 1].iso.slice(0, 4);
      box.appendChild(el('div', 'atm-card-count', (n === 1 ? 'One show ' : `${n} shows `) + span));
      if (n <= 4) {
        const ul = el('ul', 'atm-card-shows');
        c.shows.forEach(s => {
          const li = el('li');
          li.appendChild(link(showHref(s), shortDate(s.iso)));
          li.appendChild(el('span', 'atm-card-at', ' ' + s.venue.name));
          ul.appendChild(li);
        });
        box.appendChild(ul);
      } else {
        const ul = el('ul', 'atm-card-shows');
        const vs = c.venues.slice().sort((a, b) => b.shows.length - a.shows.length || a.name.localeCompare(b.name));
        vs.slice(0, 5).forEach(v => {
          const li = el('li');
          li.appendChild(link('/venue/' + v.slug, v.name));
          li.appendChild(el('span', 'atm-card-at', ' (' + v.shows.length + ')'));
          ul.appendChild(li);
        });
        box.appendChild(ul);
        box.appendChild(link('/city/' + c.slug, vs.length > 5 ? `Every show, at all ${vs.length} venues` : 'Every show here', 'atm-card-all'));
      }
      return box;
    }

    // A bubble counts the shows under it
    const cluster = L.markerClusterGroup({
      showCoverageOnHover: false, maxClusterRadius: 40, spiderfyOnMaxZoom: true, animate: !still,
      iconCreateFunction: cl => {
        const n = cl.getAllChildMarkers().reduce((t, m) => t + (m.options.shows || 1), 0);
        const size = n < 50 ? 'small' : n < 200 ? 'medium' : 'large';
        return L.divIcon({ html: '<div><span>' + n + '</span></div>', className: 'marker-cluster marker-cluster-' + size, iconSize: L.point(40, 40) });
      },
    });
    const markers = new Map();
    cities.forEach(c => {
      const v = c.venues[0];
      if (v.lat == null || v.lng == null) return;
      const label = `${c.name}: ${c.shows.length === 1 ? 'one show' : c.shows.length + ' shows'}`;
      const m = L.marker([v.lat, v.lng], { icon, title: label, alt: label, keyboard: true, shows: c.shows.length });
      m.bindPopup(() => card(c), { maxWidth: 270, minWidth: 200, autoPanPadding: [24, 24] });
      cluster.addLayer(m);
      markers.set(c.slug, m);
    });
    map.addLayer(cluster);

    // A venue page's "See it on the map" lands here with #venue=<slug>: open its city
    const want = WANT[1] === 'venue' && venues.find(v => v.slug === WANT[2]);
    if (want && markers.has(want.city.slug)) {
      const m = markers.get(want.city.slug);
      mapEl.scrollIntoView({ block: 'center', behavior: still ? 'auto' : 'smooth' });
      cluster.zoomToShowLayer(m, () => m.openPopup());
    }
  }
})();
