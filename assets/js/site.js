/* ProvenXP: the isle grows as you scroll through the hero.
   Loaded in <head> without defer so html.grow is set before the first paint (no layout shift).
   Without this script, with reduced motion, on a short screen (one that leaves the pinned isle
   less than 180 px) or in a window over 2400 px tall, the hero is one screen showing the Legend
   isle and the seven ranks as a static row (see styles.css). */
(function () {
  'use strict';
  var root = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  // The upper limit is for search crawlers: they open the page in a window thousands of pixels tall,
  // where a hero three windows high would push the rest of the page out of view.
  var tall = window.matchMedia('(min-height: 560px) and (max-height: 2400px)');

  function wanted() { return !reduce.matches && tall.matches; }
  root.classList.toggle('grow', wanted());

  var HOLD = 0.3;   // share of each step before the next stage starts to fade in
  var FADE = 0.45;  // share of each step the change takes
  var EXTRA = 0.4;  // steps of scroll that hold the last stage at the end

  function start() {
    var hero = document.getElementById('top');
    if (!hero) return;
    var imgs = hero.querySelectorAll('.stage__img');
    var badges = hero.querySelectorAll('.stage__badges img');
    var dots = hero.querySelectorAll('.dots li');
    var items = hero.querySelectorAll('.ranks li');
    var rankEl = hero.querySelector('.stage__rank');
    var placeEl = hero.querySelector('.stage__place');
    var frame = hero.querySelector('.stage__frame');
    var n = imgs.length;
    var shown = -1;
    var queued = false;
    var MIN_ISLE = 180; // px: below this the pinned isle is too small to watch, so the hero stays static

    // Turn the growth on only where it is wanted and the pinned screen leaves room for the isle
    // (a short phone with the hero's words above it shows the static hero instead).
    function setMode() {
      var on = wanted();
      root.classList.toggle('grow', on);
      if (on && frame && frame.getBoundingClientRect().height < MIN_ISLE) root.classList.remove('grow');
    }

    function text(li, sel) { var e = li.querySelector(sel); return e ? e.textContent : ''; }

    function caption(k) {
      if (k === shown) return;
      shown = k;
      for (var i = 0; i < n; i++) {
        if (badges[i]) badges[i].classList.toggle('is-on', i === k);
        if (dots[i]) {
          dots[i].classList.toggle('is-on', i === k);
          dots[i].classList.toggle('is-done', i < k);
        }
      }
      if (items[k]) {
        rankEl.textContent = text(items[k], '.ranks__name');
        placeEl.textContent = text(items[k], '.ranks__place');
      }
    }

    function reset() {
      for (var i = 0; i < n; i++) imgs[i].style.opacity = '';
      caption(n - 1);
    }

    function paint() {
      queued = false;
      if (!root.classList.contains('grow')) { reset(); return; }
      var span = hero.offsetHeight - window.innerHeight;
      var p = span > 0 ? Math.min(1, Math.max(0, -hero.getBoundingClientRect().top / span)) : 0;
      var x = Math.min(n - 1, p * (n - 1 + EXTRA));
      var i = Math.floor(x);
      var t = Math.min(1, Math.max(0, (x - i - HOLD) / FADE));
      if (i >= n - 1) { i = n - 1; t = 0; }
      for (var k = 0; k < n; k++) {
        var o = 0;
        if (k === i) o = t < 0.7 ? 1 : 1 - (t - 0.7) / 0.3; // stays solid under the next one until it is 70% in
        else if (k === i + 1) o = t;
        imgs[k].style.opacity = String(Math.round(o * 1000) / 1000);
      }
      caption(t >= 0.5 ? i + 1 : i);
    }

    function queue() {
      if (queued) return;
      queued = true;
      window.requestAnimationFrame(paint);
    }

    function modeChange() {
      setMode();
      queue();
    }

    var lastW = window.innerWidth, lastH = window.innerHeight;
    function resized() {
      // A phone's address bar changes the height a little while scrolling: only re-check on a real resize.
      if (Math.abs(window.innerWidth - lastW) > 1 || Math.abs(window.innerHeight - lastH) > 120) {
        lastW = window.innerWidth; lastH = window.innerHeight;
        setMode();
      }
      queue();
    }

    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', resized, { passive: true });
    [reduce, tall].forEach(function (mq) {
      if (mq.addEventListener) mq.addEventListener('change', modeChange);
      else if (mq.addListener) mq.addListener(modeChange);
    });
    setMode();
    paint();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
