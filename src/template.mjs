import { services, stages, checks, faqs, homeFaqs } from '../content/copy.mjs';
import { dprTypes, dprSteps, dprOutputs, dprFaqs, clients } from '../content/dpr.mjs';
import { photos } from '../content/photos.mjs';
import { of } from './pages.mjs';
import { projects } from '../content/projects.mjs';
import { FINISHES, FLOORS, estimate, inr, lakh } from './boq.js';
export const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
export const srcset = (id, w) => [640, 1024, 1600, 2400].filter(x => x <= w).map(x => `img/${id}-${x}.webp ${x}w`).join(', ');
const img = (id, w, h, alt, sizes, eager) => `<img src="img/${id}-1024.webp" srcset="${srcset(id, w)}" sizes="${sizes}" width="${w}" height="${h}" alt="${esc(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"'}>`;
const mark = '<svg viewBox="0 0 32 32" aria-hidden="true"><path fill="#0b5a3c" d="M0 0h32v32H0z"/><path fill="#fff" d="M7 25V13l9-6 9 6v12h-6v-7h-6v7z"/></svg>';
const ico = { wa: '<path d="M4 20l1.200-4A8 8 0 1 1 8.200 18.900z"/><path d="M9 9c0 3.500 2.500 6 6 6l1-1.600-2.200-1-.9.900c-1-.4-1.800-1.200-2.200-2.200l.9-.9-1-2.200z"/>', tel: '<path d="M5 4h4l1.500 5-2.500 1.500a11 11 0 0 0 5.500 5.500L15 13.500l5 1.500v4a1.500 1.500 0 0 1-1.500 1.500A15 15 0 0 1 3.500 5.500 1.500 1.500 0 0 1 5 4z"/>', pin: '<path d="M12 21s7-6.200 7-11.500A7 7 0 0 0 5 9.500C5 14.800 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.500"/>', menu: '<path d="M4 7h16M4 12h16M4 17h16"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>', chev: '<path d="M5 9l7 7 7-7"/>' };
const i = (n, s = 24) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ico[n]}</svg>`;
const pic = (id, sizes, eager) => { const [w, h, alt] = photos[id]; return img(id, w, h, alt, sizes, eager); };
const HOMES = 'home-construction.html', DPR = 'dpr-surveys.html';
const COST = HOMES + '#cost', GUIDES = 'guides.html', links = k => of(k).map(p => [p.file, p.nav]);
const nav = [[DPR, 'DPR surveys', links('dpr')], [HOMES, 'Home construction', links('home')], [COST, 'Cost calculator'], [GUIDES, 'Guides', links('guide')]];
const detail = { bridge: 'road-bridge-dpr.html', station: 'topographic-land-survey.html', check: 'building-housing-dpr.html', water: 'water-drainage-dpr.html', newhome: 'architecture-house-plans.html', living: 'home-interiors.html', kitchen: 'kitchens-joinery.html', court: 'courtyards-terraces-waterproofing.html' };
const cards = l => l.map((s, k) => `<li id="w-${s.img}">${img(s.img, s.w, s.h, s.alt, k % 4 === 0 || k % 4 === 3 ? '(min-width:64rem) 48rem, (min-width:48rem) 48vw, 92vw' : '(min-width:64rem) 40rem, (min-width:48rem) 48vw, 92vw')}<h3>${s.t || s.name}</h3>${s.facts ? `<p><b>${s.facts}</b></p>` : ''}<p>${s.d}</p>${detail[s.img] && s.t ? `<a class="go" href="${detail[s.img]}">${of('dpr').concat(of('home')).find(p => p.file === detail[s.img]).nav} in detail</a>` : ''}</li>`).join('');


const faq = (l, h = 'Common questions') => `<section class="sec wrap" id="questions" aria-labelledby="h-f"><div class="faq"><h2 id="h-f">${h}</h2><div>${l.map((f, k) => `<details name="faq"${k ? '' : ' open'}><summary><h3>${f.q}</h3>${i('chev', 20)}</summary><p>${f.a}</p></details>`).join('')}</div></div></section>`;
const steps = l => `<ol class="stg${l[0].time ? '' : ' nt'}">${l.map((s, k) => `<li><span class="n" aria-hidden="true">${k + 1}</span><h3>${s.t}</h3><p class="d">${s.d}</p><p class="get"><b>You get:</b> ${s.get}</p>${s.time ? `<span class="time">${s.time}</span>` : ''}</li>`).join('')}</ol>`;
const NEEDS = ['DPR or land survey', 'Home construction', 'Interiors', 'Something else'];
const contact = ({ h, p, need, org, place, hint, btn, photo }) => `<section class="sec wash" id="contact" aria-labelledby="h-v"><div class="wrap con"><div class="con-p">${photo}</div>
<div><h2 id="h-v">${h}</h2><p class="soft" style="margin-top:.8rem">${p}</p>
<form id="visit"><div class="two-f"><label>Name<input name="name" autocomplete="name" required></label><label>Phone<input name="phone" type="tel" autocomplete="tel" inputmode="tel" pattern="[+0-9 \\-]{10,16}" title="A phone number with at least 10 digits" required></label></div>
${org ? '<label><span>Organisation <small>(optional)</small></span><input name="org" autocomplete="organization"></label>' : ''}
<div class="two-f"><label>What do you need?<select name="need">${NEEDS.map(n => `<option${n === need ? ' selected' : ''}>${n}</option>`).join('')}</select></label><label>${place}<input name="plot" placeholder="${hint}"></label></div>
<label><span>Message <small>(optional)</small></span><textarea name="message" rows="3"></textarea></label><button class="btn" type="submit">${btn}</button><p class="msg" role="status"></p></form></div></div></section>`;
const quality = () => `<section class="site" id="quality" aria-labelledby="h-q">${img('site', 2400, 1600, 'Site worker checking a mat of reinforcement steel before concrete is poured', '(min-width:64rem) 78vw, 100vw')}<div class="wrap"><div class="site-t"><h2 id="h-q">We show you the work before we cover it</h2><p>Most problems in a house start in places the owner never saw. You get photos and test results before the concrete, plaster or tile goes on.</p><ul>${checks.map(x => `<li><h3>${x.t}</h3><p>${x.d}</p></li>`).join('')}</ul></div></div></section>`;
const guideList = l => `<ul class="gl">${l.map(p => `<li><a href="${p.file}"><h3>${p.nav}</h3><p>${p.lead}</p></a></li>`).join('')}</ul>`;
const hero = ({ h, p, a, photo, cls = '' }) => `<section class="hero ${cls}" aria-labelledby="h1"><div class="hero-t"><h1 id="h1">${h}</h1><p>${p}</p><div class="acts">${a}</div></div><div class="hero-p">${photo}</div></section>`;

function shell(c, here, main) {
  const wa = c.whatsapp ? `https://wa.me/${c.whatsapp}?text=${encodeURIComponent('Hello, I would like to talk about a project.')}` : '#visit', tel = c.phone ? `tel:${c.phone}` : '#visit';
  const logo = `<a class="logo" href="index.html" aria-label="${c.name}, home">${mark}${c.name}</a>`, cur = h => h === here ? ' aria-current="page"' : '';
  return `<header class="hd"><div class="wrap">${logo}<nav class="nav" aria-label="Main"><ul>${nav.map(([h, t, sub]) => `<li${sub ? ' class="has"' : ''}><a href="${h}"${cur(h)}>${t}${sub ? i('chev', 14) : ''}</a>${sub ? `<ul>${sub.map(([u, n]) => `<li><a href="${u}"${cur(u)}>${n}</a></li>`).join('')}</ul>` : ''}</li>`).join('')}</ul></nav><a class="btn" href="#contact">Contact us</a><button class="mb" type="button" data-menu aria-haspopup="dialog" aria-label="Open menu">${i('menu')}</button></div></header>
<main id="top">${main}</main>
<footer class="ft"><div class="wrap"><div>${logo}<p style="margin-top:.8rem;max-width:30ch">DPR surveys, architecture and home construction. Based in ${c.city}.</p></div>
${[['DPR surveys', DPR, 'dpr'], ['Home construction', HOMES, 'home'], ['Guides', GUIDES, 'guide']].map(([t, h, k]) => `<div><h2><a href="${h}">${t}</a></h2><ul>${links(k).map(([u, n]) => `<li><a href="${u}">${n}</a></li>`).join('')}${k === 'home' ? `<li><a href="${COST}">Cost calculator</a></li>` : ''}</ul></div>`).join('\n')}
<div class="wide"><h2>Home construction areas</h2><ul class="areas">${c.areas.map(a => `<li>${a.places}</li>`).join('')}</ul></div>
<div><h2>Contact</h2><address>${c.street ? c.street + '<br>' : ''}${c.city}${c.postalCode ? ' ' + c.postalCode : ''}, ${c.region}<br>${c.hours.text}</address><ul>${c.phone ? `<li><a href="${tel}">${c.phone}</a></li>` : ''}${c.email ? `<li><a href="mailto:${c.email}">${c.email}</a></li>` : ''}<li><a href="#contact">Send a message</a></li></ul></div>
<p class="end">© ${new Date().getFullYear()} ${c.name}. ${projects.length ? 'Some photographs are' : 'Photographs are'} illustrative. <a href="photo-credits.html">Photo credits</a></p></div></footer>
<nav class="qb" aria-label="Quick contact"><a href="${wa}">${i('wa')}WhatsApp</a><a href="${tel}">${i('tel')}Call engineer</a><a href="#visit">${i('pin')}Site visit</a></nav>
<dialog class="menu" aria-label="Menu"><div class="bar"><span class="logo">${mark}${c.name}</span><button class="mb" type="button" data-close aria-label="Close menu">${i('x')}</button></div><nav aria-label="Menu">${nav.map(([h, t, sub]) => `<a href="${h}"${cur(h)}>${t}</a>${sub ? `<ul>${sub.map(([u, n]) => `<li><a href="${u}"${cur(u)}>${n}</a></li>`).join('')}</ul>` : ''}`).join('')}<a href="#contact">Contact</a></nav></dialog>`;
}

