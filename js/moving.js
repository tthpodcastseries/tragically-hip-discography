// moving.js - runs only on the old address, thehiphandbook.tthpods.com (v6.0.9). There,
// _redirects shows moving.html for every page. A browser keeps what it saves per address,
// so this picks up the fan's game streaks, sign-in and the rest (js/carry-keys.js), hands
// them to https://thehiphandbook.com/carry-in in the address after the "#" (which never
// reaches any server), and that page opens the same page the fan asked for. A browser
// with nothing saved, or one already carried, goes straight to the same page there.
(function () {
  'use strict';
  var NEW = 'https://thehiphandbook.com';
  if (location.hostname === 'thehiphandbook.com') { location.replace('/'); return; }
  var DONE_KEY = 'hh_moved_v1';
  var to = location.pathname + location.search + location.hash;
  if (!/^\/(?![\/\\])/.test(to)) to = '/';
  var plain = NEW + to;

  var link = document.getElementById('moving-link');
  if (link) link.href = plain;

  // The old address's offline copy would keep showing old pages: switch it off.
  try {
    if (navigator.serviceWorker && navigator.serviceWorker.getRegistrations) {
      navigator.serviceWorker.getRegistrations().then(function (rs) {
        rs.forEach(function (r) { r.unregister(); });
      }).catch(function () {});
    }
    if (window.caches && caches.keys) {
      caches.keys().then(function (ks) { ks.forEach(function (k) { caches.delete(k); }); }).catch(function () {});
    }
  } catch (e) { /* nothing to switch off */ }

  var data = {}, found = 0;
  try {
    if (localStorage.getItem(DONE_KEY) !== '1') {
      (window.TTH_CARRY_KEYS || []).forEach(function (k) {
        var v = localStorage.getItem(k);
        if (v !== null) { data[k] = v; found++; }
      });
    }
  } catch (e) { found = 0; }
  if (!found) { location.replace(plain); return; }

  function toBase64Url(bytes) {
    var s = '';
    for (var i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
    return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function pack(text) {
    var bytes = new TextEncoder().encode(text);
    if (typeof CompressionStream === 'undefined') return Promise.resolve('j' + toBase64Url(bytes));
    var stream = new Blob([bytes]).stream().pipeThrough(new CompressionStream('deflate-raw'));
    return new Response(stream).arrayBuffer().then(function (buf) { return 'z' + toBase64Url(new Uint8Array(buf)); });
  }

  // Promise.resolve first, so a browser that can't compress this way still moves on
  Promise.resolve().then(function () { return pack(JSON.stringify(data)); }).then(function (packed) {
    if (packed.length > 900000) { location.replace(plain); return; }
    try { localStorage.setItem(DONE_KEY, '1'); } catch (e) { /* carries again next time */ }
    location.replace(NEW + '/carry-in#d=' + packed + '&to=' + encodeURIComponent(to));
  }).catch(function () { location.replace(plain); });
})();
