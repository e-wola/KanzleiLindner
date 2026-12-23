(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches, base = (window.KL && window.KL.base) || '';
  var fine = window.matchMedia('(hover:hover) and (pointer:fine)').matches;

  /* header: always visible, solid after the hero */
  var hd = $('#hd'); function hs() { hd.classList.toggle('stuck', window.scrollY > 40); } hs(); window.addEventListener('scroll', hs, { passive: true });

  /* services carousel: arrows, drag, drag-cursor, active card */
  var car = $('#car');
  if (car) {
    var cards = $$('.h5-card', car), btns = $$('[data-car]'), drag = $('.h5-drag', car);
    var step = function () { return cards[0].getBoundingClientRect().width + 20; };
    var upd = function () { var m = car.scrollWidth - car.clientWidth - 2; btns.forEach(function (b) { b.disabled = +b.dataset.car < 0 ? car.scrollLeft <= 2 : car.scrollLeft >= m; }); };
    btns.forEach(function (b) { b.addEventListener('click', function () { car.scrollBy({ left: +b.dataset.car * step(), behavior: reduce ? 'auto' : 'smooth' }); }); });
    car.addEventListener('scroll', upd, { passive: true }); window.addEventListener('resize', upd); upd();
    car.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') { car.scrollBy({ left: step(), behavior: 'smooth' }); e.preventDefault(); } if (e.key === 'ArrowLeft') { car.scrollBy({ left: -step(), behavior: 'smooth' }); e.preventDefault(); } });
    var setOn = function (c) { cards.forEach(function (x) { x.classList.toggle('on', x === c); }); };
    cards.forEach(function (c) { c.addEventListener('mouseenter', function () { setOn(c); }); c.addEventListener('focusin', function () { setOn(c); }); });
    var down = false, sx = 0, sl = 0, moved = false;
    car.addEventListener('pointerdown', function (e) { if (e.pointerType !== 'mouse') return; down = true; moved = false; sx = e.clientX; sl = car.scrollLeft; });
    window.addEventListener('pointermove', function (e) { if (!down) return; var dx = e.clientX - sx; if (Math.abs(dx) > 5) { moved = true; car.classList.add('drag'); } if (moved) car.scrollLeft = sl - dx; });
    window.addEventListener('pointerup', function () { if (!down) return; down = false; car.classList.remove('drag'); });
    car.addEventListener('click', function (e) { if (moved) { e.preventDefault(); moved = false; } }, true);
    car.addEventListener('dragstart', function (e) { e.preventDefault(); });
    if (fine && drag) {
      /* badge shows over photos and gaps; it leaves as soon as the pointer is where a visitor clicks (title, text, button) */
      car.addEventListener('mousemove', function (e) {
        drag.style.left = e.clientX + 'px'; drag.style.top = e.clientY + 'px';
        var card = e.target.closest('.h5-card'), click = false;
        if (card) { var r = card.getBoundingClientRect(); click = e.clientY > r.top + r.height * .58 || !!e.target.closest('.h5-ar, h3, p'); }
        drag.classList.toggle('show', !click || car.classList.contains('drag'));
      });
      car.addEventListener('click', function () { drag.classList.remove('show'); });
      car.addEventListener('mouseleave', function () { drag.classList.remove('show'); });
    }
  }

  /* overview table + process cards: hover on desktop, scroll position on touch and small screens */
  var touch = window.matchMedia('(max-width:900px), (hover:none)'), stacked = window.matchMedia('(max-width:1100px), (hover:none)');
  function single(list) { return function (el) { list.forEach(function (x) { x.classList.toggle('on', x === el); }); }; }
  /* on touch and small screens the item nearest the middle of the screen is the active one */
  function follow(list, mq, act) {
    function pick() {
      if (!mq.matches) return;
      var mid = window.innerHeight / 2, best = null, d = 1e9;
      list.forEach(function (x) { var r = x.getBoundingClientRect(), k = Math.abs(r.top + r.height / 2 - mid); if (k < d) { d = k; best = x; } });
      if (best && d < best.offsetHeight) act(best);
    }
    window.addEventListener('scroll', pick, { passive: true }); window.addEventListener('resize', pick);
  }
  var rows = $$('a.h5-tr'), st = $$('.h5-s');
  [[rows, touch], [st, stacked]].forEach(function (g) {
    var act = single(g[0]);
    g[0].forEach(function (x) { x.addEventListener('mouseenter', function () { act(x); }); x.addEventListener('focus', function () { act(x); }); });
    follow(g[0], g[1], act);
  });

  /* haltung slider */
  var ts = $$('.h5-ts-s'), tp = $$('.h5-ts-pic'), ti = $('#ts-i'), tc = 0;
  function tshow(n) { tc = (n + ts.length) % ts.length; ts.forEach(function (x, i) { x.classList.toggle('on', i === tc); }); tp.forEach(function (x, i) { x.classList.toggle('on', i === tc); }); if (ti) ti.textContent = tc + 1; }
  $$('[data-ts]').forEach(function (b) { b.addEventListener('click', function () { tshow(tc + +b.dataset.ts); }); });

  /* faq: one open at a time */
  $$('.h5-fq details').forEach(function (d) { d.addEventListener('toggle', function () { if (d.open) $$('.h5-fq details').forEach(function (o) { if (o !== d) o.open = false; }); }); });

  /* contact form */
  var f = $('#h5f');
  if (f) {
    var qp = new URLSearchParams(location.search).get('anliegen');
    if (qp) { var opts = f.anliegen.options ? $$('option', f.anliegen) : $$('input[name=anliegen]', f); if (opts.some(function (o) { return o.value === qp; })) f.anliegen.value = qp; }
    var bad = function (el, msg) { var p = el.closest('.h5-fl, .h5-fc').querySelector('.err'); p.textContent = msg || ''; p.hidden = !msg; msg ? el.setAttribute('aria-invalid', 'true') : el.removeAttribute('aria-invalid'); return !msg; };
    f.addEventListener('submit', function (e) {
      e.preventDefault(); if (f.website.value) return;
      var ok = bad(f.name, f.name.value.trim().length < 2 ? 'Bitte geben Sie Ihren Namen an.' : '');
      ok = bad(f.tel, /^[+()\d][\d\s\/()+\-]{5,}$/.test(f.tel.value.trim()) ? '' : 'Bitte geben Sie eine gültige Telefonnummer an.') && ok;
      ok = bad(f.mail, !f.mail.value || /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.mail.value) ? '' : 'Bitte prüfen Sie die E-Mail-Adresse.') && ok;
      ok = bad(f.consent, f.consent.checked ? '' : 'Bitte stimmen Sie der Verarbeitung Ihrer Angaben zu.') && ok;
      if (!ok) { var first = $('[aria-invalid]', f); if (first) first.focus(); return; }
      var done = function () { location.href = base + '/KanzleiLindner/danke/'; };
      var endpoint = window.KL && window.KL.endpoint;
      if (!endpoint) return done(); /* no mail endpoint configured: go straight to the thank-you page */
      var fail = function (msg) { var p = $('.err-send', f); if (!p) { p = document.createElement('p'); p.className = 'err err-send'; p.setAttribute('role', 'alert'); f.appendChild(p); } p.textContent = msg || 'Senden fehlgeschlagen. Bitte rufen Sie uns an.'; };
      fetch(endpoint, { method: 'POST', body: new FormData(f) }).then(function (r) { return r.json(); }).then(function (j) { if (j.ok) done(); else fail(j.error); }).catch(function () { fail(); });
    });
  }

  /* services page: mark the section being read in the sticky sub-navigation */
  var sub = $('.h5-subnav');
  if (sub) {
    var links = $$('a', sub), secs = $$('[data-sec]'), bar = sub.firstElementChild;
    var spy = function () {
      var cur = null; secs.forEach(function (s) { if (s.getBoundingClientRect().top <= window.innerHeight * .4) cur = s.id; });
      links.forEach(function (a) { var on = a.getAttribute('href') === '#' + cur; if (on && !a.classList.contains('on')) bar.scrollTo({ left: a.offsetLeft - bar.clientWidth / 2 + a.offsetWidth / 2 }); a.classList.toggle('on', on); });
    };
    window.addEventListener('scroll', spy, { passive: true }); spy();
  }

  /* GSAP */
  function init() {
    if (!window.gsap || !window.ScrollTrigger || reduce) return;
    gsap.registerPlugin(ScrollTrigger);
    var fg = $('.h5-path-s .fg');
    if (fg && window.innerWidth > 1100) {
      var dots = $$('.dot'); dots.forEach(function (d) { d.style.opacity = .25; });
      var thr = [.15, .42, .7, .97];
      gsap.fromTo(fg, { strokeDashoffset: 1000 }, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: '.h5-path', start: 'top 75%', end: 'bottom 55%', scrub: true, onUpdate: function (s) { dots.forEach(function (d, i) { d.style.opacity = s.progress >= thr[i] ? 1 : .25; }); } } });
    }
    var sts = $$('.h5-s'); if (sts.length) gsap.from(sts, { opacity: 0, y: 40, duration: .7, stagger: .18, ease: 'power3.out', scrollTrigger: { trigger: '.h5-path', start: 'top 75%', once: true } });
    var cs = $$('.h5-card'); if (cs.length) gsap.from(cs, { opacity: 0, y: 40, duration: .7, stagger: .1, ease: 'power3.out', scrollTrigger: { trigger: '#car', start: 'top 88%', once: true } });
    var tr = $$('a.h5-tr'); if (tr.length) gsap.from(tr, { opacity: 0, y: 20, duration: .6, stagger: .07, ease: 'power2.out', scrollTrigger: { trigger: '.h5-tb', start: 'top 85%', once: true } });
    var gl = $('.h5-glass'); if (gl) gsap.from(gl, { opacity: 0, y: 30, duration: .9, delay: .4, ease: 'power3.out' });
    var fc = $$('.h5-facts li'); if (fc.length) gsap.from(fc, { opacity: 0, y: 18, duration: .6, stagger: .08, delay: .6, ease: 'power3.out' });
    var hb = $('.h5-hero-bg img'); if (hb) gsap.fromTo(hb, { scale: 1.05 }, { scale: 1, duration: 2, ease: 'power2.out' });
  }
  if (document.readyState === 'complete') init(); else window.addEventListener('load', init);
})();
