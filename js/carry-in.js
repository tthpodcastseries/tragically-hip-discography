// carry-in.js - the new address's side of the move (v6.0.9). js/moving.js on the old
// address sends a fan here with what their browser saved there, after the "#". Only the
// keys in js/carry-keys.js are taken, and only where this browser has nothing saved under
// that key yet, so nothing a fan did on the new address is ever replaced. Then the page
// they asked for opens. The "#" part is wiped from the address bar and history first.
(function () {
  'use strict';
  var params = new URLSearchParams(location.hash.slice(1));
  // Only a page on this site: the URL parser settles tricks like tabs or "//" first
  var to = '/';
  try {
    var u = new URL(params.get('to') || '/', location.origin);
    if (u.origin === location.origin) to = u.pathname + u.search + u.hash;
  } catch (e) { to = '/'; }
  var packed = params.get('d') || '';
  try { history.replaceState(null, '', '/carry-in'); } catch (e) { /* address bar keeps it */ }
  function finish() { location.replace(to); }

  function fromBase64Url(s) {
    s = s.replace(/-/g, '+').replace(/_/g, '/');
    while (s.length % 4) s += '=';
    var bin = atob(s), bytes = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return bytes;
  }
  function unpack(p) {
    var kind = p.charAt(0), bytes = fromBase64Url(p.slice(1));
    if (kind === 'j') return Promise.resolve(new TextDecoder().decode(bytes));
    if (kind === 'z' && typeof DecompressionStream !== 'undefined') {
      var stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
      return new Response(stream).text();
    }
    return Promise.reject(new Error('unknown'));
  }

  if (!packed) { finish(); return; }
  var allowed = window.TTH_CARRY_KEYS || [];
  var done = false, safety = setTimeout(function () { if (!done) { done = true; finish(); } }, 4000);
  Promise.resolve().then(function () { return unpack(packed); }).then(function (text) {
    var data = JSON.parse(text);
    if (!data || typeof data !== 'object') return;
    allowed.forEach(function (k) {
      var v = data[k];
      if (typeof v !== 'string' || v.length > 500000) return;
      try { if (localStorage.getItem(k) === null) localStorage.setItem(k, v); } catch (e) { /* storage full or blocked */ }
    });
  }).catch(function () { /* a broken hand-off just means a fresh start */ }).then(function () {
    clearTimeout(safety);
    if (!done) { done = true; finish(); }
  });
})();
