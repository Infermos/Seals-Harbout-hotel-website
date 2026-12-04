/* Seals Harbor Hotel - splash screen (once per visit, ~1.2s, skippable, no libraries) */
(function () {
  var root = document.documentElement, KEY = 'sh-splash';
  try { if (sessionStorage.getItem(KEY) || location.hash) return; sessionStorage.setItem(KEY, '1'); } catch (e) {}
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var lg = (root.lang || 'en').slice(0, 2).toLowerCase();
  var SUB = { en: 'Weligama · Sri Lanka', de: 'Weligama · Sri Lanka', fr: 'Weligama · Sri Lanka', ru: 'Велигама · Шри-Ланка', zh: '韦利格默 · 斯里兰卡' };
  var HINT = { en: 'Tap to skip', de: 'Zum Überspringen tippen', fr: 'Touchez pour passer', ru: 'Нажмите, чтобы пропустить', zh: '点击跳过' };
  var NAME = 'Seals Harbor Hotel';

  var css = 'html.sp-on,html.sp-active{overflow:hidden}html.sp-on::before{content:"";position:fixed;inset:0;background:#fff;z-index:2147482400}' +
    '#sp{position:fixed;inset:0;z-index:2147482500;display:grid;place-items:center;overflow:hidden;color:#0a1f44;cursor:pointer;background:radial-gradient(620px 420px at var(--mx,50%) var(--my,46%),rgba(227,177,91,.17),transparent 70%),#fff;will-change:transform;transition:transform .85s cubic-bezier(.77,0,.18,1) .12s,border-radius .85s cubic-bezier(.77,0,.18,1) .12s,box-shadow .85s ease}' +
    '#sp.sp-out{transform:translate3d(0,-101%,0);border-radius:0 0 50% 50%/0 0 14vh 14vh;box-shadow:0 30px 60px rgba(10,31,68,.18)}' +
    '#sp .sp-box{position:relative;text-align:center;padding:0 20px;transform:translate3d(calc(var(--px,0)*-12px),calc(var(--py,0)*-8px),0);transition:opacity .3s,scale .45s cubic-bezier(.4,0,.2,1)}' +
    '#sp.sp-out .sp-box{opacity:0;scale:.94}' +
    '#sp .sp-logo{position:relative;width:104px;height:104px;margin:0 auto 28px;animation:sp-pop .7s cubic-bezier(.2,.9,.3,1.3) both}' +
    '#sp .sp-logo img{display:block;width:100%;height:100%;border-radius:50%;object-fit:cover;background:#fff;box-shadow:0 0 0 1px rgba(10,31,68,.08),0 12px 34px rgba(10,31,68,.14);transition:scale .3s cubic-bezier(.2,.9,.3,1.4)}' +
    '#sp:hover .sp-logo img{scale:1.06}' +
    '#sp .sp-ring{position:absolute;left:-12px;top:-12px;width:128px;height:128px;transform:rotate(-90deg)}' +
    '#sp .sp-ring circle{fill:none;stroke-width:2}#sp .sp-ring .a{stroke:rgba(10,31,68,.08)}#sp .sp-ring .b{stroke:#c9973f;stroke-linecap:round}' +
    '#sp h1{margin:0;font:600 clamp(1.6rem,5.4vw,2.4rem)/1.15 "Segoe UI",system-ui,sans-serif;letter-spacing:.02em;color:#0a1f44}' +
    '#sp h1 span{display:inline-block;opacity:0;transform:translateY(14px);animation:sp-up .55s cubic-bezier(.2,.8,.2,1) forwards;animation-delay:calc(var(--i)*26ms + 140ms)}' +
    '#sp .sp-rule{width:44px;height:2px;margin:16px auto 14px;background:#c9973f;transform:scaleX(0);animation:sp-rule .6s cubic-bezier(.2,.8,.2,1) .7s forwards}' +
    '#sp .sp-sub{font-size:.74rem;font-weight:600;letter-spacing:.3em;text-transform:uppercase;color:#7a6a4a;opacity:0;animation:sp-fade .6s ease .8s forwards}' +
    '#sp .sp-pct{margin-top:20px;font:500 .74rem/1 "Segoe UI",system-ui,sans-serif;letter-spacing:.14em;color:rgba(10,31,68,.4);font-variant-numeric:tabular-nums;opacity:0;animation:sp-fade .5s ease .5s forwards}' +
    '#sp .sp-bar{position:absolute;left:0;right:0;bottom:0;height:3px;background:rgba(10,31,68,.06)}#sp .sp-bar i{display:block;height:100%;width:0;background:linear-gradient(90deg,#c9973f,#e3b15b)}' +
    '#sp .sp-deco{position:absolute;pointer-events:none;opacity:.16;translate:calc(var(--px,0)*30px) calc(var(--py,0)*22px)}' +
    '#sp .sp-palm{left:7%;bottom:9%;width:clamp(90px,13vw,170px)}#sp .sp-sun{right:8%;top:10%;width:clamp(56px,8vw,100px)}' +
    '#sp .sp-hint{position:absolute;left:0;right:0;bottom:22px;text-align:center;font-size:.76rem;letter-spacing:.08em;color:rgba(10,31,68,.38);opacity:0;animation:sp-fade .6s ease 1s forwards}' +
    '@keyframes sp-up{to{opacity:1;transform:none}}@keyframes sp-fade{to{opacity:1}}@keyframes sp-pop{from{opacity:0;transform:scale(.7)}to{opacity:1;transform:none}}@keyframes sp-rule{to{transform:scaleX(1)}}' +
    '@keyframes sp-fail{to{visibility:hidden;pointer-events:none}}#sp{animation:sp-fail 0s 5s forwards}';
  var st = document.createElement('style'); st.textContent = css; (document.head || root).appendChild(st);
  root.classList.add('sp-on');

  var C = 2 * Math.PI * 59, ov, ring, pct, bar, t0 = Date.now(), loaded = document.readyState === 'complete', done = false, shown = 0;
  var wave = function (c) { return '<svg class="sp-wave ' + c + '" viewBox="0 0 1200 90" preserveAspectRatio="none" aria-hidden="true"><path fill="#2f7bc0" d="M0 45c100 0 100-30 200-30s100 30 200 30 100-30 200-30 100 30 200 30 100-30 200-30 100 30 200 30V90H0z"/></svg>'; };

  function build() {
    if (ov || !document.body) return;
    ov = document.createElement('div'); ov.id = 'sp'; ov.setAttribute('role', 'status'); ov.setAttribute('aria-label', 'Loading');
    var letters = NAME.split('').map(function (ch, i) { return '<span style="--i:' + i + '">' + (ch === ' ' ? '&nbsp;' : ch) + '</span>'; }).join('');
    ov.innerHTML = '<img class="sp-deco sp-palm" src="deco/deco-palm.webp" alt="" decoding="async"><img class="sp-deco sp-sun" src="deco/deco-sun.webp" alt="" decoding="async">' +
      '<div class="sp-box"><div class="sp-logo"><svg class="sp-ring" viewBox="0 0 128 128" aria-hidden="true"><circle class="a" cx="64" cy="64" r="59"/><circle class="b" cx="64" cy="64" r="59" stroke-dasharray="' + C.toFixed(1) + '" stroke-dashoffset="' + C.toFixed(1) + '"/></svg><img src="save_icon.jpg" alt="" width="104" height="104"></div>' +
      '<h1 aria-label="' + NAME + '">' + letters + '</h1><div class="sp-rule"></div><div class="sp-sub">' + (SUB[lg] || SUB.en) + '</div><div class="sp-pct">0%</div></div>' +
      '<div class="sp-bar"><i></i></div><div class="sp-hint">' + (HINT[lg] || HINT.en) + '</div>';
    document.body.appendChild(ov);
    bar = ov.querySelector('.sp-bar i'); ring = ov.querySelector('.sp-ring .b'); pct = ov.querySelector('.sp-pct');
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
    ring.style.strokeDashoffset = (C * (1 - shown)).toFixed(1); bar.style.width = (shown * 100).toFixed(1) + '%'; pct.textContent = Math.round(shown * 100) + '%';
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
