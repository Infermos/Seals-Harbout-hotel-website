/* Seals Harbor Hotel - light interaction layer (no libraries) */
(function () {
  var root = document.documentElement;
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  root.classList.add('fx');
  var vh = function () { return window.innerHeight || 800; };

  /* ---------- 1. illustrations on every page ---------- */
  function mk(n, cls) {
    var i = new Image();
    i.src = 'deco/deco-' + n + '.webp'; i.alt = ''; i.loading = 'lazy'; i.decoding = 'async';
    i.setAttribute('aria-hidden', 'true'); i.className = 'deco dx dx-' + n + ' ' + (cls || '');
    return i;
  }
  function host(sel, list) {
    var el = document.querySelector(sel);
    if (!el || el.querySelector('.dx')) return;
    if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
    list.forEach(function (p) { el.appendChild(mk(p[0], 'dx--corner dx-' + p[1] + (p[2] ? ' ' + p[2] : ''))); });
  }
  host('.room-header', [['palm', 'l'], ['sun', 'r']]);
  host('.rooms-booking', [['shell', 'l'], ['surf', 'r']]);
  host('.fac-intro', [['seal', 'l'], ['sun', 'r']]);
  host('.fac-cta', [['palm', 'l'], ['surf', 'r']]);
  host('.meetings-events-section', [['palm', 'l'], ['sun', 'r']]);

  var foot = document.querySelector('footer');
  if (foot && foot.querySelector('.footer-container') && !document.querySelector('.contact-strip') && !document.querySelector('.deco-band')) {
    var band = document.createElement('div');
    band.className = 'deco-band'; band.setAttribute('aria-hidden', 'true');
    ['palm', 'seal', 'sun', 'shell', 'surf'].forEach(function (n) {
      var w = document.createElement('span'); w.className = 'deco-band__slot deco-band__slot--' + n;
      w.appendChild(mk(n, 'dx--band')); band.appendChild(w);
    });
    foot.parentNode.insertBefore(band, foot);
  }

  /* ---------- 2. parallax + proximity sway ---------- */
  var DEPTH = { palm: .5, seal: .8, sun: 1.1, wave: .6, shell: .6, surf: .9 };
  var items = [], mx = 0, my = 0, px = -999, py = -999, dirty = true, rafId = 0;
  function collect() {
    items = [].slice.call(document.querySelectorAll('img.deco')).map(function (el) {
      var m = /deco-(\w+)\.webp/.exec(el.getAttribute('src') || '');
      var n = m ? m[1] : 'palm';
      el.setAttribute('data-n', n);
      return { el: el, d: DEPTH[n] || .6, ty: 0 };
    });
  }
  function tick() {
    rafId = 0; if (!dirty) return; dirty = false;
    var h = vh();
    items.forEach(function (it) {
      var r = it.el.getBoundingClientRect();
      if (r.bottom < -150 || r.top > h + 150) return;
      var cx = r.left + r.width / 2, cy = r.top + r.height / 2 - it.ty;
      var ty = (-my * 18 - (cy - h / 2) * .06) * it.d;
      var tx = -mx * 28 * it.d;
      it.ty = ty;
      it.el.style.setProperty('--tx', tx.toFixed(1) + 'px');
      it.el.style.setProperty('--ty', ty.toFixed(1) + 'px');
      var near = fine && Math.hypot(px - (cx + tx), py - (cy + ty)) < Math.max(80, r.width * .75);
      it.el.classList.toggle('is-near', near);
    });
  }
  function ask() { dirty = true; if (!rafId) rafId = requestAnimationFrame(tick); }
  if (!reduce) {
    collect();
    window.addEventListener('scroll', ask, { passive: true });
    window.addEventListener('resize', ask);
    window.addEventListener('load', function () { collect(); ask(); });
    if (fine) window.addEventListener('pointermove', function (e) {
      px = e.clientX; py = e.clientY; mx = px / window.innerWidth - .5; my = py / vh() - .5; ask();
    }, { passive: true });
    ask();
  }

  /* ---------- 3. custom cursor ---------- */
  if (fine && !reduce) {
    var dot = document.createElement('div'), ring = document.createElement('div');
    dot.className = 'fx-dot'; ring.className = 'fx-ring';
    document.body.appendChild(ring); document.body.appendChild(dot);
    root.classList.add('fx-cursor');
    var tx = 0, ty = 0, rx = 0, ry = 0, shown = false, running = false;
    var HOVER = 'a,button,[role="button"],label,select,summary,.explore-card,.gal-item,.room-card,.contact-item,.deco-band__slot,[onclick]';
    var TEXT = 'input:not([type=checkbox]):not([type=radio]):not([type=submit]),textarea,[contenteditable="true"]';
    function loop() {
      rx += (tx - rx) * .22; ry += (ty - ry) * .22;
      ring.style.transform = 'translate3d(' + rx.toFixed(1) + 'px,' + ry.toFixed(1) + 'px,0)';
      if (Math.abs(tx - rx) > .1 || Math.abs(ty - ry) > .1) requestAnimationFrame(loop); else running = false;
    }
    window.addEventListener('pointermove', function (e) {
      tx = e.clientX; ty = e.clientY;
      dot.style.transform = 'translate3d(' + tx + 'px,' + ty + 'px,0)';
      if (!shown) { shown = true; rx = tx; ry = ty; root.classList.add('fx-on'); }
      var t = e.target && e.target.closest ? e.target : null;
      root.classList.toggle('fx-hover', !!(t && t.closest(HOVER)));
      root.classList.toggle('fx-text', !!(t && t.closest(TEXT)));
      if (!running) { running = true; requestAnimationFrame(loop); }
    }, { passive: true });
    window.addEventListener('pointerdown', function () { root.classList.add('fx-down'); });
    window.addEventListener('pointerup', function () { root.classList.remove('fx-down'); });
    document.addEventListener('mouseleave', function () { root.classList.remove('fx-on'); shown = false; });
  }

  /* ---------- 4. card tilt + magnetic buttons ---------- */
  if (fine && !reduce) {
    document.addEventListener('pointermove', function (e) {
      var c = e.target.closest && e.target.closest('.explore-card,.contact-item');
      if (c) {
        var r = c.getBoundingClientRect();
        c.style.setProperty('--rx', ((.5 - (e.clientY - r.top) / r.height) * 7).toFixed(2) + 'deg');
        c.style.setProperty('--ry', (((e.clientX - r.left) / r.width - .5) * 7).toFixed(2) + 'deg');
      }
      var b = e.target.closest && e.target.closest('.book-now-pill,.more-reviews-btn,.newsletter-form button,.nav-pill');
      if (b) {
        var q = b.getBoundingClientRect();
        b.style.setProperty('--mgx', (((e.clientX - q.left) / q.width - .5) * 8).toFixed(1) + 'px');
        b.style.setProperty('--mgy', (((e.clientY - q.top) / q.height - .5) * 6).toFixed(1) + 'px');
      }
    }, { passive: true });
    document.addEventListener('pointerout', function (e) {
      var c = e.target.closest && e.target.closest('.explore-card,.contact-item,.book-now-pill,.more-reviews-btn,.newsletter-form button,.nav-pill');
      if (c && !c.contains(e.relatedTarget)) ['--rx', '--ry', '--mgx', '--mgy'].forEach(function (k) { c.style.removeProperty(k); });
    });
  }

  /* ---------- 5. quick reveal on scroll ---------- */
  if ('IntersectionObserver' in window && !reduce) {
    var targets = [].slice.call(document.querySelectorAll('.reviews__head,.reviews__widget,.reviews__more,.contact-item,.footer-brand,.footer-column,.footer-watermark'));
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('fx-in'); io.unobserve(x.target); } });
    }, { threshold: .12, rootMargin: '0px 0px -4% 0px' });
    targets.forEach(function (t, i) { t.classList.add('fx-r'); t.style.setProperty('--fxd', (i % 4) * 60 + 'ms'); io.observe(t); });
    setTimeout(function () { targets.forEach(function (t) { t.classList.add('fx-in'); }); }, 3500);
  }
})();