export const indexPage = c => shell(c, 'index.html', `
<section class="wrap intro" aria-labelledby="h1"><h1 id="h1">We survey the ground and build the home</h1><p>DPR surveys for roads, water, land and building projects. Design, construction and interiors for homes in ${c.city}.</p></section>
<div class="duo wrap">${[[DPR, 'survey', 2400, 1800, 'Total station on a tripod overlooking a housing development under construction', 'DPR surveys', 'Site surveys, drawings, quantities and cost estimates, brought together in one Detailed Project Report.', 'See DPR surveys'], [HOMES, 'house', 1600, 1068, 'Contemporary two-storey brick house behind a planted front garden', 'Home construction', 'Architecture, civil work and interiors under one fixed-price contract, with every item listed in the BOQ.', 'See home construction']].map(([h, id, w, ht, alt, t, d, l]) => `<article class="${id}"><a href="${h}">${img(id, w, ht, alt, '(min-width:48rem) 48vw, 92vw', 1)}<h2>${t}</h2><p>${d}</p><span class="go">${l}</span></a></article>`).join('')}</div>
<section class="sec wrap" id="work" aria-labelledby="h-a"><h2 id="h-a">All our work</h2>
${[['Homes and interiors', HOMES, services, `<a class="go" href="${HOMES}#cost">Calculate your building cost</a>`], ['Surveys and project reports', DPR, dprTypes, `<a class="go" href="${DPR}#process">How a DPR comes together</a>`]].map(([t, page, l, more]) => `<div class="grp"><div class="grp-h"><h3>${t}</h3>${more}</div><ul class="all">${l.map(x => `<li><a href="${detail[x.img]}">${img(x.img, x.w, x.h, x.alt, '(min-width:64rem) 19rem, (min-width:30rem) 45vw, 92vw')}<h4>${x.t}</h4><p>${x.d}</p></a></li>`).join('')}</ul></div>`).join('')}</section>
<section class="sec wrap flush" aria-labelledby="h-w"><div class="faq"><h2 id="h-w">Who we work with</h2><dl class="who">${clients.map(x => `<div><dt>${x.t}</dt><dd>${x.d}</dd></div>`).join('')}</dl></div></section>
${quality()}
<section class="sec wrap" id="process" aria-labelledby="h-r"><div class="head two"><h2 id="h-r">How we take a house from plot to keys</h2><p>Plan for 12 to 16 months. You pay for each construction stage after it passes inspection.</p></div>${steps(stages)}<p style="margin-top:1.5rem">For surveys and reports, see <a href="${DPR}#process">how a DPR comes together</a>.</p></section>
<section class="sec wash" id="guides" aria-labelledby="h-g"><div class="wrap"><div class="head two"><h2 id="h-g">Before you build or tender</h2><p>Practical guides on cost, contracts, documents, reports and rain.</p></div>${guideList(of('guide'))}</div></section>
${faq(homeFaqs)}
${contact({ h: 'Tell us about your project', p: 'Say where it is and what you need. An engineer will call to go through it with you.', need: NEEDS[0], org: 1, place: 'Location', hint: 'Village, town or area', btn: 'Send', photo: pic('road', '(min-width:64rem) 60rem, 92vw') })}`);

