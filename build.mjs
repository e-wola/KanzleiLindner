// node build.mjs  -> writes ./site (HTML). CSS/JS live in site/css, site/js. Env: OUT, BASE (GitHub Pages path)
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto';
import makeShared from './src/shared.mjs';
import makeLayout from './src/layout5.mjs';
import home5 from './src/home5.mjs';
import makePages from './src/pages5.mjs';
const OUT = process.env.OUT || 'site', BASE = process.env.BASE || '';
const C = { name: 'Kanzlei Dr. Sophie Lindner', title: 'Fachanwältin für Familienrecht', street: 'Maximilianstraße 35', zip: '80539', city: 'München',
  phone: '172 96153708', tel: '17296153708', email: 'info@kanzlei-lindner.de', url: 'https://www.kanzlei-lindner.de', staging: true };
const tel = `tel:${C.tel}`;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const ICON = { phone: 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z', mail: 'M3 6h18v12H3zM3 7l9 6 9-6', pin: 'M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z', arrow: 'M5 12h14M13 6l6 6-6 6', check: 'M5 12.5l4.5 4.5L19 7', cal: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4', home: 'M4 11l8-7 8 7M6 10v10h12V10', child: 'M12 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 21v-5a6 6 0 0 1 12 0v5', scale: 'M12 3v18M6 21h12M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0z', doc: 'M7 3h8l4 4v14H7zM15 3v4h4M10 12h6M10 16h6', euro: 'M17 6a6 6 0 1 0 0 12M5 10h9M5 14h9', lock: 'M6 11h12v9H6zM8 11V8a4 4 0 0 1 8 0v3', clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2', help: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 .9-1 1.7M12 17v.1' };
const ic = (n, c = '') => `<svg class="ic ${c}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="${ICON[n]}"/></svg>`;
const has = (f) => fs.existsSync(path.join(OUT, f));
const pic = (n, alt, cls = '', eager = false, sizes = '(min-width:900px) 50vw, 100vw') => has(`img/${n}-1400.webp`)
  ? `<img class="${cls}" src="/img/${n}-1400.webp" srcset="/img/${n}-800.webp 800w, /img/${n}-1400.webp 1400w" sizes="${sizes}" width="1400" height="933" alt="${esc(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"'}>`
  : `<span class="ph ${cls}" role="img" aria-label="${esc(alt)}"></span>`;

const shared = makeShared({ ic, C });
const layout = makeLayout({ ic, pic, C, tel });
const sub = makePages({ ic, pic, C, tel, esc, arrow: layout.arrow, shared });

