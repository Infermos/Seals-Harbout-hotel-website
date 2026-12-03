/* Seals Harbor Hotel - cookie / embedded-content consent (no libraries) */
(function () {
  var KEY = 'sh-consent', root = document.documentElement, mem = null;
  var L = {
    en: { t: 'Your privacy choices', p: "We don't use advertising or tracking cookies. To show our guest reviews (Elfsight / Google) and the map (Google Maps) we need to load content from those providers, which may set cookies and receive your IP address. Allow it?", a: 'Allow embeds', e: 'Essential only', pp: 'Privacy Policy', rv: 'Guest reviews are shown by Elfsight (Google). Loading them shares your IP address with those providers.', mp: 'The map is provided by Google Maps. Loading it shares your IP address with Google.', ld: 'Load content' },
    de: { t: 'Ihre Datenschutz-Einstellungen', p: 'Wir verwenden keine Werbe- oder Tracking-Cookies. Um Gästebewertungen (Elfsight / Google) und die Karte (Google Maps) anzuzeigen, müssen Inhalte dieser Anbieter geladen werden, die Cookies setzen und Ihre IP-Adresse erhalten können. Erlauben?', a: 'Einbettungen erlauben', e: 'Nur notwendige', pp: 'Datenschutzerklärung', rv: 'Gästebewertungen werden von Elfsight (Google) angezeigt. Beim Laden wird Ihre IP-Adresse an diese Anbieter übermittelt.', mp: 'Die Karte wird von Google Maps bereitgestellt. Beim Laden wird Ihre IP-Adresse an Google übermittelt.', ld: 'Inhalt laden' },
    fr: { t: 'Vos choix de confidentialité', p: "Nous n'utilisons pas de cookies publicitaires ni de suivi. Pour afficher les avis des clients (Elfsight / Google) et la carte (Google Maps), nous devons charger du contenu de ces fournisseurs, qui peuvent déposer des cookies et recevoir votre adresse IP. Autoriser ?", a: 'Autoriser les contenus intégrés', e: 'Essentiel uniquement', pp: 'Politique de confidentialité', rv: 'Les avis des clients sont affichés par Elfsight (Google). Les charger transmet votre adresse IP à ces fournisseurs.', mp: 'La carte est fournie par Google Maps. La charger transmet votre adresse IP à Google.', ld: 'Charger le contenu' },
    ru: { t: 'Настройки конфиденциальности', p: 'Мы не используем рекламные и отслеживающие cookie. Чтобы показать отзывы гостей (Elfsight / Google) и карту (Google Maps), нужно загрузить содержимое этих сервисов: они могут устанавливать cookie и получать ваш IP-адрес. Разрешить?', a: 'Разрешить', e: 'Только необходимые', pp: 'Политика конфиденциальности', rv: 'Отзывы гостей показывает Elfsight (Google). При загрузке ваш IP-адрес передаётся этим сервисам.', mp: 'Карта предоставлена Google Maps. При загрузке ваш IP-адрес передаётся Google.', ld: 'Загрузить' },
    zh: { t: '您的隐私选择', p: '我们不使用广告或跟踪类 Cookie。为显示住客评价（Elfsight / Google）和地图（Google 地图），需要从这些服务商加载内容，它们可能设置 Cookie 并获取您的 IP 地址。是否允许？', a: '允许嵌入内容', e: '仅必要项', pp: '隐私政策', rv: '住客评价由 Elfsight（Google）提供。加载时会向这些服务商发送您的 IP 地址。', mp: '地图由 Google 地图提供。加载时会向 Google 发送您的 IP 地址。', ld: '加载内容' }
  };
  var lg = (document.documentElement.lang || 'en').slice(0, 2).toLowerCase();
  var T = L[lg] || L.en;

  function get() { try { return localStorage.getItem(KEY); } catch (e) { return mem; } }
  function set(v) { mem = v; try { localStorage.setItem(KEY, v); } catch (e) {} }
  var gated = [].slice.call(document.querySelectorAll('[data-consent="embeds"]'));

  function load() {
    root.classList.add('consent-embeds');
    gated.forEach(function (el) {
      if (el.getAttribute('data-loaded')) return;
      el.setAttribute('data-loaded', '1');
      if (el.tagName === 'SCRIPT') { var s = document.createElement('script'); s.src = el.getAttribute('data-src'); s.async = true; document.head.appendChild(s); }
      else if (el.tagName === 'IFRAME') { el.src = el.getAttribute('data-src'); }
    });
    [].forEach.call(document.querySelectorAll('.consent-ph'), function (n) { n.parentNode.removeChild(n); });
  }
  function placeholders() {
    gated.forEach(function (el) {
      if (el.getAttribute('data-loaded')) return;
      var prev = el.previousElementSibling;
      if (prev && prev.classList.contains('consent-ph')) return;
      var ph = document.createElement('div'); ph.className = 'consent-ph';
      var p = document.createElement('p'); p.textContent = el.tagName === 'IFRAME' ? T.mp : T.rv;
      var b = document.createElement('button'); b.type = 'button'; b.textContent = T.ld;
      b.addEventListener('click', function () { set('1'); load(); hide(); });
      ph.appendChild(p); ph.appendChild(b); el.parentNode.insertBefore(ph, el);
    });
  }

  var bar = null;
  function hide() { if (bar) { bar.classList.remove('is-open'); } }
  function show() {
    if (!bar) {
      bar = document.createElement('div'); bar.className = 'consent'; bar.setAttribute('role', 'dialog'); bar.setAttribute('aria-labelledby', 'consent-t');
      bar.innerHTML = '<h2 id="consent-t"></h2><p></p><div class="consent__row"><button type="button" class="consent__no"></button><button type="button" class="consent__yes"></button></div><a class="consent__link" href="privacy.html"></a>';
      bar.querySelector('h2').textContent = T.t; bar.querySelector('p').textContent = T.p;
      bar.querySelector('.consent__yes').textContent = T.a; bar.querySelector('.consent__no').textContent = T.e;
      bar.querySelector('.consent__link').textContent = T.pp;
      bar.querySelector('.consent__yes').addEventListener('click', function () { set('1'); load(); hide(); });
      bar.querySelector('.consent__no').addEventListener('click', function () {
        var was = get(); set('0'); hide();
        if (was === '1') location.reload(); else placeholders();
      });
      document.body.appendChild(bar);
    }
    requestAnimationFrame(function () { bar.classList.add('is-open'); });
  }

  document.addEventListener('click', function (e) {
    var s = e.target.closest && e.target.closest('[data-cookie-settings]');
    if (s) { e.preventDefault(); show(); }
  });

  var v = get();
  if (v === '1') load(); else placeholders();
  if (v === null) show();
})();