export const dprPage = c => shell(c, DPR, `
${hero({ cls: 'h-dpr', h: 'DPR surveys, from first level to final report', p: 'Field surveys, design drawings, quantities and cost estimates for Detailed Project Reports.', a: '<a class="btn" href="#contact">Request a quote</a><a class="btn alt" href="#process">How it works</a>', photo: img('survey', 2400, 1800, 'Total station on a tripod overlooking a housing development under construction', '(min-width:64rem) 62vw, 100vw', 1) })}
${c.dprBenchmarks.length ? `<section class="facts" aria-label="At a glance"><ul class="wrap">${c.dprBenchmarks.map(b => `<li><b>${b.n}</b><span>${b.t}</span></li>`).join('')}</ul></section>` : ''}
<section class="sec wrap" id="services" aria-labelledby="h-s"><div class="head two"><h2 id="h-s">What we survey</h2><p>Order the full report, or only the field survey and drawings.</p></div><ul class="svc">${cards(dprTypes)}</ul></section>
<section class="band" aria-labelledby="h-o"><div class="wrap"><h2 id="h-o">What you receive</h2><ul>${dprOutputs.map(x => `<li><h3>${x.t}</h3><p>${x.d}</p></li>`).join('')}</ul></div></section>
<section class="sec wrap" id="process" aria-labelledby="h-r"><div class="head two"><h2 id="h-r">How a DPR comes together</h2><p>The time it takes depends on the area, terrain and studies needed. You get dates with the quote.</p></div>${steps(dprSteps)}</section>
${faq(dprFaqs, 'DPR questions').replace('sec wrap', 'sec wrap flush')}
${contact({ h: 'Request a survey quote', p: 'Send the location and the purpose of the report. If you have terms of reference or a tender, mention it here.', need: NEEDS[0], org: 1, place: 'Location and area or length', hint: '4 km road, Hoskote', btn: 'Request a quote', photo: img('road', 1600, 1204, 'New road alignment cut through a wooded hillside in India', '(min-width:64rem) 60rem, 92vw') })}`);