function schema(p) {
  const id = `${C.url}/#kanzlei`;
  const org = { '@context': 'https://schema.org', '@type': ['LegalService', 'Attorney'], '@id': id, name: C.name, url: C.url, logo: `${C.url}/img/logo-lindner.png`, image: `${C.url}/img/scheidung-1400.webp`, telephone: C.phone, email: C.email,
    address: { '@type': 'PostalAddress', streetAddress: C.street, postalCode: C.zip, addressLocality: C.city, addressCountry: 'DE' }, areaServed: 'München', knowsAbout: ['Familienrecht', 'Scheidung', 'Unterhalt', 'Sorgerecht', 'Umgangsrecht', 'Zugewinnausgleich', 'Ehevertrag'],
    founder: { '@type': 'Person', name: 'Dr. Sophie Lindner', jobTitle: 'Rechtsanwältin, Fachanwältin für Familienrecht' },
    hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Familienrecht', itemListElement: ['Trennung und Scheidung', 'Sorgerecht und Umgangsrecht', 'Unterhalt', 'Zugewinnausgleich und Immobilie', 'Ehevertrag'].map((n) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: n, areaServed: 'München', provider: { '@id': id } } })) } };
  const o = [org];
  if (p.path === '/') o.push({ '@context': 'https://schema.org', '@type': 'WebSite', '@id': `${C.url}/#website`, url: C.url, name: C.name, inLanguage: 'de-DE', publisher: { '@id': id } });
  if (p.faq) o.push({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: p.faq.map((f) => ({ '@type': 'Question', name: f[0], acceptedAnswer: { '@type': 'Answer', text: f[1] } })) });
  return o.map((x) => `<script type="application/ld+json">${JSON.stringify(x)}</script>`).join('\n');
}
const head = (p) => `<!doctype html><html lang="de"><head><meta charset="utf-8"><script>document.documentElement.classList.add("js")</script><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(p.title)}</title><meta name="description" content="${esc(p.desc)}"><meta name="robots" content="${C.staging || p.noindex ? 'noindex, nofollow' : 'index, follow'}"><link rel="canonical" href="${C.url}${p.path}">
<meta property="og:type" content="website"><meta property="og:locale" content="de_DE"><meta property="og:title" content="${esc(p.title)}"><meta property="og:description" content="${esc(p.desc)}"><meta property="og:image" content="${C.url}/img/scheidung-1400.webp"><meta property="og:url" content="${C.url}${p.path}">
<meta name="theme-color" content="#0B1F21"><link rel="icon" href="/favicon.ico" sizes="48x48"><link rel="icon" href="/favicon-16.png" sizes="16x16"><link rel="icon" href="/favicon-32.png" sizes="32x32"><link rel="icon" href="/icon-192.png" sizes="192x192"><link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preload" href="/fonts/unbounded-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="/fonts/manrope-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
${p.hero && has(`img/${p.hero}-1400.webp`) ? `<link rel="preload" as="image" href="/img/${p.hero}-1400.webp" imagesrcset="/img/${p.hero}-800.webp 800w, /img/${p.hero}-1400.webp 1400w" imagesizes="100vw">` : ''}
<link rel="stylesheet" href="/css/home5.css">${schema(p)}</head>`;
const scripts = '<script>window.KL={endpoint:null,base:""};</script><script src="/vendor/gsap.min.js" defer></script><script src="/vendor/ScrollTrigger.min.js" defer></script><script src="/js/main.js" defer></script><script src="/js/home5.js" defer></script></body></html>';
const page = (p) => head(p) + '<body class="t5"><a class="skip" href="#main">Zum Inhalt springen</a>' + layout.header(p.path) + '<main id="main">' + p.body + '</main>' + layout.footer(p.path) + scripts;

const pages = [
  { path: '/', title: 'Fachanwältin für Familienrecht München | Scheidung, Kinder, Unterhalt', desc: 'Fachanwältin für Familienrecht in München: Trennung, Scheidung, Sorgerecht, Unterhalt und Vermögen. Klare Einordnung, persönliche Vertretung, diskret. Erstgespräch anfragen.', hero: 'waage', faq: shared.FAQ_HOME, body: home5({ ic, pic, tool: shared.tool, faqItems: shared.FAQ_HOME, C, tel, esc }) },
  { path: '/leistungen/', title: 'Leistungen Familienrecht München | Scheidung, Sorge, Unterhalt', desc: 'Alle Leistungen der Kanzlei Dr. Sophie Lindner in München: Trennung und Scheidung, Sorge und Umgang, Unterhalt, Zugewinn und Immobilie, Ehevertrag, Kosten.', hero: 'gerichtssaal', faq: sub.faqLeistungen, body: sub.leistungen },
  { path: '/kontakt/', title: 'Kontakt & Erstgespräch | Kanzlei Dr. Sophie Lindner München', desc: 'Erstgespräch anfragen: Kanzlei Dr. Sophie Lindner, Maximilianstraße 35, München. Telefonisch oder über das diskrete Formular.', hero: 'konferenz', faq: sub.faqKontakt, body: sub.kontakt },
  { path: '/danke/', noindex: true, title: 'Vielen Dank | Kanzlei Dr. Sophie Lindner', desc: 'Ihre Anfrage ist eingegangen.', body: sub.danke },
  { path: '/impressum/', noindex: true, title: 'Impressum | Kanzlei Dr. Sophie Lindner', desc: 'Impressum der Kanzlei Dr. Sophie Lindner, München.', body: sub.impressum },
  { path: '/datenschutz/', noindex: true, title: 'Datenschutz | Kanzlei Dr. Sophie Lindner', desc: 'Datenschutzerklärung der Kanzlei Dr. Sophie Lindner.', body: sub.datenschutz },
  { path: '/404.html', file: '404.html', noindex: true, title: 'Seite nicht gefunden | Kanzlei Dr. Sophie Lindner', desc: 'Diese Seite gibt es nicht.', body: sub.notFound }
];
/* old single-topic URLs redirect to their section on the services page */
const moved = { 'scheidung-trennung': 'trennung-scheidung', 'kinder-sorge-umgang': 'sorge-umgang', 'unterhalt-vermoegen': 'unterhalt', 'ablauf-kosten': 'kosten' };

const write = (p, s) => { fs.mkdirSync(path.dirname(path.join(OUT, p)), { recursive: true }); fs.writeFileSync(path.join(OUT, p), s); };
const split = (html) => html.replace(/<h1 class="([^"]*)" data-split>(.*?)<\/h1>/gs, (m, cls, inner) => { let i = 0; const w = inner.split(/\s+/).map((t) => `<span class="w"><span style="--i:${i++}">${t}</span></span>`).join(' '); return `<h1 class="${cls} is-split" aria-label="${inner.replace(/<[^>]+>/g, '').replace(/&shy;/g, '')}">${w}</h1>`; });
const ver = (f) => crypto.createHash('md5').update(fs.readFileSync(path.join(OUT, f))).digest('hex').slice(0, 8);
const V = { '/css/home5.css': ver('css/home5.css'), '/js/main.js': ver('js/main.js'), '/js/home5.js': ver('js/home5.js') };
const vers = (h) => Object.entries(V).reduce((a, [u, v]) => a.split(`"${u}"`).join(`"${u}?v=${v}"`), h);
const rebase = (h) => !BASE ? h : h.replace(/(href|src|action)="\/(?!\/)/g, `$1="${BASE}/`).replace(/(imagesrcset|srcset)="([^"]*)"/g, (m, a, v) => `${a}="${v.replace(/(^|,\s*)\//g, `$1${BASE}/`)}"`).replace('base:""', `base:"${BASE}"`);
for (const p of pages) write(p.file || (p.path === '/' ? 'index.html' : p.path.slice(1) + 'index.html'), rebase(vers(split(page(p)))));
for (const [from, to] of Object.entries(moved)) write(`${from}/index.html`, `<!doctype html><html lang="de"><head><meta charset="utf-8"><title>Weiterleitung</title><meta name="robots" content="noindex"><link rel="canonical" href="${C.url}/leistungen/"><meta http-equiv="refresh" content="0; url=../leistungen/#${to}"></head><body><a href="../leistungen/#${to}">Weiter zu den Leistungen</a></body></html>`);
const idx = pages.filter((p) => !p.noindex);
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${idx.map((p) => `<url><loc>${C.url}${p.path}</loc></url>`).join('\n')}\n</urlset>\n`);
write('robots.txt', C.staging ? 'User-agent: *\nDisallow: /\n' : `User-agent: *\nAllow: /\nSitemap: ${C.url}/sitemap.xml\n`);
console.log('built', pages.length, 'pages +', Object.keys(moved).length, 'redirects');
