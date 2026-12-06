/* eitago.jp 再設計 — 動きと補助操作。
   このファイルがなくても、全ページの内容と移動は成り立つ（装飾と補助のみ）。 */
(function () {
  'use strict';
  var root = document.documentElement;
  root.classList.remove('no-js');
  root.classList.add('js');

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $all = function (sel, el) { return Array.prototype.slice.call((el || document).querySelectorAll(sel)); };

  /* 1. 画面に入った面を順に出す。同じ親の中では少しずつ遅らせる */
  var reveals = $all('[data-reveal]');
  if (reduce || !('IntersectionObserver' in window)) {
    reveals.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      var batch = entries.filter(function (e) { return e.isIntersecting; });
      batch.forEach(function (e, i) {
        e.target.style.transitionDelay = Math.min(i * 70, 280) + 'ms';
        e.target.classList.add('in');
        io.unobserve(e.target);
        setTimeout(function () { e.target.style.transitionDelay = ''; }, 1400);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
    /* 念のため：3秒たっても出ていない面は表示する */
    window.addEventListener('load', function () {
      setTimeout(function () {
        reveals.forEach(function (el) {
          var r = el.getBoundingClientRect();
          if (r.top < window.innerHeight && r.bottom > 0) el.classList.add('in');
        });
      }, 3000);
    });
  }

  /* 2. ガラスの縁の光をポインタに追従させる（マウス・ペンのみ） */
  if (!reduce && window.matchMedia('(hover: hover)').matches) {
    $all('[data-glass]').forEach(function (el) {
      el.addEventListener('pointermove', function (ev) {
        var r = el.getBoundingClientRect();
        el.style.setProperty('--mx', (ev.clientX - r.left) + 'px');
        el.style.setProperty('--my', (ev.clientY - r.top) + 'px');
        el.classList.add('is-lit');
      });
      el.addEventListener('pointerleave', function () {
        el.classList.remove('is-lit');
        el.style.removeProperty('--mx');
        el.style.removeProperty('--my');
      });
    });
  }

  /* 3. 作品詳細：章の現在地を示す */
  var secnav = document.querySelector('.secnav');
  if (secnav) {
    var links = $all('a[href^="#"]', secnav);
    var strip = secnav.querySelector('ul');
    var byId = {};
    links.forEach(function (a) { byId[a.getAttribute('href').slice(1)] = a; });
    var setCurrent = function (id) {
      links.forEach(function (a) { a.removeAttribute('aria-current'); });
      var a = id && byId[id];
      if (!a) { strip.scrollTo({ left: 0 }); return; }
      a.setAttribute('aria-current', 'true');
      var left = a.offsetLeft - (strip.clientWidth - a.offsetWidth) / 2;
      strip.scrollTo({ left: Math.max(0, left), behavior: reduce ? 'auto' : 'smooth' });
    };
    var targets = Object.keys(byId).map(function (id) { return document.getElementById(id); }).filter(Boolean);
    var current = null, ticking = false;
    var update = function () {
      ticking = false;
      var line = window.innerHeight * 0.42, found = null;
      targets.forEach(function (t) { if (t.getBoundingClientRect().top <= line) found = t.id; });
      if (found !== current) { current = found; setCurrent(found); }
    };
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
    }, { passive: true });
    update();
  }

  /* 4. 作品詳細：詳しい設計をまとめて開く／閉じる */
  var toggleAll = document.querySelector('[data-toggle-all]');
  if (toggleAll) {
    var mores = $all('details.more');
    var sync = function () {
      var allOpen = mores.every(function (d) { return d.open; });
      toggleAll.setAttribute('aria-pressed', allOpen ? 'true' : 'false');
      toggleAll.querySelector('span').textContent = allOpen ? '詳しい設計をすべて閉じる' : '詳しい設計をすべて開く';
    };
    toggleAll.addEventListener('click', function () {
      var open = !mores.every(function (d) { return d.open; });
      mores.forEach(function (d) { d.open = open; });
      sync();
    });
    mores.forEach(function (d) { d.addEventListener('toggle', sync); });
    sync();
  }

  /* 5. お問い合わせ：メールアドレスをコピー */
  $all('[data-copy]').forEach(function (btn) {
    var msg = document.querySelector('[data-copy-msg]');
    btn.addEventListener('click', function () {
      var text = btn.getAttribute('data-copy');
      var done = function (ok) {
        if (msg) msg.textContent = ok ? 'メールアドレスをコピーしました' : 'コピーできませんでした。アドレスを選択してコピーしてください';
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(false); });
      } else { done(false); }
    });
  });
})();
