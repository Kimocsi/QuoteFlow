import { calculateQuote } from './calculator.js';
const form = document.querySelector('#quote-form');
const get = id => document.getElementById(id);
const money = new Intl.NumberFormat('hu-HU', { style: 'currency', currency: 'HUF', maximumFractionDigits: 0 });
function render() {
  try {
    const values = Object.fromEntries(['quantity','unitPrice','discount','shipping'].map(id => [id, get(id).valueAsNumber]));
    const result = calculateQuote(values);
    get('subtotal').textContent = money.format(result.subtotal);
    get('savings').textContent = '−' + money.format(result.savings);
    get('shipping-result').textContent = money.format(result.shipping);
    get('total').textContent = money.format(result.total);
    get('error').textContent = '';
  } catch (error) {
    get('error').textContent = error.message;
    for (const id of ['subtotal','savings','shipping-result','total']) get(id).textContent = '—';
  }
}
form.addEventListener('submit', event => { event.preventDefault(); render(); });
get('reset').addEventListener('click', () => { form.reset(); render(); });
render();
fetch('./version.json', { cache: 'no-store' }).then(r => { if (!r.ok) throw Error(); return r.json(); })
  .then(v => { get('version').textContent = `v${v.version} · ${v.commit.slice(0, 8)}`; })
  .catch(() => { get('version').textContent = 'Fejlesztői nézet'; });
