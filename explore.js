(function () {
  var track = document.querySelector('.explore-grid');
  if (!track) return;
  var cards = track.querySelectorAll('.explore-card');
  var nav = document.createElement('div');
  nav.className = 'explore-nav';
  nav.innerHTML = '<button type="button" class="ex-prev" aria-label="Previous"><i class="fa-solid fa-arrow-left" aria-hidden="true"></i></button><div class="explore-dots" aria-hidden="true"></div><button type="button" class="ex-next" aria-label="Next"><i class="fa-solid fa-arrow-right" aria-hidden="true"></i></button>';
  track.parentNode.appendChild(nav);
  var prev = nav.querySelector('.ex-prev'), next = nav.querySelector('.ex-next'), dots = nav.querySelector('.explore-dots');
  cards.forEach(function () { dots.appendChild(document.createElement('span')); });
  var dotEls = dots.children;

  function step() { return cards[0].getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || 24); }
  function maxScroll() { return track.scrollWidth - track.clientWidth; }
  function update() {
    var i = Math.round(track.scrollLeft / step());
    if (track.scrollLeft >= maxScroll() - 4) i = cards.length - 1;
    for (var k = 0; k < dotEls.length; k++) dotEls[k].classList.toggle('is-active', k === i);
    prev.disabled = track.scrollLeft <= 4;
    next.disabled = track.scrollLeft >= maxScroll() - 4;
  }
  function go(dir) { track.scrollBy({ left: dir * step(), behavior: 'smooth' }); }
  prev.addEventListener('click', function () { go(-1); });
  next.addEventListener('click', function () { go(1); });
  track.addEventListener('scroll', function () { window.requestAnimationFrame(update); }, { passive: true });
  window.addEventListener('resize', update);
  update();

  var paused = false, resumeAt = 0;
  function onScreen() { var r = track.getBoundingClientRect(); return r.bottom > 0 && r.top < (window.innerHeight || 800); }
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function hold(ms) { resumeAt = Date.now() + ms; }
  track.addEventListener('mouseenter', function () { paused = true; });
  track.addEventListener('mouseleave', function () { paused = false; hold(1500); });
  track.addEventListener('focusin', function () { paused = true; });
  track.addEventListener('focusout', function () { paused = false; hold(1500); });
  track.addEventListener('touchstart', function () { hold(5000); }, { passive: true });
  prev.addEventListener('click', function () { hold(5000); });
  next.addEventListener('click', function () { hold(5000); });
  if (!reduce) {
    setInterval(function () {
      if (paused || !onScreen() || Date.now() < resumeAt || document.hidden) return;
      if (track.scrollLeft >= maxScroll() - 4) track.scrollTo({ left: 0, behavior: 'smooth' }); else go(1);
    }, 3500);
  }
})();
