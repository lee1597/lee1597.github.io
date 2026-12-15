/* Jay Lee — author site
   language switching, header state, scroll reveal */
(function () {
  'use strict';

  var root = document.documentElement;
  var TITLES = {
    ko: 'Jay Lee · 이영재 — 물류학 박사, 소설가',
    en: 'Jay Lee · 이영재 — Logistics Scholar & Novelist'
  };
  var DESCS = {
    ko: '이영재(Jay Lee)의 공식 홈페이지. 물류 5,000년사 『욕망의 경로』, 36계 해설 『삼십육계』, 장편 SF 『2밀리미터의 심연』, 웹소설과 영상 채널을 한곳에 모았습니다.',
    en: 'The official site of Jay Lee (이영재) — logistics scholar and novelist. Books, essays and serials: The Thirty-Six Stratagems, 2 Millimeters of the Abyss, The Path of Desire.'
  };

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
    if (remember !== false) {
      try { localStorage.setItem('jl-lang', lang); } catch (e) {}
    }
  }

  // initialise from whatever the head script decided
  applyLang(root.getAttribute('data-lang') || 'ko', false);

  document.addEventListener('click', function (ev) {
    var btn = ev.target.closest ? ev.target.closest('[data-set-lang]') : null;
    if (!btn) return;
    ev.preventDefault();
    applyLang(btn.getAttribute('data-set-lang'), true);
  });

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
