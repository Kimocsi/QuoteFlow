// Bruttó árak forintban, egész számokkal. A kedvezmény csak az árura vonatkozik.
export function calculateQuote({ quantity, unitPrice, discount, shipping }) {
  const fields = [
    ['Mennyiség', quantity, 1, 10000],
    ['Egységár', unitPrice, 0, 10000000],
    ['Kedvezmény', discount, 0, 100],
    ['Szállítás', shipping, 0, 10000000]
  ];
  for (const [label, value, min, max] of fields) {
    if (!Number.isSafeInteger(value) || value < min || value > max) {
      throw new RangeError(`${label}: egész szám szükséges (${min}–${max}).`);
    }
  }
  const subtotal = quantity * unitPrice;
  const savings = Math.round(subtotal * discount / 100);
  return { subtotal, savings, shipping, total: subtotal - savings + shipping };
}
