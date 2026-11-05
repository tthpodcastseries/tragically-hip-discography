// show-page.js - a show page (v6.0, 'Trouble at the Henhouse'; pages built by scripts/build-show-pages.js).
// Plays the show's recording in the player from js/tour-map-player.js, starts it straight
// away for a #play link (old tour map links and the "Random Live Show" button land here
// through About This Map), and keeps the I Was There button in step with Yer Hip Passport.
(function () {
  'use strict';

  // ─── The recording ───
  const dataEl = document.getElementById('lpShowData');
  const playBtn = document.getElementById('lpPlay');
  let show = null;
  try { show = dataEl ? JSON.parse(dataEl.textContent) : null; } catch (e) { show = null; }

  function play() {
    if (!show || !window.tthPlayer) return;
    window.tthPlayer.loadShow(show);
    const pp = document.getElementById('apPlayPause');
    if (pp) pp.focus({ preventScroll: true });
  }
  if (playBtn) {
    if (!show) playBtn.hidden = true;
    else playBtn.addEventListener('click', play);
  }
  // #play opens the player at once. A phone may still want a tap first; the player says so.
  if (/(^#|[#&])play\b/.test(location.hash) && show) play();

  // ─── I Was There ───
  const iwt = document.getElementById('lpIwt');
  const note = document.getElementById('lpIwtNote');
  const M = window.TTHMember;
  if (!iwt) return;
  const id = iwt.getAttribute('data-show');

  function paint() {
    const on = !!(M && M.hasShow && M.hasShow(id));
    iwt.setAttribute('aria-pressed', on ? 'true' : 'false');
    iwt.textContent = on ? 'I Was There ✓' : 'I Was There';
  }
  if (!M || typeof M.toggleShow !== 'function') { iwt.hidden = true; return; }
  paint();
  if (typeof M.onChange === 'function') M.onChange(paint);

  iwt.addEventListener('click', function () {
    iwt.disabled = true;
    M.toggleShow(id).then(function (now) {
      paint();
      if (now && note) {
        note.textContent = '';
        note.appendChild(document.createTextNode('Saved to '));
        const a = document.createElement('a');
        a.href = '/passport';
        a.textContent = 'Yer Hip Passport';
        note.appendChild(a);
        note.appendChild(document.createTextNode('.'));
        note.hidden = false;
      } else if (note) note.hidden = true;
    }).catch(paint).then(function () { iwt.disabled = false; });
  });
})();
