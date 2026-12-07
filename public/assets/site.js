/* EitaGo 公式サイト — 軽量インタラクションと補助操作
   このファイルがなくても全ページの内容と移動は完全に成り立つ。 */
(function () {
  'use strict';
  var root = document.documentElement;
  root.classList.remove('no-js');
  root.classList.add('js');

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $all = function (sel, el) {
    return Array.prototype.slice.call((el || document).querySelectorAll(sel));
  };

  /* 1. 画面に入った面を滑らかに表示 */
  var reveals = $all('[data-reveal]');
  if (reduce || !('IntersectionObserver' in window)) {
    reveals.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      var batch = entries.filter(function (e) { return e.isIntersecting; });
      batch.forEach(function (e, i) {
        e.target.style.transitionDelay = Math.min(i * 60, 240) + 'ms';
        e.target.classList.add('in');
        io.unobserve(e.target);
        setTimeout(function () { e.target.style.transitionDelay = ''; }, 900);
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
    reveals.forEach(function (el) { io.observe(el); });
    window.addEventListener('load', function () {
      setTimeout(function () {
        reveals.forEach(function (el) {
          var r = el.getBoundingClientRect();
          if (r.top < window.innerHeight * 1.1 && r.bottom > 0) el.classList.add('in');
        });
      }, 1500);
    });
  }

  /* 2. ゲーム詳細：章の現在地を路線目次に連動表示 */
  var secnav = document.querySelector('.secnav');
  if (secnav) {
    var links = $all('a[href^="#"]', secnav);
    var strip = secnav.querySelector('ul');
    var byId = {};
    links.forEach(function (a) { byId[a.getAttribute('href').slice(1)] = a; });
    var setCurrent = function (id) {
      links.forEach(function (a) { a.removeAttribute('aria-current'); });
      var a = id && byId[id];
      if (!a) {
        if (strip) strip.scrollTo({ left: 0 });
        return;
      }
      a.setAttribute('aria-current', 'true');
      if (strip && strip.scrollWidth > strip.clientWidth) {
        var left = a.offsetLeft - (strip.clientWidth - a.offsetWidth) / 2;
        strip.scrollTo({ left: Math.max(0, left), behavior: reduce ? 'auto' : 'smooth' });
      }
    };
    var targets = Object.keys(byId).map(function (id) { return document.getElementById(id); }).filter(Boolean);
    var current = null, ticking = false;
    var update = function () {
      ticking = false;
      var line = window.innerHeight * 0.38, found = null;
      targets.forEach(function (t) { if (t.getBoundingClientRect().top <= line) found = t.id; });
      if (!found && targets.length) found = targets[0].id;
      if (found !== current) { current = found; setCurrent(found); }
    };
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
    }, { passive: true });
    update();
  }

  /* 3. ゲーム詳細：画面の見方（HUDピン ⇔ 説明カードの双方向ハイライト） */
  var hudPins = $all('[data-hud-pin]');
  var hudItems = $all('[data-hud-item]');
  if (hudPins.length && hudItems.length) {
    var activateHud = function (idx) {
      hudPins.forEach(function (p) { p.classList.toggle('is-active', p.getAttribute('data-hud-pin') === idx); });
      hudItems.forEach(function (it) { it.classList.toggle('is-active', it.getAttribute('data-hud-item') === idx); });
    };
    var clearHud = function () { activateHud(null); };
    hudPins.forEach(function (pin) {
      var idx = pin.getAttribute('data-hud-pin');
      pin.addEventListener('mouseenter', function () { activateHud(idx); });
      pin.addEventListener('mouseleave', clearHud);
      pin.addEventListener('click', function () {
        activateHud(idx);
        var card = document.querySelector('[data-hud-item="' + idx + '"]');
        if (card) card.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'nearest' });
      });
    });
    hudItems.forEach(function (item) {
      var idx = item.getAttribute('data-hud-item');
      item.addEventListener('mouseenter', function () { activateHud(idx); });
      item.addEventListener('mouseleave', clearHud);
    });
  }

  /* 4. お問い合わせ：メールアドレスをコピー */
  $all('[data-copy]').forEach(function (btn) {
    var msg = document.querySelector('[data-copy-msg]');
    btn.addEventListener('click', function () {
      var text = btn.getAttribute('data-copy');
      var done = function (ok) {
        if (msg) msg.textContent = ok ? 'メールアドレスをコピーしました' : 'コピーできませんでした。アドレスを選択してコピーしてください';
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(false); });
      } else {
        done(false);
      }
    });
  });
})();
