// node build.mjs && node test.mjs
import assert from 'node:assert/strict'; import fs from 'node:fs';
import { estimate, FINISHES } from './src/boq.js'; import { specPdf } from './src/pdf.js';
for (const finish of Object.keys(FINISHES)) for (const floors of [1, 2, 3, 4]) for (const plot of [600, 1200, 1201, 2400, 4800, 10000]) {
  const e = estimate({ plot, floors, finish }); assert.equal(e.lines.reduce((s, l) => s + l.amount, 0), e.total); assert.equal(e.builtUp, e.footprint * floors); assert(Math.abs(e.lines.reduce((s, l) => s + l.share, 0) - 1) < 1e-9);
}
assert.equal(estimate({ plot: 'x', floors: 9, finish: 'nope' }).plot, 600);
const pdf = specPdf(estimate({ plot: 2400, floors: 2, finish: 'signature' }), { name: 'Sukhi Homes', city: 'B', region: 'K' }); assert(!/[^\x00-\x7f]/.test(pdf)); assert.equal(pdf.slice(+pdf.match(/startxref\n(\d+)/)[1]).slice(0, 4), 'xref');
const banned = /\b(elevat(?:e|es|ed|ing)|unleash|realm|seamless(?:ly)?|cutting-edge|testament|tapestry|dream home|transform your space|delve)\b/i;
const files = ['index.html', 'dpr-surveys.html', 'home-construction.html', 'photo-credits.html'];
for (const f of files) { const h = fs.readFileSync('dist/' + f, 'utf8'), live = h.replace(/<template[\s\S]*?<\/template>/g, '');
  assert(!banned.test(h), f + ' banned: ' + h.match(banned)?.[0]); assert.equal((live.match(/<h1/g) || []).length, 1, f + ' h1');
  JSON.parse(h.match(/ld\+json">([\s\S]*?)<\/script>/)[1]); assert(!/<img(?![^>]*\balt="[^"]+")/.test(h)); assert(!/undefined|NaN|\[object/.test(h), f);
  const ids = [...live.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]); assert.equal(new Set(ids).size, ids.length, f + ' duplicate id');
  for (const [, u] of h.matchAll(/(?:href|src)="(?!https?:|#|tel:|mailto:|data:)([^"#]+)/g)) assert(fs.existsSync(new URL(u, new URL('./dist/' + f, import.meta.url))), f + ' -> ' + u);
  for (const [, id] of live.matchAll(/href="#([^"]+)"/g)) assert(ids.includes(id), f + ' #' + id);
  for (const [, p, id] of h.matchAll(/href="([a-z-]+\.html)#([^"]+)"/g)) assert(fs.readFileSync('dist/' + p, 'utf8').includes(`id="${id}"`), f + ' ' + p + '#' + id);
  console.log(f, 'title', h.match(/<title>(.*?)</)[1].length, 'desc', h.match(/description" content="(.*?)"/)[1].length); }
console.log('all checks passed');
