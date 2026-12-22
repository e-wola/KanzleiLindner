// Header and footer used by every page (design: dark teal + gold, pill navigation).
export default ({ ic, pic, C, tel }) => {
  const logo = '<img src="/img/logo-lindner-dark.svg" width="2180" height="730" alt="">';
  const arrow = (c = '', i = 'arrow') => `<span class="h5-ar ${c}">${ic(i)}</span>`;
  const NAV = [['#kanzlei', 'Kanzlei'], ['/leistungen/', 'Leistungen'], ['#ablauf', 'Ablauf'], ['#haltung', 'Haltung'], ['#faq', 'FAQ'], ['/kontakt/', 'Kontakt']];
  /* anchors stay on the home page, and point back to it from other pages */
  const href = (h, cur) => (h.startsWith('#') && cur !== '/' ? '/' + h : h);
  const link = (n, cur) => `<a href="${href(n[0], cur)}"${n[0] === cur ? ' aria-current="page"' : ''}>${n[1]}</a>`;
  const brand = `<a class="h5-brand" href="/" aria-label="${C.name}, Fachanwältin für Familienrecht, Startseite">${logo}</a>`;
  const header = (cur) => {
    const cta = cur === '/' ? '#kontakt' : cur === '/kontakt/' ? '#h5f' : '/kontakt/';
    return `<header class="h5-hd" id="hd"><div class="h5-hd-in">${brand}
<nav class="h5-nav" id="nav" aria-label="Hauptnavigation"><ul>${NAV.map((n) => `<li>${link(n, cur)}</li>`).join('')}</ul><a class="h5-pill h5-pill-m" href="${cta}">Erstgespräch anfragen ${arrow()}</a></nav>
<a class="h5-pill h5-pill-d" href="${cta}">Erstgespräch anfragen ${arrow()}</a>
<button class="h5-burger" id="burger" aria-expanded="false" aria-controls="nav" aria-label="Menü öffnen"><span></span><span></span></button></div></header>`;
  };
  const footer = (cur) => `<footer class="h5-ft"><div class="h5-ft-bg" aria-hidden="true">${pic('waage', '', '', false, '100vw')}</div><div class="h5-ft-in"><div class="h5-ft-g"><div><p class="h5-ft-big">Haben Sie Fragen?<br><em>Wir sind für Sie da.</em></p><p>Fachanwältin für Familienrecht in München. Beratung und Vertretung bei Trennung, Scheidung, Kindern, Unterhalt und Vermögen.</p><a class="h5-ft-a" href="${cur === '/' ? '#kontakt' : cur === '/kontakt/' ? '#h5f' : '/kontakt/'}">Erstgespräch anfragen</a></div>
<div><p class="h5-ft-h">Schnellzugriff</p><ul>${NAV.map((n) => `<li>${link(n, cur)}</li>`).join('')}</ul></div>
<div><p class="h5-ft-h">Rechtliches</p><ul><li><a href="/impressum/">Impressum</a></li><li><a href="/datenschutz/">Datenschutz</a></li></ul></div>
<div><p class="h5-ft-h">Kontakt</p><ul class="h5-ft-c"><li>${ic('mail')}<a href="mailto:${C.email}">${C.email}</a></li><li>${ic('phone')}<a href="${tel}">${C.phone}</a></li><li>${ic('pin')}<span>${C.name}<br>${C.street}<br>${C.zip} ${C.city}</span></li></ul></div></div>
<p class="h5-giant" aria-hidden="true">LINDNER</p>
<div class="h5-ft-b"><span>© ${new Date().getFullYear()} ${C.name}</span><span>Alle Rechte vorbehalten</span></div></div></footer>`;
  return { header, footer, arrow };
};
