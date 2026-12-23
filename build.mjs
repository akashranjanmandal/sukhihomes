// node build.mjs  ->  dist/  (static files, no dependencies)
import fs from 'node:fs';
import c from './site.config.mjs';
import { faqs } from './content/copy.mjs';
import { dprFaqs, dprTypes } from './content/dpr.mjs';
import { homeFaqs } from './content/copy.mjs';
import { photos } from './content/photos.mjs';
import { pages, of } from './src/pages.mjs';
import { credits } from './content/credits.mjs';
import { indexPage, dprPage, homesPage, creditsPage, detailPage, guidesPage, esc, srcset } from './src/template.mjs';
const read = f => fs.readFileSync(new URL(f, import.meta.url), 'utf8'), out = new URL('./dist/', import.meta.url);
// Netlify links to /page rather than /page.html, so full addresses (canonical, sitemap, search data) use the same form.
const put = (f, s) => fs.writeFileSync(new URL(f, out), s.replaceAll(new RegExp(c.siteUrl.replace(/\/$/, '').replace(/\./g, '\\.') + '/([a-z-]+)\\.html', 'g'), c.siteUrl.replace(/\/$/, '') + '/$1'));
fs.mkdirSync(out, { recursive: true }); fs.cpSync(new URL('./assets/img/', import.meta.url), new URL('img/', out), { recursive: true });

const css = read('./src/styles.css').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\n\s*/g, '');
const { name, city, region, phone, whatsapp, email, formEndpoint } = c;
put('app.js', `(()=>{const BIZ=${JSON.stringify({ name, city, region, phone, whatsapp, email, formEndpoint })};\n${['boq', 'pdf', 'app'].map(f => read(`./src/${f}.js`).replace(/^export /gm, '')).join('\n')}})();`);

const U = c.siteUrl.replace(/\/$/, '');
const business = { '@type': ['HomeAndConstructionBusiness', 'GeneralContractor'], additionalType: 'https://www.wikidata.org/wiki/Q42973', '@id': U + '/#business', name, url: U + '/', image: U + '/img/share.jpg', logo: U + '/favicon.svg',
  description: `DPR surveys for road, water, land and building projects, and design and construction of homes in ${city}.`, priceRange: c.priceRange,
  address: { '@type': 'PostalAddress', ...(c.street && { streetAddress: c.street }), ...(c.postalCode && { postalCode: c.postalCode }), addressLocality: city, addressRegion: region, addressCountry: c.country },
  geo: { '@type': 'GeoCoordinates', latitude: c.geo.lat, longitude: c.geo.lng }, ...(phone && { telephone: phone }), ...(email && { email }),
  openingHoursSpecification: { '@type': 'OpeningHoursSpecification', dayOfWeek: c.hours.days, opens: c.hours.opens, closes: c.hours.closes },
  areaServed: [{ '@type': 'City', name: city }, ...c.areas.flatMap(a => a.places.split(', ')).map(name => ({ '@type': 'Place', name: `${name}, ${city}` }))],
  knowsAbout: ['Detailed Project Reports', 'Topographic survey', 'Road and bridge survey', 'Water supply and drainage survey', 'Geotechnical investigation', 'Quantity and cost estimation', 'Residential architecture', 'Civil construction', 'Structural engineering', 'Soil testing', 'M25 concrete and curing', 'Monsoon waterproofing', 'Bill of Quantities', 'Vastu planning', 'Passive cooling', 'Interior joinery'],
  ...(c.rating && { aggregateRating: { '@type': 'AggregateRating', ratingValue: c.rating.value, reviewCount: c.rating.count } }) };
const crumbs = l => ({ '@type': 'BreadcrumbList', itemListElement: l.map(([n, u], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: U + u })) });
const site = { '@type': 'WebSite', '@id': U + '/#site', url: U + '/', name, inLanguage: 'en-IN', publisher: { '@id': U + '/#business' } };

const fonts = 'https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;500;600;700&display=swap';
const page = ({ title, desc, path, base, body, graph, hero, share }) => `<!doctype html>
<html lang="en-IN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}"><link rel="canonical" href="${U + path}"><meta name="robots" content="index,follow,max-image-preview:large"><meta name="theme-color" content="#ffffff">
<meta property="og:type" content="website"><meta property="og:site_name" content="${name}"><meta property="og:locale" content="en_IN"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${U + path}"><meta property="og:image" content="${U}/img/${share}"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${base}favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
${hero}<link rel="stylesheet" href="${fonts}" media="print" onload="this.media='all'"><noscript><link rel="stylesheet" href="${fonts}"></noscript>
<style>${css}</style>
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')}</script>
<script src="${base}app.js" defer></script></head><body><a class="skip" href="#top">Skip to content</a>
${body}</body></html>`;

