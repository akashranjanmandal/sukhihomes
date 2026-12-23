// One-page A4 specification sheet written straight to PDF, so no library has to load.
export function specPdf(e, biz) {
  const n = v => Math.round(v).toLocaleString('en-IN'), rs = v => 'Rs ' + n(v), out = [];
  const esc = s => String(s).replace(/[₹]/g, 'Rs ').replace(/×/g, 'x').replace(/[–—]/g, '-').replace(/[^\x20-\x7e]/g, '').replace(/([\\()])/g, '\\$1');
  const text = (x, y, s, sz = 9.5, f = 'F1', c = '0.09 0.09 0.08') => out.push(`BT ${c} rg /${f} ${sz} Tf ${x} ${y} Td (${esc(s)}) Tj ET`);
  const mono = (r, y, s, sz = 9.5) => text(r - String(s).length * sz * .6, y, s, sz, 'F3');
  const rule = (y, w = .5) => out.push(`0.09 0.09 0.08 RG ${w} w 48 ${y} m 547 ${y} l S`);
  text(48, 780, biz.name, 20, 'F2'); text(48, 762, 'Construction estimate and specification sheet', 10); mono(547, 780, new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }), 9);
  rule(748, 1.2);
  let y = 726;
  [['Plot area', n(e.plot) + ' sq ft'], ['Floors', { 1: 'Ground only', 2: 'Ground + 1', 3: 'Ground + 2', 4: 'Ground + 3' }[e.floors]], ['Finish', e.finish], ['Footprint', `${n(e.footprint)} sq ft (${Math.round(e.cov * 100)}% of plot, after typical setbacks)`], ['Built-up area', n(e.builtUp) + ' sq ft']].forEach(([a, b]) => { text(48, y, a, 9.5); text(170, y, b, 9.5, 'F3'); y -= 16; });
  y -= 14; text(48, y, 'Bill of Quantities, by trade', 14, 'F2'); y -= 20; text(48, y, 'Item and specification', 8.5); mono(400, y, 'Rs/sq ft', 8.5); mono(492, y, 'Amount', 8.5); mono(547, y, 'Share', 8.5); y -= 8; rule(y);
  e.lines.forEach(l => { y -= 18; text(48, y, l.label, 10.5, 'F4'); mono(400, y, n(l.rate)); mono(492, y, rs(l.amount)); mono(547, y, (l.share * 100).toFixed(0) + '%'); y -= 13; text(48, y, l.spec, 8.5); y -= 9; rule(y, .25); });
  y -= 22; text(48, y, 'Estimated total', 12, 'F4'); mono(547, y, rs(e.total), 13); y -= 15; text(48, y, `Works out to ${rs(e.perSqft)} per sq ft of built-up area.`, 9); y -= 12; rule(y, 1.2);
  y -= 24; text(48, y, 'Main materials, approximate', 14, 'F2'); y -= 18;
  [['Concrete (M25)', n(e.qty.concrete) + ' cubic metres'], ['Reinforcement (Fe-550D)', e.qty.steel + ' tonnes'], ['Cement (OPC 53 and PPC)', n(e.qty.cement) + ' bags of 50 kg']].forEach(([a, b]) => { text(48, y, a); text(220, y, b, 9.5, 'F3'); y -= 15; });
  y -= 14; text(48, y, 'Read this before you compare quotes', 14, 'F2'); y -= 18;
  ['Rates include material, labour and site supervision.', 'Not included: GST, approval fees, compound wall, borewell, lift and loose furniture.', 'Soil type, long spans and basements change the structure line. We confirm it after a trial pit.', 'This is a first estimate, not an offer. The contract price comes from a measured BOQ on signed drawings.', 'Check the permitted floor area and number of floors for your plot with the local authority.'].forEach(s => { text(48, y, '-  ' + s, 9); y -= 14; });
  text(48, 44, [biz.city + ', ' + biz.region, biz.phone, biz.email].filter(Boolean).join('   |   '), 8.5);
  const body = out.join('\n'), font = b => `<</Type/Font/Subtype/Type1/BaseFont/${b}/Encoding/WinAnsiEncoding>>`;
  const obj = ['<</Type/Catalog/Pages 2 0 R>>', '<</Type/Pages/Kids[3 0 R]/Count 1>>', '<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]/Contents 4 0 R/Resources<</Font<</F1 5 0 R/F2 6 0 R/F3 7 0 R/F4 8 0 R>>>>>>', `<</Length ${body.length}>>\nstream\n${body}\nendstream`, font('Helvetica'), font('Helvetica-Bold'), font('Courier'), font('Helvetica-Bold')];
  let pdf = '%PDF-1.4\n'; const at = [];
  obj.forEach((o, i) => { at.push(pdf.length); pdf += `${i + 1} 0 obj\n${o}\nendobj\n`; });
  const xref = pdf.length; pdf += `xref\n0 ${obj.length + 1}\n0000000000 65535 f \n` + at.map(a => String(a).padStart(10, '0') + ' 00000 n \n').join('') + `trailer\n<</Size ${obj.length + 1}/Root 1 0 R>>\nstartxref\n${xref}\n%%EOF`;
  return pdf;
}
