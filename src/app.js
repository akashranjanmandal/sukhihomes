/* Page behaviour. build.mjs puts BIZ, boq.js and pdf.js in the same closure. */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* mobile menu */
const menu = $('.menu');
$('[data-menu]').addEventListener('click', () => menu.showModal());
menu.addEventListener('click', e => { if (e.target.closest('a,[data-close]')) menu.close(); });

/* estimator */
const est = $('#est');
if (est) {
  const num = $('#plot'), rng = $('#plot-r'); let now;
  const draw = () => {
    now = estimate({ plot: num.value, floors: est.floors.value, finish: est.finish.value });
    $('#o-total').textContent = lakh(now.total); $('#o-sub').textContent = `${now.builtUp.toLocaleString('en-IN')} sq. ft. built-up at ${inr(now.perSqft)} per sq. ft.`;
    $('#o-cov').textContent = `${Math.round(now.cov * 100)}%`;
    now.lines.forEach(l => { const r = $(`[data-k=${l.key}]`); $('.rate', r).textContent = inr(l.rate); $('.amt', r).textContent = inr(l.amount); $('th span', r).textContent = l.spec; $('.m i', r).style.width = l.share * 100 + '%'; });
  };
  let say; const speak = () => { clearTimeout(say); say = setTimeout(() => { $('#o-live').textContent = `Estimate ${lakh(now.total)}, ${now.builtUp} square feet built-up`; }, 700); };
  rng.addEventListener('input', () => { num.value = rng.value; }); num.addEventListener('input', () => { rng.value = num.value; });
  num.addEventListener('change', () => { num.value = rng.value = Math.min(10000, Math.max(600, +num.value || 600)); draw(); });
  est.addEventListener('input', () => { draw(); speak(); }); est.addEventListener('submit', e => e.preventDefault());
  $('#o-pdf').addEventListener('click', () => {
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([specPdf(now, BIZ)], { type: 'application/pdf' }));
    a.download = `sukhi-homes-estimate-${now.plot}sqft-${FLOORS[now.floors].replace('+', '')}.pdf`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  });
  $('#o-send').addEventListener('click', () => { const f = $('#visit'); f.message.value = `Estimate: ${now.plot.toLocaleString('en-IN')} sq. ft. plot, ${FLOORS[now.floors]}, ${now.finish}, ${lakh(now.total)}. `; f.plot.value = now.plot.toLocaleString('en-IN') + ' sq. ft.'; });
  draw();
}

/* enquiry form */
$('#visit')?.addEventListener('submit', async e => {
  e.preventDefault(); const f = e.target, d = Object.fromEntries(new FormData(f)), m = $('.msg', f), b = $('button', f);
  const text = ['Enquiry: ' + d.need, 'Name: ' + d.name, d.org && 'Organisation: ' + d.org, 'Phone: ' + d.phone, d.plot && 'Location and size: ' + d.plot, d.message].filter(Boolean).join('\n');
  if (BIZ.formEndpoint) {
    b.disabled = true; m.textContent = 'Sending…';
    try { const r = await fetch(BIZ.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(d) }); if (!r.ok) throw 0; f.reset(); m.textContent = `Thank you, ${d.name}. An engineer will call you.`; }
    catch { m.textContent = 'That did not go through. Your details are still in the form, so please try again.'; }
    b.disabled = false;
  } else if (BIZ.whatsapp) { window.open(`https://wa.me/${BIZ.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener'); m.textContent = 'Your request is ready in WhatsApp. Press send there to finish.'; }
  else if (BIZ.email) { location.href = `mailto:${BIZ.email}?subject=${encodeURIComponent('Enquiry: ' + d.need)}&body=${encodeURIComponent(text)}`; m.textContent = 'Your request is ready in your email app. Press send there to finish.'; }
  else m.textContent = 'Nothing was sent. Online requests are not connected yet.';
});


/* Escape hides an open header submenu */
const top_ = $('.hd .nav');
top_.addEventListener('keydown', e => { if (e.key === 'Escape') top_.classList.add('shut'); });
['mouseleave', 'focusout', 'mouseenter'].forEach(n => top_.addEventListener(n, () => top_.classList.remove('shut')));
