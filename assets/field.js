// Small-field arithmetic for the interactive widgets.
// Numbers stay tiny (p < 100), so plain JavaScript numbers are exact.

export const mod = (a, p) => ((a % p) + p) % p;

export const add = (a, b, p) => mod(a + b, p);
export const sub = (a, b, p) => mod(a - b, p);
export const mul = (a, b, p) => mod(a * b, p);

// Brute-force inverse: fine for p < 100, and it mirrors how a learner
// would search by hand ("which x makes a·x = 1?").
export function inverse(a, p) {
  a = mod(a, p);
  for (let x = 1; x < p; x++) if (mul(a, x, p) === 1) return x;
  return null;
}

export const pow = (a, e, p) => {
  let r = 1;
  a = mod(a, p);
  for (let i = 0; i < e; i++) r = mul(r, a, p);
  return r;
};

// ---------- Polynomials, as coefficient arrays [c0, c1, c2, ...] ----------

export function polyMul(f, g, p) {
  const out = new Array(f.length + g.length - 1).fill(0);
  f.forEach((a, i) => g.forEach((b, j) => { out[i + j] = add(out[i + j], mul(a, b, p), p); }));
  return out;
}

// Horner's rule: c0 + x·(c1 + x·(c2 + ...)).
export const evaluate = (coeffs, x, p) =>
  coeffs.reduceRight((acc, c) => add(mul(acc, x, p), c, p), 0);

// Lagrange interpolation: the unique polynomial of degree < n through n points.
export function interpolate(xs, ys, p) {
  let result = new Array(xs.length).fill(0);
  xs.forEach((xi, i) => {
    let basis = [1], denom = 1;
    xs.forEach((xj, j) => {
      if (i === j) return;
      basis = polyMul(basis, [mod(-xj, p), 1], p);
      denom = mul(denom, sub(xi, xj, p), p);
    });
    const scale = mul(ys[i], inverse(denom, p), p);
    basis.forEach((c, k) => { result[k] = add(result[k], mul(c, scale, p), p); });
  });
  return result;
}

const trim = f => { const g = [...f]; while (g.length > 1 && g[g.length - 1] === 0) g.pop(); return g; };

// Long division f = q·d + r over the field. Returns { q, r }.
export function polyDivMod(f, d, p) {
  f = trim(f); d = trim(d);
  const r = [...f], q = new Array(Math.max(1, f.length - d.length + 1)).fill(0);
  const lead = inverse(d[d.length - 1], p);
  for (let k = f.length - d.length; k >= 0; k--) {
    const c = mul(r[k + d.length - 1], lead, p);
    q[k] = c;
    d.forEach((dc, j) => { r[k + j] = sub(r[k + j], mul(c, dc, p), p); });
  }
  return { q: trim(q), r: trim(r.slice(0, Math.max(1, d.length - 1))) };
}

export function formatPoly(coeffs, name = "T") {
  const sup = n => String(n).split("").map(d => "⁰¹²³⁴⁵⁶⁷⁸⁹"[d]).join("");
  const terms = coeffs
    .map((c, k) => (c === 0 ? null : k === 0 ? `${c}` : `${c === 1 ? "" : c}x${k === 1 ? "" : sup(k)}`))
    .filter(Boolean)
    .reverse();
  return `${name}(x) = ${terms.length ? terms.join(" + ") : "0"}`;
}

export function isPrime(n) {
  if (n < 2) return false;
  for (let d = 2; d * d <= n; d++) if (n % d === 0) return false;
  return true;
}
