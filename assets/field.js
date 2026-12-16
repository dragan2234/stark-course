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

export function isPrime(n) {
  if (n < 2) return false;
  for (let d = 2; d * d <= n; d++) if (n % d === 0) return false;
  return true;
}
