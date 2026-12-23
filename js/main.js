(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var KL = window.KL || {}, base = KL.base || '';

  /* menu */
  var burger = $('#burger'), nav = $('#nav');
  if (burger) {
    burger.addEventListener('click', function () { var o = nav.classList.toggle('open'); burger.setAttribute('aria-expanded', o); burger.setAttribute('aria-label', o ? 'Menü schließen' : 'Menü öffnen'); document.body.style.overflow = o ? 'hidden' : ''; });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('open')) { burger.click(); burger.focus(); } });
    $$('#nav a').forEach(function (a) { a.addEventListener('click', function () { if (nav.classList.contains('open')) burger.click(); }); });
  }

  /* Scheidungs-Fahrplan */
  var fp = $('#fp');
  function fmt(d) { return d.toLocaleDateString('de-DE', { day: '2-digit', month: 'long', year: 'numeric' }); }
  function addYears(d, n) { var x = new Date(d.getTime()); x.setFullYear(x.getFullYear() + n); if (x.getMonth() !== d.getMonth()) x.setDate(0), x.setDate(x.getDate() + 1); return x; }
  if (fp) {
    fp.addEventListener('submit', function (e) {
      e.preventDefault();
      var inp = $('#fp-d'), err = $('#fp-e'), res = $('#fp-r'), v = inp.value, m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v);
      var today = new Date(); today.setHours(0, 0, 0, 0);
      var d = m ? new Date(+m[1], +m[2] - 1, +m[3]) : null;
      var msg = '';
      if (!d || isNaN(d) || d.getMonth() !== +m[2] - 1) msg = 'Bitte geben Sie ein gültiges Datum ein.';
      else if (d.getFullYear() < 1980) msg = 'Bitte prüfen Sie das Jahr der Trennung.';
      else if (d > today) msg = 'Das Trennungsdatum liegt in der Zukunft. Bitte tragen Sie das tatsächliche Datum ein.';
      if (msg) { err.textContent = msg; err.hidden = false; inp.setAttribute('aria-invalid', 'true'); res.hidden = true; inp.focus(); return; }
      err.hidden = true; inp.removeAttribute('aria-invalid');
      var k = fp.k.value === 'ja', im = fp.i.value === 'ja', ein = fp.e.value;
      var y1 = addYears(d, 1), y3 = addYears(d, 3), reached = y1 <= today;
      var days = Math.ceil((y1 - today) / 864e5);
      var h = '<h4 class="h4">Ihr Fahrplan</h4>';
      h += '<p class="big">' + (reached ? 'Trennungsjahr erreicht' : 'Frühestens ab ' + fmt(y1)) + '</p>';
      h += '<p>' + (reached ? 'Seit dem ' + fmt(y1) + ' ist ein Jahr Trennung vollendet. Ob die weiteren Voraussetzungen vorliegen, klären wir im Gespräch.' : 'Das sind noch ' + days + (days === 1 ? ' Tag' : ' Tage') + '. Der Antrag kann in der Regel erst nach Ablauf des Trennungsjahres gestellt werden (§ 1565, § 1566 BGB).') + '</p>';
      if (ein !== 'ja') h += '<p>' + (ein === 'nein' ? 'Ohne Zustimmung Ihres Partners gilt die Ehe nach drei Jahren Trennung als unwiderlegbar gescheitert, hier am ' + fmt(y3) + '. Davor prüft das Gericht den Einzelfall.' : 'Wenn Ihr Partner nicht zustimmt, gilt die Ehe nach drei Jahren Trennung (am ' + fmt(y3) + ') als unwiderlegbar gescheitert.') + '</p>';
      h += '<p><b>Diese Themen sollten Sie klären</b></p><ul><li>Versorgungsausgleich (wird mit der Scheidung vom Gericht durchgeführt)</li><li>Zugewinnausgleich und Unterhalt zwischen den Ehegatten</li>';
      if (k) h += '<li>Sorge, Aufenthalt und Umgang für die Kinder</li><li>Kindesunterhalt</li>';
      if (im) h += '<li>Nutzung, Darlehen und Zukunft der gemeinsamen Immobilie</li>';
      h += '<li>Wohnung und Hausrat</li></ul><p><b>Unterlagen-Checkliste</b></p><ul><li>Heiratsurkunde, Personalausweise</li><li>Einkommensnachweise und Steuerbescheide</li><li>Rentenversicherungsnummern beider Eheleute</li><li>Konten-, Depot- und Versicherungsunterlagen</li>';
      if (k) h += '<li>Geburtsurkunden der Kinder</li>';
      if (im) h += '<li>Grundbuchauszug und Darlehensverträge</li>';
      h += '</ul><p class="small">Allgemeine Orientierung, keine Rechtsberatung. Fristen hängen vom Einzelfall ab, etwa vom genauen Trennungszeitpunkt.</p><a class="btn btn-p" href="' + base + '/KanzleiLindner/kontakt/">Mit diesen Angaben Erstgespräch anfragen</a>';
      res.innerHTML = h; res.hidden = false;
      try { sessionStorage.setItem('kl_fp', 'Trennung seit ' + fmt(d) + (k ? ', Kinder' : '') + (im ? ', gemeinsame Immobilie' : '')); } catch (x) {}
      if (window.gsap && !reduce) gsap.from(res.children, { y: 14, opacity: 0, duration: .5, stagger: .06, ease: 'power2.out' }); /* tool-result-reveal */
      res.setAttribute('tabindex', '-1'); res.focus({ preventScroll: true }); res.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'nearest' });
    });
  }

  /* enquiry form (3 steps) */
  var kf = $('#kf');
  if (kf) {
    var cur = 1, steps = $$('.fs', kf), dots = $$('.steps li', kf);
    var prefill = ''; try { prefill = sessionStorage.getItem('kl_fp') || ''; } catch (x) {}
    if (prefill) $('#f-t').value = prefill + '. ';
    var qp = new URLSearchParams(location.search).get('anliegen'); if (qp) { var pre = $$('input[name=anliegen]', kf).filter(function (r) { return r.value === qp; })[0]; if (pre) pre.checked = true; }
    function show(n) { cur = n; steps.forEach(function (s) { s.hidden = +s.dataset.step !== n; }); dots.forEach(function (d) { d.classList.toggle('on', +d.dataset.s <= n); }); var f = $('[data-step="' + n + '"] input:not([type=radio]):not(.hp), [data-step="' + n + '"] legend', kf); if (n > 1 && f) { var t = f.tagName === 'LEGEND' ? null : f; if (t) t.focus(); } if (n === 3) summary(); }
    function setErr(el, msg) { var p = el.closest('.fld').querySelector('.err'); if (p) { p.textContent = msg || ''; p.hidden = !msg; } if (el.setAttribute) { msg ? el.setAttribute('aria-invalid', 'true') : el.removeAttribute('aria-invalid'); } return !msg; }
    function valid(n) {
      var ok = true;
      if (n === 1) { var any = kf.querySelector('input[name=anliegen]:checked'); var fl = kf.querySelector('input[name=anliegen]').closest('.fld'); var p = fl.querySelector('.err'); p.textContent = any ? '' : 'Bitte wählen Sie ein Anliegen aus.'; p.hidden = !!any; ok = !!any; }
      if (n === 2) {
        var nm = kf.name, tl = kf.tel, ml = kf.mail;
        ok = setErr(nm, nm.value.trim().length < 2 ? 'Bitte geben Sie Ihren Namen an.' : '') && ok;
        ok = setErr(tl, /^[+()\d][\d\s\/()+\-]{5,}$/.test(tl.value.trim()) ? '' : 'Bitte geben Sie eine gültige Telefonnummer an.') && ok;
        ok = setErr(ml, !ml.value || /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(ml.value) ? '' : 'Bitte prüfen Sie die E-Mail-Adresse.') && ok;
      }
      if (n === 3) ok = setErr(kf.consent, kf.consent.checked ? '' : 'Bitte stimmen Sie der Verarbeitung Ihrer Angaben zu.');
      return ok;
    }
    function summary() { $('#sum').innerHTML = '<b>Ihre Anfrage:</b> ' + (kf.querySelector('input[name=anliegen]:checked') || {}).value + '<br>' + kf.name.value.replace(/[<>&]/g, '') + ', ' + kf.tel.value.replace(/[<>&]/g, '') + ', Rückruf: ' + kf.rueckruf.value; }
    $$('[data-next]', kf).forEach(function (b) { b.addEventListener('click', function () { if (valid(cur)) show(cur + 1); }); });
    $$('[data-prev]', kf).forEach(function (b) { b.addEventListener('click', function () { show(cur - 1); }); });
    kf.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.tagName === 'INPUT' && cur < 3 && e.target.type !== 'checkbox') { e.preventDefault(); if (valid(cur)) show(cur + 1); } });
    kf.addEventListener('submit', function (e) {
      e.preventDefault(); if (!valid(3) || kf.website.value) return;
      var go = function () { try { sessionStorage.removeItem('kl_fp'); } catch (x) {} location.href = base + '/KanzleiLindner/danke/'; };
      if (!KL.endpoint) return go(); /* no mail endpoint configured: go straight to the thank-you page */
      var fd = new FormData(kf), fe = $('#f-err');
      fetch(KL.endpoint, { method: 'POST', body: fd }).then(function (r) { return r.json(); }).then(function (j) { if (j.ok) go(); else { fe.textContent = j.error || 'Senden fehlgeschlagen. Bitte rufen Sie uns an.'; fe.hidden = false; } }).catch(function () { fe.textContent = 'Senden fehlgeschlagen. Bitte rufen Sie uns an.'; fe.hidden = false; });
    });
  }

  /* hero: situation selector drives the card */
  var opts = $$('input[name=sit]');
  if (opts.length) {
    var pn = $$('.hx-pn'), pc = $$('.hx-pic'), cta = $('#hx-cta'), refEl = $('#hx-ref');
    var REF = {}, refs = {}; pn.forEach(function (p) { REF[p.dataset.k] = p.dataset.anliegen; refs[p.dataset.k] = p.dataset.ref; });
    function pick(k) {
      pn.forEach(function (p) { p.classList.toggle('on', p.dataset.k === k); });
      pc.forEach(function (p) { p.classList.toggle('on', p.dataset.k === k); });
      cta.href = (window.KL.base || '') + '/KanzleiLindner/kontakt/?anliegen=' + encodeURIComponent(REF[k]); refEl.textContent = refs[k];
    }
    opts.forEach(function (o) { o.addEventListener('change', function () { pick(o.value); }); });
  }

  /* leistungen: sticky scroll story (desktop), stacked list elsewhere */
  var lv = $('#leistungen'), lvOn = false;
  function lvInit() {
    var want = window.innerWidth > 900 && !reduce && window.gsap && window.ScrollTrigger;
    if (!lv || want === lvOn) return; lvOn = want; lv.classList.toggle('lv-on', want);
    if (!want) { $$('.lv-p', lv).forEach(function (p) { p.classList.add('on'); }); return; }
    var panels = $$('.lv-p', lv), btns = $$('.lv-nav button', lv), n = panels.length, track = $('.lv-track', lv);
    function set(i, p) { panels.forEach(function (x, j) { x.classList.toggle('on', j === i); }); btns.forEach(function (b, j) { b.classList.toggle('on', j === i); b.querySelector('u').style.setProperty('--f', Math.min(1, Math.max(0, p * n - j))); }); }
    set(0, 0);
    ScrollTrigger.create({ trigger: track, start: 'top top+=72', end: 'bottom bottom', onUpdate: function (s) { set(Math.min(n - 1, Math.floor(s.progress * n * 0.999)), s.progress); } });
    btns.forEach(function (b, j) { b.addEventListener('click', function () { var r = track.getBoundingClientRect(), total = track.offsetHeight - innerHeight; window.scrollTo({ top: scrollY + r.top - 72 + (j + .5) / n * total, behavior: 'smooth' }); }); });
  }

  /* GSAP */
  function init() {
    lvInit(); window.addEventListener('resize', lvInit);
    if (!window.gsap || !window.ScrollTrigger || reduce) { $$('[data-anim=stagger-up]>*').forEach(function (e) { e.style.opacity = 1; e.style.transform = 'none'; }); return; }
    gsap.registerPlugin(ScrollTrigger);
    /* hero-intro */
    var hi = $$('.hx-opt, .hx-tr li'); if (hi.length) { gsap.from(hi, { opacity: 0, y: 18, duration: .6, stagger: .06, ease: 'power3.out', delay: .5 }); gsap.from('.hx-card', { opacity: 0, y: 36, duration: .9, ease: 'power3.out', delay: .25 }); }
    /* text-reveal */
    $$('[data-anim=text-reveal]').forEach(function (el) { gsap.from(el, { y: 28, opacity: 0, duration: .8, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } }); });
    /* stagger-up */
    $$('[data-anim=stagger-up]').forEach(function (el) { gsap.to(el.children, { y: 0, opacity: 1, duration: .6, stagger: .08, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 85%', once: true } }); });
    /* parallax-image */
    $$('[data-anim=parallax-image]').forEach(function (el) { var im = el.querySelector('img,.ph'); if (im) gsap.fromTo(im, { yPercent: -4 }, { yPercent: 4, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } }); });
    /* journey-steps (home) and journey-timeline (subpages) */
    $$('[data-anim=journey-steps]').forEach(function (ol) {
      var fill = ol.querySelector('.ab-line i'), items = $$('.ab-s', ol);
      gsap.fromTo(fill, { '--p': 0 }, { '--p': 1, ease: 'none', scrollTrigger: { trigger: ol, start: 'top 60%', end: 'bottom 60%', scrub: true } });
      items.forEach(function (it) { ScrollTrigger.create({ trigger: it, start: 'top 62%', onEnter: function () { it.classList.add('on'); }, onLeaveBack: function () { it.classList.remove('on'); } }); });
    });
    $$('[data-anim=journey-timeline]').forEach(function (tl) {
      var fill = tl.querySelector('.zz-line i'), items = $$('.zz-i', tl);
      gsap.fromTo(fill, { '--p': 0 }, { '--p': 1, ease: 'none', scrollTrigger: { trigger: tl, start: 'top 65%', end: 'bottom 60%', scrub: true } });
      items.forEach(function (it) { gsap.from(it.querySelector('.zz-c'), { y: 36, opacity: 0, duration: .7, ease: 'power3.out', scrollTrigger: { trigger: it, start: 'top 85%', once: true } }); ScrollTrigger.create({ trigger: it, start: 'top 62%', onEnter: function () { it.classList.add('on'); }, onLeaveBack: function () { it.classList.remove('on'); } }); });
    });
  }
  if (document.readyState === 'complete') init(); else window.addEventListener('load', init);
})();