const preload = (id, w, sizes) => `<link rel="preload" as="image" type="image/webp" href="img/${id}-1024.webp" imagesrcset="${srcset(id, w)}" imagesizes="${sizes}" fetchpriority="high">\n`;
const faqLd = (l, path) => ({ '@type': 'FAQPage', '@id': U + path + '#faq', mainEntity: l.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) });
const service = (n, path, d, items) => ({ '@type': 'Service', '@id': U + path + '#service', name: n, serviceType: n, description: d, url: U + path, provider: { '@id': U + '/#business' }, areaServed: { '@type': 'State', name: region }, ...(items && { hasOfferCatalog: { '@type': 'OfferCatalog', name: n, itemListElement: items.map(x => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: x.t, description: x.d } })) } }) });
const photo = (id, w, h, caption) => { const k = credits.find(x => x.id === id); return { '@type': 'ImageObject', contentUrl: `${U}/img/${id}-${w}.webp`, width: w, height: h, caption, license: k.lu, creditText: k.by, acquireLicensePage: k.src }; };
const split = '(min-width:64rem) 62vw, 100vw', D = '/dpr-surveys.html', H = '/home-construction.html';
put('index.html', page({ base: '', path: '/', share: 'share-dpr.jpg', hero: preload('survey', 2400, '(min-width:48rem) 48vw, 92vw'), body: indexPage(c),
  title: `DPR Surveys and Home Construction in ${city} | ${name}`,
  desc: `${name} carries out DPR surveys for roads, water, land and buildings, and designs and builds homes in ${city}. Drawings, quantities and costs you can check.`,
  graph: [business, site, crumbs([['Home', '/']]), photo('survey', 2400, 1800, 'Total station on a tripod overlooking a housing development'), faqLd(homeFaqs, '/')] }));
put('dpr-surveys.html', page({ base: '', path: D, share: 'share-dpr.jpg', hero: preload('survey', 2400, split), body: dprPage(c),
  title: `DPR Survey and Detailed Project Reports in ${region} | ${name}`,
  desc: 'Detailed Project Report surveys for roads, bridges, water supply, drainage, housing and land. Topographic and soil surveys, drawings, BOQ and cost estimate.',
  graph: [business, site, crumbs([['Home', '/'], ['DPR surveys', D]]), service('DPR survey', D, 'Field surveys, drawings, quantities and cost estimates for Detailed Project Reports.', dprTypes), faqLd(dprFaqs, D)] }));
put('home-construction.html', page({ base: '', path: H, share: 'share.jpg', hero: preload('house', 1600, split), body: homesPage(c),
  title: `House Construction and Architecture in ${city} | ${name}`,
  desc: `${name} designs and builds family homes in ${city}. Itemized BOQ, fixed-price contract, soil test to key handover. See the cost per sq. ft. for your plot.`,
  graph: [business, site, crumbs([['Home', '/'], ['Home construction', H]]), service('Home construction', H, 'Architecture, civil construction and interiors on a fixed-price contract.'), photo('house', 1600, 1068, 'Contemporary two-storey brick house behind a planted front garden'), faqLd(faqs, H)] }));
put('photo-credits.html', page({ base: '', path: '/photo-credits.html', share: 'share-dpr.jpg', hero: '', body: creditsPage(c, credits), title: `Photo credits | ${name}`, desc: `Sources and licences for the photographs on the ${name} website.`, graph: [site, crumbs([['Home', '/'], ['Photo credits', '/photo-credits.html']])] }));

for (const p of pages) {
  const path = '/' + p.file, g = p.kind === 'guide', [w, h, alt] = photos[p.img];
  const hub = { dpr: ['DPR surveys', D], home: ['Home construction', H], guide: ['Guides', '/guides.html'] }[p.kind];
  put(p.file, page({ base: '', path, share: p.kind === 'home' || (g && !/dpr/.test(p.file)) ? 'share.jpg' : 'share-dpr.jpg', hero: preload(p.img, w, '(min-width:64rem) 46vw, 92vw'), body: detailPage(c, p), title: p.title, desc: p.desc,
    graph: [business, site, crumbs([['Home', '/'], hub, [p.nav, path]]), photo(p.img, w, h, alt), faqLd(p.faqs, path),
      g ? { '@type': 'Article', '@id': U + path + '#article', headline: p.h1, description: p.desc, image: `${U}/img/${p.img}-${w}.webp`, datePublished: c.updated, dateModified: c.updated, inLanguage: 'en-IN', author: { '@id': U + '/#business' }, publisher: { '@id': U + '/#business' }, mainEntityOfPage: U + path } : service(p.h1, path, p.desc)] }));
}
put('guides.html', page({ base: '', path: '/guides.html', share: 'share.jpg', hero: '', body: guidesPage(c), title: `Building Cost, Contract and DPR Guides | ${name}`, desc: `Practical guides from ${name}: house construction cost in ${city}, turnkey contracts, building documents, DPR contents and a monsoon checklist for homes.`,
  graph: [business, site, crumbs([['Home', '/'], ['Guides', '/guides.html']]), { '@type': 'ItemList', itemListElement: of('guide').map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.nav, url: U + '/' + p.file })) }] }));

// Demo CRM at /admin: made-up leads only, kept in the visitor's browser. Not linked from the site and not indexed.
fs.mkdirSync(new URL('admin/', out), { recursive: true }); put('admin/index.html', read('./src/admin.html'));

put('favicon.svg', '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><path fill="#0b5a3c" d="M0 0h32v32H0z"/><path fill="#fff" d="M7 25V13l9-6 9 6v12h-6v-7h-6v7z"/></svg>');
put('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${U}/sitemap.xml\n`);
put('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${['/', D, H, '/guides.html', ...pages.map(p => '/' + p.file)].map(p => `<url><loc>${U + p}</loc><lastmod>${c.updated}</lastmod></url>`).join('')}</urlset>
`);

const missing = ['street', 'postalCode', 'phone', 'whatsapp', 'email', 'formEndpoint', 'rating'].filter(k => !c[k]); if (U.endsWith('.example')) missing.unshift('siteUrl');
console.log('Built dist/.' + (missing.length ? ' Still to fill in site.config.mjs: ' + missing.join(', ') : ''));