export function homesPage(c) {
  const e = estimate({ plot: 2400, floors: 2, finish: 'signature' });
  return shell(c, HOMES, `
${hero({ h: 'Homes built right, from the soil up', p: `Architecture, construction and interiors in ${c.city}, under one fixed-price contract.`, a: '<a class="btn" href="#contact">Book a site visit</a><a class="btn alt" href="#cost">Calculate your cost</a>', photo: img('house', 1600, 1068, 'Contemporary two-storey brick house behind a planted front garden', '(min-width:64rem) 62vw, 100vw', 1) })}
<section class="facts" aria-label="At a glance"><ul class="wrap">${c.benchmarks.map(b => `<li><b>${b.n}</b><span>${b.t}</span></li>`).join('')}</ul></section>
<section class="sec wrap" id="services" aria-labelledby="h-s"><div class="head two"><h2 id="h-s">What we build</h2><p>Hire us for the whole house or for one part of it. The same engineers run both.</p></div><ul class="svc">${cards(services)}</ul></section>
${projects.length ? `<section class="sec wrap" id="projects" aria-labelledby="h-p" style="padding-top:0"><div class="head"><h2 id="h-p">Projects</h2></div><ul class="svc">${cards(projects)}</ul></section>` : ''}

${quality()}

<section class="sec wrap" id="process" aria-labelledby="h-r"><div class="head two"><h2 id="h-r">From empty plot to house keys</h2><p>Plan for 12 to 16 months. You pay for each construction stage after it passes inspection.</p></div>${steps(stages)}</section>

<section class="sec wash" id="cost" aria-labelledby="h-c"><div class="wrap"><div class="head two"><h2 id="h-c">What will your house cost?</h2><p>Enter your plot and choose a finish. You will see our rate for each trade, not just a total.</p></div>
<div class="calc"><form id="est"><div><label class="lab" for="plot">Plot area</label><div class="area"><input id="plot" type="number" inputmode="numeric" min="600" max="10000" value="2400"><span>sq. ft.</span></div><input id="plot-r" type="range" min="600" max="10000" step="50" value="2400" aria-label="Plot area slider"></div>
<fieldset><legend>Floors</legend><div class="seg">${Object.entries(FLOORS).map(([k, t]) => `<label class="opt"><input type="radio" name="floors" value="${k}" ${k == 2 ? 'checked' : ''}>${t}</label>`).join('')}</div></fieldset>
<fieldset><legend>Finish</legend><div class="fin">${Object.entries(FINISHES).map(([k, f]) => `<label class="opt"><input type="radio" name="finish" value="${k}" ${k === 'signature' ? 'checked' : ''}><b>${f.name}</b><span>${f.note}</span></label>`).join('')}</div></fieldset></form>
<div class="res"><span class="soft">Estimated cost</span><strong class="tot" id="o-total">${lakh(e.total)}</strong><p id="o-sub">${e.builtUp.toLocaleString('en-IN')} sq. ft. built-up at ${inr(e.perSqft)} per sq. ft.</p>
<table class="boq"><caption class="vh">Cost by trade</caption><thead><tr><th scope="col">Trade</th><th scope="col" class="r rate">Per sq. ft.</th><th scope="col" class="r">Amount</th></tr></thead><tbody>${e.lines.map(l => `<tr data-k="${l.key}"><th scope="row"><b>${esc(l.label)}</b><span>${l.spec}</span><i class="m" aria-hidden="true"><i style="width:${l.share * 100}%"></i></i></th><td class="r rate">${inr(l.rate)}</td><td class="r amt">${inr(l.amount)}</td></tr>`).join('')}</tbody></table>
<p class="fine">Includes material, labour and supervision, with <span id="o-cov">${Math.round(e.cov * 100)}%</span> of the plot built on. GST, approval fees, compound wall, borewell and lift are extra. Your contract price comes from a measured BOQ.</p><div class="acts"><button class="btn" type="button" id="o-pdf">Download as PDF</button><a class="btn alt" id="o-send" href="#contact">Discuss this estimate</a></div><span class="vh" role="status" id="o-live"></span></div></div></div></section>


${faq(faqs)}
${contact({ h: 'Book a site visit', p: 'An engineer spends about an hour on your plot, takes levels, checks the drains and tells you what to expect.', need: NEEDS[1], place: 'Plot size and area', hint: '30 × 40, Jakkur', btn: 'Request a visit', photo: img('living', 1600, 1070, 'Double-height living room with a tall window facing trees', '(min-width:64rem) 60rem, 92vw') })}`);
}

