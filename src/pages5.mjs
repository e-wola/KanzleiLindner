// Leistungen, Kontakt and the utility pages, built from the same components as the home page.
import { SERVICES, FAQ_KOSTEN } from './services.mjs';
export default ({ ic, pic, C, tel, esc, arrow, shared }) => {
  const acc = (items, c = '') => `<div class="h5-fq ${c}">${items.map((f) => `<details><summary>${esc(f[0])}<i aria-hidden="true">${ic('arrow')}</i></summary><p>${esc(f[1])}</p></details>`).join('')}</div>`;
  const phero = (o) => `<section class="h5-hero h5-phero${o.c ? ' ' + o.c : ''}">${o.img ? `<div class="h5-hero-bg">${pic(o.img, '', '', true, '100vw')}</div>` : ''}<div class="h5-ph-in"><p class="h5-chip">${ic(o.ic || 'scale')}${o.chip}</p><h1 class="h1 h5-h1" data-split>${o.h1}</h1>${o.lead ? `<p class="h5-lead">${o.lead}</p>` : ''}${o.extra || ''}</div></section>`;
  const band = (h, p, c = '') => `<section class="h5-band ${c}"><div class="h5-band-bg" aria-hidden="true">${pic('statue', '', '', false, '100vw')}</div><div class="h5-band-in"><div><h2 class="h5-h2 h5-h2-l" data-anim="text-reveal">${h}</h2><p>${p}</p></div><div class="h5-band-b"><a class="h5-pill" href="/kontakt/">Erstgespräch anfragen ${arrow()}</a><a class="h5-ghost" href="${tel}">${ic('phone')}${C.phone}</a></div></div></section>`;

  const service = (s, i) => `<section class="h5-svc${i % 2 ? ' h5-svc-d' : ''}" id="${s.id}" data-sec><div class="h5-wrap h5-svc-g${i % 2 ? ' rev' : ''}">
<div class="h5-svc-m"><div class="h5-svc-img">${pic(s.img, s.alt, '', false, '(min-width:1000px) 38vw, 92vw')}<span class="h5-svc-ref">${s.ref}</span></div>
<div class="h5-docs"><p class="h5-docs-t">${ic('doc')}Hilfreiche Unterlagen</p><ul>${s.docs.map((d) => `<li>${ic('check')}${d}</li>`).join('')}</ul></div></div>
<div class="h5-svc-t"><span class="h5-tag${i % 2 ? ' h5-tag-l' : ''}">${s.cat}</span><h2 class="h5-h2" data-anim="text-reveal">${s.t}</h2><p class="h5-svc-h">${s.h}</p>${s.intro.map((p) => `<p class="h5-svc-p">${p}</p>`).join('')}
<ul class="h5-topics" data-anim="stagger-up">${s.topics.map((t) => `<li>${ic(t[0])}<h3>${t[1]}</h3><p>${t[2]}</p></li>`).join('')}</ul>
<h3 class="h5-svc-q">Häufige Fragen</h3>${acc(s.faq)}
<a class="h5-pill" href="/kontakt/?anliegen=${encodeURIComponent(s.anliegen)}">Erstgespräch zu diesem Thema ${arrow()}</a></div></div></section>`;

  const leistungen = `${phero({ img: 'gerichtssaal', chip: 'Leistungen', h1: 'Unsere Leistungen im <em>Familienrecht</em>', lead: 'Fünf Schwerpunkte, ausführlich erklärt: was gilt, was jetzt wichtig ist und welche Unterlagen helfen.', extra: `<ul class="h5-jump">${SERVICES.map((s, i) => `<li><a href="#${s.id}"><span>0${i + 1}</span><b>${s.nav}</b>${ic('arrow')}</a></li>`).join('')}</ul>` })}
<nav class="h5-subnav" aria-label="Leistungen auf dieser Seite"><div>${SERVICES.map((s) => `<a href="#${s.id}">${s.nav}</a>`).join('')}<a href="#kosten">Kosten</a></div></nav>
${SERVICES.map(service).join('\n')}
<section class="h5-sec" id="kosten" data-sec><div class="h5-wrap"><div class="h5-tb-h"><div><span class="h5-tag">Ablauf & Kosten</span><h2 class="h5-h2" data-anim="text-reveal">Wovon die Kosten<br>abhängen</h2></div><div class="h5-tb-r"><p>Sie sollen wissen, wie sich die Kosten zusammensetzen, bevor Sie sich entscheiden.</p><a class="h5-pill" href="/#ablauf">So läuft es ab ${arrow()}</a></div></div>
<div class="h5-cost" data-anim="stagger-up"><article>${ic('scale')}<h3>Gesetzliche Gebühren</h3><p>Anwalts- und Gerichtskosten sind gesetzlich geregelt (RVG und FamGKG). Sie richten sich nach dem Verfahrenswert.</p></article><article>${ic('euro')}<h3>Verfahrenswert</h3><p>Bei der Scheidung orientiert er sich vor allem am gemeinsamen Nettoeinkommen. Für den Versorgungsausgleich kommt ein weiterer Wert hinzu.</p></article><article>${ic('doc')}<h3>Verfahrenskostenhilfe</h3><p>Wenn Einkommen und Vermögen die Kosten nicht tragen und das Verfahren Aussicht auf Erfolg hat.</p></article><article>${ic('help')}<h3>Beratungshilfe</h3><p>Für die außergerichtliche Beratung. Den Berechtigungsschein stellt das Amtsgericht aus.</p></article></div>
<div class="h5-cost-q">${acc(FAQ_KOSTEN, 'h5-fq-l')}</div></div></section>
${band('Unsicher, welches Thema <em>Ihres ist?</em>', 'Schildern Sie uns kurz Ihre Situation. Wir ordnen ein, was rechtlich jetzt wichtig ist.')}`;

  const topics = [['Trennung / Scheidung', 'scale'], ['Kinder: Sorge / Umgang', 'child'], ['Unterhalt', 'euro'], ['Vermögen / Immobilie', 'home'], ['Ehevertrag', 'doc'], ['Etwas anderes', 'help']];
  const FAQ_KONTAKT = [['Wie läuft die Anfrage ab?', 'Sie senden uns Ihr Anliegen und eine Telefonnummer. Wir melden uns, klären die ersten Fragen und vereinbaren bei Bedarf ein Erstgespräch.'], ['Ist meine Anfrage vertraulich?', 'Ja. Anfragen unterliegen der anwaltlichen Verschwiegenheit. Ein Mandatsverhältnis entsteht erst durch ausdrückliche Annahme.'], ['Muss ich Unterlagen mitschicken?', 'Nein. Für die erste Anfrage genügen wenige Stichworte. Welche Unterlagen hilfreich sind, nennen wir Ihnen bei der Terminvereinbarung.']];
  const maps = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(`${C.street}, ${C.zip} ${C.city}`);
  const kontakt = `${phero({ img: 'konferenz', ic: 'lock', chip: 'Vertraulich und unverbindlich', h1: 'Besprechen wir <em>Ihren Fall.</em>', lead: 'Rufen Sie an, schreiben Sie uns oder nutzen Sie das Formular. Bitte schreiben Sie noch keine sensiblen Details.', extra: `<ul class="h5-quick"><li><a href="${tel}">${ic('phone')}<span><small>Telefon</small><b>${C.phone}</b></span></a></li><li><a href="mailto:${C.email}">${ic('mail')}<span><small>E-Mail</small><b>${C.email}</b></span></a></li><li><a href="${maps}" target="_blank" rel="noopener">${ic('pin')}<span><small>Kanzlei</small><b>${C.street}, ${C.city}</b></span></a></li></ul>` })}
<section class="h5-sec" id="anfrage"><div class="h5-wrap h5-kf-g"><div class="h5-kf-l"><span class="h5-tag">Anfrage</span><h2 class="h5-h2" data-anim="text-reveal">In zwei Minuten geschildert.</h2><p class="h5-p">Wählen Sie Ihr Thema und hinterlassen Sie eine Telefonnummer. So geht es danach weiter:</p>
<ol class="h5-next" data-anim="stagger-up"><li><span>01</span><div><b>Ihre Anfrage geht ein</b>Vertraulich, nur für die Kanzlei.</div></li><li><span>02</span><div><b>Wir melden uns</b>Telefonisch, zur gewünschten Tageszeit.</div></li><li><span>03</span><div><b>Erstgespräch</b>Termin, Unterlagen und Kosten werden vorab geklärt.</div></li></ol></div>
<form class="h5-form" id="h5f" novalidate action="/danke/" method="post"><fieldset class="h5-fl h5-ch"><legend>Worum geht es?</legend><div>${topics.map((t, i) => `<label><input type="radio" name="anliegen" value="${t[0]}"${i === 0 ? ' checked' : ''}><span>${ic(t[1])}${t[0]}</span></label>`).join('')}</div></fieldset>
<div class="h5-f2"><div class="h5-fl"><input id="c-n" name="name" autocomplete="name" placeholder="Ihr Name" aria-label="Ihr Name"><p class="err" hidden></p></div><div class="h5-fl"><input id="c-t" name="tel" type="tel" autocomplete="tel" placeholder="Telefonnummer" aria-label="Telefonnummer"><p class="err" hidden></p></div></div>
<div class="h5-fl"><input id="c-m" name="mail" type="email" autocomplete="email" placeholder="E-Mail (optional)" aria-label="E-Mail (optional)"><p class="err" hidden></p></div>
<fieldset class="h5-fl h5-ch h5-ch-s"><legend>Wann dürfen wir zurückrufen?</legend><div>${['Vormittags', 'Nachmittags', 'Abends', 'Egal'].map((v, i) => `<label><input type="radio" name="rueckruf" value="${v}"${i === 3 ? ' checked' : ''}><span>${v}</span></label>`).join('')}</div></fieldset>
<div class="h5-fl"><textarea id="c-x" name="text" rows="5" maxlength="800" placeholder="Ihre Nachricht (optional)" aria-label="Ihre Nachricht"></textarea></div><input class="hp" type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
<div class="h5-fc"><input type="checkbox" id="c-c" name="consent"><label for="c-c">Ich willige ein, dass die Kanzlei meine Angaben zur Bearbeitung meiner Anfrage verarbeitet. Details in der <a href="/datenschutz/">Datenschutzerklärung</a>.</label><p class="err" hidden></p></div>
<button class="h5-pill" type="submit">Anfrage senden ${arrow()}</button></form></div></section>
<section class="h5-loc"><div class="h5-wrap h5-loc-g"><div><span class="h5-tag h5-tag-l">Anfahrt</span><h2 class="h5-h2 h5-h2-l" data-anim="text-reveal">Mitten in <em>München.</em></h2><p>${C.name}<br>${C.street}<br>${C.zip} ${C.city}</p><a class="h5-pill" href="${maps}" target="_blank" rel="noopener">Route planen ${arrow()}</a></div><div class="h5-loc-i" data-anim="parallax-image">${pic('hero', 'Ruhiger Beratungsraum der Kanzlei mit Tageslicht', '', false, '(min-width:900px) 50vw, 92vw')}</div></div></section>
<section class="h5-sec" id="fragen"><div class="h5-wrap h5-faq-g2"><div><span class="h5-tag">FAQ</span><h2 class="h5-h2" data-anim="text-reveal">Vor Ihrer Anfrage</h2></div>${acc(FAQ_KONTAKT, 'h5-fq-l')}</div></section>`;

  const simple = (chip, h1, lead, extra = '') => phero({ c: 'h5-phero-s', chip, h1, lead, extra });
  const prose = (html) => `<section class="h5-sec"><div class="h5-wrap h5-legal">${html}</div></section>`;
  const home = `<a class="h5-pill" href="/">Zur Startseite ${arrow()}</a>`;
  return {
    leistungen, kontakt,
    faqLeistungen: SERVICES.flatMap((s) => s.faq).concat(FAQ_KOSTEN), faqKontakt: FAQ_KONTAKT,
    danke: simple('Vielen Dank', 'Ihre Anfrage ist <em>angekommen.</em>', `Wir melden uns diskret bei Ihnen. In dringenden Fällen erreichen Sie uns unter ${C.phone}.`, `<p>${home}</p>`),
    notFound: simple('Fehler 404', 'Diese Seite gibt es <em>nicht.</em>', `Vielleicht hilft Ihnen die Startseite oder ein Anruf unter ${C.phone}.`, `<p>${home}</p>`),
    impressum: simple('Rechtliches', 'Impressum', '') + prose(shared.IMPRESSUM),
    datenschutz: simple('Rechtliches', 'Daten&shy;schutz', '') + prose(shared.DATENSCHUTZ)
  };
};
