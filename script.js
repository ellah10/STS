/* ═══════════════════════════════
   SPEAK TO SELL — script.js
   1. Compte à rebours → 28 Juin 2025
   2. Scroll reveal (IntersectionObserver)
═══════════════════════════════ */

/* ── SCROLL REVEAL ── */
(function () {
  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target); // une seule fois
        }
      });
    },
    { threshold: 0.12 }
  );

  // On observe tous les éléments .reveal sauf ceux dans le hero
  document.querySelectorAll('.reveal').forEach(function (el) {
    if (!el.closest('.hero-inner')) {
      observer.observe(el);
    } else {
      // Hero : visible d'emblée (animation CSS au load)
      el.classList.add('is-visible');
    }
  });
})();
(function () {
  // Date limite fixe : 28 juin 2025 à 23:59:59 (heure locale)
  var DEADLINE = new Date('2025-06-28T23:59:59');

  function pad(n) {
    return n < 10 ? '0' + n : '' + n;
  }

  function tick() {
    var now  = Date.now();
    var diff = Math.max(0, DEADLINE.getTime() - now);

    var days    = Math.floor(diff / 86400000);
    var hours   = Math.floor((diff % 86400000) / 3600000);
    var minutes = Math.floor((diff % 3600000)  / 60000);
    var seconds = Math.floor((diff % 60000)    / 1000);

    // Grand countdown
    var dEl = document.getElementById('cd-d');
    var hEl = document.getElementById('cd-h');
    var mEl = document.getElementById('cd-m');
    var sEl = document.getElementById('cd-s');
    if (dEl) dEl.textContent = pad(days);
    if (hEl) hEl.textContent = pad(hours);
    if (mEl) mEl.textContent = pad(minutes);
    if (sEl) sEl.textContent = pad(seconds);

    // Mini countdown urgency
    var udEl = document.getElementById('ucd-d');
    var uhEl = document.getElementById('ucd-h');
    var umEl = document.getElementById('ucd-m');
    var usEl = document.getElementById('ucd-s');
    if (udEl) udEl.textContent = pad(days);
    if (uhEl) uhEl.textContent = pad(hours);
    if (umEl) umEl.textContent = pad(minutes);
    if (usEl) usEl.textContent = pad(seconds);

    if (diff === 0) {
      clearInterval(timer);
      var cdWrap = document.querySelector('.countdown-wrap');
      if (cdWrap) cdWrap.style.display = 'none';
      var urgency = document.querySelector('.urgency');
      if (urgency) urgency.style.display = 'none';
    }
  }

  tick();
  var timer = setInterval(tick, 1000);
})();