export const creditsPage = (c, credits) => shell(c, '', `<section class="sec wrap" aria-labelledby="h1"><h1 id="h1">Photo credits</h1><p class="soft" style="margin:1.25rem 0 2.5rem">These photographs are illustrative and do not show ${c.name} projects. Some have been cropped and resized.</p><ul class="cred">${credits.map(x => `<li><b>${x.t}</b><span>${x.by}</span><span><a href="${x.src}">Source</a> · <a href="${x.lu}">${x.l}</a></span></li>`).join('')}</ul></section>
${contact({ h: 'Tell us about your project', p: 'Say where it is and what you need. An engineer will call to go through it with you.', need: NEEDS[0], org: 1, place: 'Location', hint: 'Village, town or area', btn: 'Send', photo: img('survey', 2400, 1800, 'Total station on a tripod overlooking a housing development under construction', '(min-width:64rem) 60rem, 92vw') })}`);

export const detailPage = (c, p) => {
  const hub = { dpr: [DPR, 'DPR surveys'], home: [HOMES, 'Home construction'], guide: [GUIDES, 'Guides'] }[p.kind], g = p.kind === 'guide', dpr = p.kind === 'dpr';
  const rel = [...of(p.kind).filter(x => x !== p), ...(g ? [] : of('guide').filter(x => dpr ? /dpr/.test(x.file) : /cost|turnkey|monsoon/.test(x.file)))].slice(0, 6);
  return shell(c, p.file, `
<nav class="wrap crumb" aria-label="Breadcrumb"><ol><li><a href="index.html">Home</a></li><li><a href="${hub[0]}">${hub[1]}</a></li><li aria-current="page">${p.nav}</li></ol></nav>
<section class="wrap ph" aria-labelledby="h1"><div><h1 id="h1">${p.h1}</h1><p>${p.lead}</p>${g ? `<p class="by">By ${c.name}. Updated <time datetime="${c.updated}">${new Date(c.updated).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</time>.</p>` : `<div class="acts"><a class="btn" href="#contact">${dpr ? 'Request a quote' : 'Book a site visit'}</a>${dpr ? '' : `<a class="btn alt" href="${COST}">Calculate your cost</a>`}</div>`}</div>${pic(p.img, '(min-width:64rem) 46vw, 92vw', 1)}</section>
<div class="wrap art"><aside><nav aria-label="On this page"><h2>On this page</h2><ul>${p.sections.map(s => `<li><a href="#${s.id}">${s.h}</a></li>`).join('')}<li><a href="#questions">Common questions</a></li></ul></nav></aside>
<article>${p.sections.map(s => `<section aria-labelledby="${s.id}"><h2 id="${s.id}">${s.h}</h2>${s.html}</section>`).join('')}</article></div>
${faq(p.faqs).replace('sec wrap', 'sec wrap flush')}
<section class="sec wrap flush" aria-labelledby="h-m"><h2 id="h-m" style="margin-bottom:2rem">${g ? 'More guides' : 'Related work and guides'}</h2>${guideList(rel)}</section>
${contact({ h: g ? 'Talk to an engineer' : dpr ? 'Request a quote' : 'Book a site visit', p: 'Say where the project is and what you need. An engineer will call to go through it with you.', need: dpr || /dpr/.test(p.file) ? NEEDS[0] : /interior|kitchen/.test(p.file) ? NEEDS[2] : NEEDS[1], org: dpr, place: 'Location and size', hint: dpr ? '4 km road, Hoskote' : '30 × 40, Jakkur', btn: 'Send', photo: pic(p.img === 'site' ? 'survey' : 'site', '(min-width:64rem) 60rem, 92vw') })}`);
};
export const guidesPage = c => shell(c, GUIDES, `<section class="wrap intro" aria-labelledby="h1"><h1 id="h1">Guides for building and project work</h1><p>Costs, contracts, paperwork and site checks, explained for people who are about to spend real money.</p></section>
<section class="wrap" style="padding-bottom:var(--sec)" aria-label="All guides">${guideList(of('guide')).replace(/h3>/g, 'h2>')}</section>
<section class="sec wash" aria-labelledby="h-d"><div class="wrap"><h2 id="h-d" style="margin-bottom:2rem">Our services in detail</h2>${guideList([...of('dpr'), ...of('home')])}</div></section>
${contact({ h: 'Ask an engineer', p: 'If your question is not answered here, send it to us.', need: NEEDS[3], place: 'Location', hint: 'Village, town or area', btn: 'Send', photo: pic('site', '(min-width:64rem) 60rem, 92vw') }).replace('sec wash', 'sec')}`);
