// Reads content/pages/*.md: a "key: value" header, then ## headings, paragraphs, - or 1. lists, | tables |, > notes and ?? questions.
import fs from 'node:fs';
import { FINISHES, FLOORS, estimate, inr, lakh } from './boq.js';
const dir = new URL('../content/pages/', import.meta.url);
const e = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const inline = s => e(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2">$1</a>');
const table = rows => { const [h, ...b] = rows; return `<div class="tb" tabindex="0" role="region" aria-label="Table: ${e(h.filter(Boolean).join(', ')).replace(/"/g, '&quot;')}"><table role="table"><thead role="rowgroup"><tr role="row">${h.map(c => c ? `<th scope="col" role="columnheader">${inline(c)}</th>` : '<td role="cell"></td>').join('')}</tr></thead><tbody role="rowgroup">${b.map(r => `<tr role="row">${r.map((c, i) => i ? `<td role="cell" data-l="${e(h[i]).replace(/"/g, '&quot;')}">${inline(c)}</td>` : `<th scope="row" role="rowheader">${inline(c)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`; };
// Tables worked out from the calculator, so the guide and the calculator can never disagree.
const live = {
  costs: () => table([['Plot and floors', 'Built-up area', ...Object.values(FINISHES).map(f => f.name)], ...[[600, 2], [1200, 1], [1200, 2], [1200, 3], [2400, 2], [2400, 3]].map(([plot, floors]) => { const x = Object.keys(FINISHES).map(finish => estimate({ plot, floors, finish })); return [`${({ 600: '20 × 30', 1200: '30 × 40', 2400: '40 × 60' })[plot]}, ${FLOORS[floors]}`, x[0].builtUp.toLocaleString('en-IN') + ' sq. ft.', ...x.map(y => lakh(y.total))]; })]),
  split: () => { const x = Object.keys(FINISHES).map(finish => estimate({ plot: 1200, floors: 2, finish })); return table([['Rate per sq. ft.', ...x.map(y => y.finish)], ...x[0].lines.map((l, i) => [l.label, ...x.map(y => inr(y.lines[i].rate))]), ['Total', ...x.map(y => inr(y.perSqft))]]); },
};
const block = b => {
  const l = b.split('\n'); let m;
  if ((m = b.match(/^\{\{(\w+)\}\}$/))) return live[m[1]]();
  const out = []; let i = 0;
  const take = re => { const r = []; while (i < l.length && re.test(l[i])) r.push(l[i++].replace(re, '')); return r; };
  while (i < l.length) {
    if (l[i].startsWith('|')) { const r = []; while (l[i]?.startsWith('|')) r.push(l[i++].replace(/^\||\|$/g, '').split('|').map(c => c.trim())); out.push(table(r)); }
    else if (l[i].startsWith('- ')) out.push(`<ul>${take(/^- /).map(x => `<li>${inline(x)}</li>`).join('')}</ul>`);
    else if (/^\d+\. /.test(l[i])) out.push(`<ol>${take(/^\d+\. /).map(x => `<li>${inline(x)}</li>`).join('')}</ol>`);
    else if (l[i].startsWith('> ')) out.push(`<p class="note">${inline(l[i++].slice(2))}</p>`);
    else if (/^\{\{/.test(l[i])) out.push(live[l[i++].slice(2, -2)]());
    else if (l[i].trim()) out.push(`<p>${inline(l[i++])}</p>`); else i++;
  }
  return out.join('');
};
export const pages = fs.readdirSync(dir).filter(f => f.endsWith('.md')).map(f => {
  const [, head, text] = fs.readFileSync(new URL(f, dir), 'utf8').match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  const meta = Object.fromEntries(head.split('\n').map(x => [x.slice(0, x.indexOf(':')), x.slice(x.indexOf(':') + 1).trim()]));
  const [main, ...qs] = text.split(/^\?\? /m);
  const sections = main.split(/^## /m).slice(1).map((s, k) => { const n = s.indexOf('\n'); return { id: 's' + (k + 1), h: s.slice(0, n).trim(), html: block(s.slice(n + 1).trim()) }; });
  return { ...meta, file: f.replace('.md', '.html'), sections, faqs: qs.map(q => { const n = q.indexOf('\n'); return { q: q.slice(0, n).trim(), a: q.slice(n + 1).trim() }; }) };
});
const order = ['road-bridge-dpr', 'topographic-land-survey', 'water-drainage-dpr', 'building-housing-dpr', 'architecture-house-plans', 'home-interiors', 'kitchens-joinery', 'courtyards-terraces-waterproofing', 'guide-house-construction-cost-bengaluru', 'guide-what-is-a-dpr', 'guide-turnkey-vs-labour-contract', 'guide-documents-before-building', 'guide-monsoon-waterproofing-checklist'];
const at = p => { const k = order.indexOf(p.file.replace('.html', '')); return k < 0 ? 99 : k; };
pages.sort((a, b) => at(a) - at(b));
export const of = kind => pages.filter(p => p.kind === kind);
