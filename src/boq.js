// Estimator maths. Used by the page, by build.mjs (first paint) and by test.mjs.
// Rates are rupees per sq. ft. of built-up area and include material, labour and supervision.
export const FINISHES = {
  essential: { name: 'Essential Civil', note: 'Structure, plaster, vitrified tile, main door and windows',
    rates: { structure: 980, masonry: 430, flooring: 190, services: 290, woodwork: 210 },
    spec: { structure: 'M25 concrete, Fe-550D steel, OPC 53', masonry: '200 mm concrete block, two-coat cement plaster', flooring: '600 × 600 vitrified tile, anti-skid in wet areas', services: 'FRLS copper wiring, CPVC and UPVC lines', woodwork: 'Teak main door, flush internal doors, UPVC windows' } },
  signature: { name: 'Signature Turnkey', note: 'Adds kitchen, wardrobes, stone and full lighting',
    rates: { structure: 1060, masonry: 470, flooring: 360, services: 420, woodwork: 640 },
    spec: { structure: 'M25 concrete, Fe-550D steel, OPC 53', masonry: 'Block or wire-cut brick, putty and two-coat paint', flooring: 'Granite and large-format tile, stone stair', services: 'Modular switches, concealed fittings, solar-ready DB', woodwork: 'BWP ply kitchen and wardrobes, teak-framed doors' } },
  bespoke: { name: 'Bespoke Luxury', note: 'Exposed brick, natural stone, teak joinery, double glazing',
    rates: { structure: 1180, masonry: 540, flooring: 680, services: 610, woodwork: 1290 },
    spec: { structure: 'M25/M30 concrete, Fe-550D steel, long-span beams', masonry: 'Selected exposed brick, lime plaster', flooring: 'Travertine or kota, honed on site', services: 'Automation-ready, pressure pump, designer fittings', woodwork: 'Solid teak frames, veneered joinery, double glazing' } },
};
export const ITEMS = [['structure', 'Structure'], ['masonry', 'Brickwork & Plaster'], ['flooring', 'Flooring'], ['services', 'Electrical & Plumbing'], ['woodwork', 'Woodwork']];
export const FLOORS = { 1: 'G', 2: 'G+1', 3: 'G+2', 4: 'G+3' };
// Footprint left after typical setbacks. Bigger plots lose a bigger share to open space.
export const coverage = a => a <= 1200 ? .70 : a <= 2400 ? .62 : a <= 4000 ? .55 : .48;
// One floor carries a whole foundation alone; tall builds need heavier columns.
const structureFactor = { 1: 1.08, 2: 1, 3: 1.02, 4: 1.05 };
export function estimate({ plot, floors, finish }) {
  plot = Math.min(10000, Math.max(600, Math.round(+plot) || 600)); floors = Math.min(4, Math.max(1, +floors || 1));
  const f = FINISHES[finish] || FINISHES.signature, cov = coverage(plot), footprint = Math.round(plot * cov), builtUp = footprint * floors;
  const lines = ITEMS.map(([key, label]) => {
    const rate = Math.round(f.rates[key] * (key === 'structure' ? structureFactor[floors] : 1));
    return { key, label, rate, amount: rate * builtUp, spec: f.spec[key] };
  });
  const total = lines.reduce((s, l) => s + l.amount, 0);
  lines.forEach(l => { l.share = l.amount / total; });
  return { plot, floors, finish: f.name, cov, footprint, builtUp, lines, total, perSqft: total / builtUp,
    qty: { concrete: Math.round(builtUp * .038), steel: +(builtUp * (floors > 2 ? 4.2 : 3.8) / 1000).toFixed(1), cement: Math.round(builtUp * .42) } };
}
export const inr = n => '₹' + Math.round(n).toLocaleString('en-IN');
export const lakh = n => n >= 1e7 ? `₹${(n / 1e7).toFixed(2)} crore` : `₹${(n / 1e5).toFixed(1)} lakh`;
