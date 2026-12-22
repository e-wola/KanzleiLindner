# Kanzlei Dr. Sophie Lindner · Family Law Website

A German-language website for a family law practice in Munich. It explains separation, divorce, custody, maintenance and asset questions in plain language and leads visitors to a confidential first enquiry.

**Live demo:** https://e-wola.github.io/KanzleiLindner/

> This is a design case study. Contact details and texts are sample content, and the contact form in the demo does not send messages. Nothing on the site is legal advice.

## Pages

| Page | What you find there |
| --- | --- |
| Home | Introduction, service carousel, overview of common matters, divorce timeline tool, process, principles, FAQ and contact form |
| Leistungen (services) | All five practice areas section by section, with topics, documents to bring, questions and costs |
| Kontakt (contact) | Phone, email and address, enquiry form, next steps and directions |
| Impressum, Datenschutz | Legal notice and privacy policy |

## Features

- **Divorce timeline tool** (*Scheidungs-Fahrplan*): enter the separation date and three answers to see the earliest filing date, the topics to settle and a document checklist. Everything is calculated in the browser.
- **Service carousel** that can be dragged, swiped or moved with arrow buttons.
- **Overview table** that shows a photo for each matter.
- **Process path** that draws itself while you scroll.
- **Enquiry form** with topic selection, preferred callback time and clear error messages.
- **Sticky section navigation** on the services page.
- **Responsive layout** from 320 px phones to large screens, and respect for the reduced-motion setting.
- **Search-ready structure:** page titles and descriptions, structured data for the law firm and FAQs, and a sitemap.
- **Privacy-friendly:** no cookies, no tracking, fonts served from the site itself.

The services covered are divorce and separation, custody and contact, maintenance, equalisation of accrued gains and property, and marriage contracts.

## Built with

HTML, CSS and JavaScript, with [GSAP](https://gsap.com/) and ScrollTrigger for the scroll effects. A small Node script generates the pages. No framework or database is needed.

## Run it locally

You need [Node.js](https://nodejs.org/) to build and PHP (or any static web server) to preview.

```bash
node build.mjs
php -S localhost:8870 -t site src/router.php
```

Then open http://localhost:8870.

## Project structure

```
build.mjs      page generator
src/           page content, header and footer, service texts
site/          the finished website (css, js, images, fonts)
site/api/      optional PHP handler for the contact form
```

## Using it for a real practice

- Replace the sample contact details and texts, and have the legal wording reviewed.
- Complete the Impressum with the professional details required for lawyers.
- To receive enquiries on a PHP host, copy `site/api/config.sample.php` to `site/api/config.php`, fill it in, and set `endpoint` to `/api/contact.php` in `build.mjs`.
- Set `staging: false` in `build.mjs` to allow search engines to index the site.

## Credits

Fonts [Unbounded](https://fonts.google.com/specimen/Unbounded) and [Manrope](https://fonts.google.com/specimen/Manrope) are used under the SIL Open Font License. The photographs are AI-generated illustrations and do not show real people, rooms or cases.
