/* Jay Lee — author site
   language switching, header state, scroll reveal */
(function () {
  'use strict';

  var root = document.documentElement;
  // Pages may carry their own per-language title/description in <html data-title-ko="…">.
  // index.html has none and falls back to the site defaults below.
  var TITLES = {
    ko: root.getAttribute('data-title-ko') || 'Jay Lee — 작가, 소설가',
    en: root.getAttribute('data-title-en') || 'Jay Lee — Author & Novelist'
  };
  var DESCS = {
    ko: root.getAttribute('data-desc-ko') || 'Jay Lee의 공식 홈페이지. 물류 5,000년사 『욕망의 경로』(The Path of Desire), 36계 해설 『삼십육계』, 장편 SF 『2밀리미터의 심연』, 『피클에게 말을 거는 법』의 영문·일본어판과 에세이·영상 채널을 한곳에 모았습니다.',
    en: root.getAttribute('data-desc-en') || 'The official site of Jay Lee — author and novelist. Books, essays and serials: The Path of Desire, The Thirty-Six Stratagems, 2 Millimeters of the Abyss and How to Talk to Pickle.'
  };

  // Japanese and Chinese pages carry their own fixed language: leave their
  // title, description and markup alone and only run the scroll reveal.
  var PAGE_LANG = root.getAttribute('lang') || 'ko';
  var SWITCHABLE = (PAGE_LANG === 'ko' || PAGE_LANG === 'en') && !root.hasAttribute('data-fixed-lang');

  function applyLang(lang, remember) {
    if (lang !== 'en') lang = 'ko';
    root.setAttribute('data-lang', lang);
    root.setAttribute('lang', lang);
    document.title = TITLES[lang];
    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', DESCS[lang]);
    var buttons = document.querySelectorAll('[data-set-lang]');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute('aria-pressed', buttons[i].getAttribute('data-set-lang') === lang ? 'true' : 'false');
    }
    // The embedded 3D story-universe map follows the page language.
    var frame = document.getElementById('universe-frame');
    if (frame) {
      var want = 'graph/?lang=' + lang;
      if (frame.getAttribute('src') !== want) frame.setAttribute('src', want);
    }
    if (remember !== false) {
      try { localStorage.setItem('jl-lang', lang); } catch (e) {}
    }
  }

  // initialise from whatever the head script decided
  if (SWITCHABLE) {
    applyLang(root.getAttribute('data-lang') || 'ko', false);

    document.addEventListener('click', function (ev) {
      var btn = ev.target.closest ? ev.target.closest('[data-set-lang]') : null;
      if (!btn) return;
      ev.preventDefault();
      applyLang(btn.getAttribute('data-set-lang'), true);
    });
  }

  // Language links (Japanese / Traditional Chinese) for the KO-EN pages:
  // the pages themselves stay as they are, the two extra buttons are added here.
  function siteRoot() {
    var dir = location.pathname.replace(/[^/]*$/, '');
    var depth = dir.split('/').filter(function (x) { return x.length > 0; }).length;
    var up = '';
    for (var i = 0; i < depth; i++) up += '../';
    return up;
  }

  if (SWITCHABLE) {
    var langBox = document.querySelector('.lang');
    if (langBox && !langBox.querySelector('a[href$="ja/"]')) {
      var base = siteRoot();
      var extra = [
        { href: base + 'ja/', text: '日本語', lang: 'ja' },
        { href: base + 'zh-hant/', text: '中文', lang: 'zh-Hant' }
      ];
      for (var k = 0; k < extra.length; k++) {
        var a = document.createElement('a');
        a.href = extra[k].href;
        a.textContent = extra[k].text;
        a.setAttribute('lang', extra[k].lang);
        a.setAttribute('hreflang', extra[k].lang);
        langBox.appendChild(a);
      }
      var css = document.createElement('link');
      css.rel = 'stylesheet';
      css.href = base + 'lang.css?v=1';
      document.head.appendChild(css);
    }
  }

  // header shadow on scroll
  var header = document.querySelector('.site-header');
  var onScroll = function () {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 12);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // scroll reveal
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    for (var i = 0; i < items.length; i++) io.observe(items[i]);
  } else {
    for (var j = 0; j < items.length; j++) items[j].classList.add('is-in');
  }
})();
