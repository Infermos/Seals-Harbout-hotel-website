/* Seals Harbor Hotel - splash screen (once per visit, ~1.2s, skippable, no libraries) */
(function () {
  var root = document.documentElement, KEY = 'sh-splash';
  try { if (sessionStorage.getItem(KEY) || location.hash) return; sessionStorage.setItem(KEY, '1'); } catch (e) {}
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var lg = (root.lang || 'en').slice(0, 2).toLowerCase();
  var SUB = { en: 'Weligama · Sri Lanka', de: 'Weligama · Sri Lanka', fr: 'Weligama · Sri Lanka', ru: 'Велигама · Шри-Ланка', zh: '韦利格默 · 斯里兰卡' };
  var HINT = { en: 'Tap to skip', de: 'Zum Überspringen tippen', fr: 'Touchez pour passer', ru: 'Нажмите, чтобы пропустить', zh: '点击跳过' };
  var NAME = 'Seals Harbor Hotel';

  var css = 'html.sp-on,html.sp-active{overflow:hidden}html.sp-on::before{content:"";position:fixed;inset:0;background:#0a1f44;z-index:2147482400}' +
    '#sp{position:fixed;inset:0;z-index:2147482500;display:grid;place-items:center;overflow:hidden;color:#fff;cursor:pointer;background:radial-gradient(640px 420px at var(--mx,50%) var(--my,46%),rgba(47,123,192,.38),transparent 70%),#0a1f44;will-change:transform;transition:transform .85s cubic-bezier(.77,0,.18,1) .12s,border-radius .85s cubic-bezier(.77,0,.18,1) .12s}' +
    '#sp.sp-out{transform:translate3d(0,-101%,0);border-radius:0 0 50% 50%/0 0 14vh 14vh}' +
    '#sp .sp-box{position:relative;text-align:center;padding:0 20px;transform:translate3d(calc(var(--px,0)*-14px),calc(var(--py,0)*-10px),0);transition:opacity .3s,scale .45s cubic-bezier(.4,0,.2,1)}' +
    '#sp.sp-out .sp-box{opacity:0;scale:.92}' +
    '#sp .sp-logo{position:relative;width:104px;height:104px;margin:0 auto 26px;animation:sp-pop .7s cubic-bezier(.2,.9,.3,1.3) both}' +
    '#sp .sp-logo img{display:block;width:100%;height:100%;border-radius:50%;object-fit:cover;background:#fff;box-shadow:0 10px 36px rgba(0,0,0,.35);transition:scale .3s cubic-bezier(.2,.9,.3,1.4)}' +
    '#sp:hover .sp-logo img{scale:1.07}' +
    '#sp .sp-ring{position:absolute;left:-12px;top:-12px;width:128px;height:128px;transform:rotate(-90deg)}' +
    '#sp .sp-ring circle{fill:none;stroke-width:2.5}#sp .sp-ring .a{stroke:rgba(255,255,255,.14)}#sp .sp-ring .b{stroke:#e3b15b;stroke-linecap:round}' +
    '#sp h1{margin:0;font:800 clamp(1.7rem,6vw,2.7rem)/1.1 "Segoe UI",system-ui,sans-serif;letter-spacing:-.01em;color:#fff}' +
    '#sp h1 span{display:inline-block;opacity:0;transform:translateY(16px);animation:sp-up .55s cubic-bezier(.2,.8,.2,1) forwards;animation-delay:calc(var(--i)*26ms + 140ms)}' +
    '#sp .sp-sub{margin-top:12px;font-size:.78rem;font-weight:700;letter-spacing:.28em;text-transform:uppercase;color:#e3b15b;opacity:0;animation:sp-fade .6s ease .75s forwards}' +
    '#sp .sp-pct{margin-top:22px;font:600 .8rem/1 "Segoe UI",system-ui,sans-serif;letter-spacing:.14em;color:rgba(255,255,255,.55);font-variant-numeric:tabular-nums;opacity:0;animation:sp-fade .5s ease .5s forwards}' +
    '#sp .sp-wave{position:absolute;left:0;bottom:0;width:200%;height:90px;opacity:.5;animation:sp-wave 7s linear infinite}#sp .sp-wave.w2{opacity:.28;height:70px;animation-duration:11s;animation-direction:reverse}' +
    '#sp .sp-deco{position:absolute;pointer-events:none;filter:brightness(0) invert(1);opacity:.1;translate:calc(var(--px,0)*34px) calc(var(--py,0)*24px)}' +
    '#sp .sp-palm{left:6%;bottom:12%;width:clamp(90px,14vw,180px)}#sp .sp-sun{right:8%;top:10%;width:clamp(60px,9vw,110px)}' +
    '#sp .sp-hint{position:absolute;left:0;right:0;bottom:20px;text-align:center;font-size:.78rem;letter-spacing:.08em;color:rgba(255,255,255,.5);opacity:0;animation:sp-fade .6s ease 1s forwards}' +
    '@keyframes sp-up{to{opacity:1;transform:none}}@keyframes sp-fade{to{opacity:1}}@keyframes sp-pop{from{opacity:0;transform:scale(.6)}to{opacity:1;transform:none}}@keyframes sp-wave{to{transform:translateX(-50%)}}' +
    '@keyframes sp-fail{to{visibility:hidden;pointer-events:none}}#sp{animation:sp-fail 0s 5s forwards}';
  var st = document.createElement('style'); st.textContent = css; (document.head || root).appendChild(st);
  root.classList.add('sp-on');

  var C = 2 * Math.PI * 59, ov, ring, pct, t0 = Date.now(), loaded = document.readyState === 'complete', done = false, shown = 0;
  var wave = function (c) { return '<svg class="sp-wave ' + c + '" viewBox="0 0 1200 90" preserveAspectRatio="none" aria-hidden="true"><path fill="#2f7bc0" d="M0 45c100 0 100-30 200-30s100 30 200 30 100-30 200-30 100 30 200 30 100-30 200-30 100 30 200 30V90H0z"/></svg>'; };

  function build() {
    if (ov || !document.body) return;
    ov = document.createElement('div'); ov.id = 'sp'; ov.setAttribute('role', 'status'); ov.setAttribute('aria-label', 'Loading');
    var letters = NAME.split('').map(function (ch, i) { return '<span style="--i:' + i + '">' + (ch === ' ' ? '&nbsp;' : ch) + '</span>'; }).join('');
    ov.innerHTML = '<img class="sp-deco sp-palm" src="deco/deco-palm.webp" alt="" decoding="async"><img class="sp-deco sp-sun" src="deco/deco-sun.webp" alt="" decoding="async">' +
      wave('') + wave('w2') +
      '<div class="sp-box"><div class="sp-logo"><svg class="sp-ring" viewBox="0 0 128 128" aria-hidden="true"><circle class="a" cx="64" cy="64" r="59"/><circle class="b" cx="64" cy="64" r="59" stroke-dasharray="' + C.toFixed(1) + '" stroke-dashoffset="' + C.toFixed(1) + '"/></svg><img src="save_icon.jpg" alt="" width="104" height="104"></div>' +
      '<h1 aria-label="' + NAME + '">' + letters + '</h1><div class="sp-sub">' + (SUB[lg] || SUB.en) + '</div><div class="sp-pct">0%</div></div>' +
      '<div class="sp-hint">' + (HINT[lg] || HINT.en) + '</div>';
    document.body.appendChild(ov);
    ring = ov.querySelector('.sp-ring .b'); pct = ov.querySelector('.sp-pct');
    root.classList.remove('sp-on'); root.classList.add('sp-active');
    ov.addEventListener('pointermove', function (e) {
      var x = e.clientX / window.innerWidth, y = e.clientY / window.innerHeight;
      ov.style.setProperty('--mx', (x * 100).toFixed(1) + '%'); ov.style.setProperty('--my', (y * 100).toFixed(1) + '%');
      ov.style.setProperty('--px', (x - .5).toFixed(3)); ov.style.setProperty('--py', (y - .5).toFixed(3));
    }, { passive: true });
    ov.addEventListener('click', finish);
    ['keydown', 'wheel', 'touchmove'].forEach(function (ev) { window.addEventListener(ev, finish, { passive: true, once: true }); });
    requestAnimationFrame(frame);
  }
  function frame() {
    if (done) return;
    var el = Date.now() - t0, target = loaded && el >= 1100 ? 1 : Math.min(.9, el / 1500 * .9);
    shown += (target - shown) * (target === 1 ? .35 : .12);
    if (target === 1 && shown > .985) shown = 1;
    ring.style.strokeDashoffset = (C * (1 - shown)).toFixed(1); pct.textContent = Math.round(shown * 100) + '%';
    if (shown === 1 || el > 2800) { setTimeout(finish, 180); done = true; return; }
    requestAnimationFrame(frame);
  }
  function finish() {
    if (!ov || ov.classList.contains('sp-out')) return;
    done = true; ov.classList.add('sp-out'); root.classList.remove('sp-active');
    setTimeout(function () { if (ov && ov.parentNode) ov.parentNode.removeChild(ov); }, 1200);
  }
  window.addEventListener('load', function () { loaded = true; });

  if (document.body) build();
  else { var mo = new MutationObserver(function () { if (document.body) { mo.disconnect(); build(); } }); mo.observe(root, { childList: true }); }
  setTimeout(function () { root.classList.remove('sp-on', 'sp-active'); }, 6000);
})();
