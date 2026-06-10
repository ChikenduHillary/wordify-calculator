import type { Operator } from '../types';

/** Apply `op` to two numbers. Returns Infinity on ÷ 0. */
export function compute(a: number, op: Operator, b: number): number {
  switch (op) {
    case '+': return a + b;
    case '−': return a - b;
    case '×': return a * b;
    case '÷': return b === 0 ? Infinity : a / b;
  }
}

/**
 * Format a number for the display string.
 * - Rounds to a maximum of 3 decimal places (e.g. 1.23456 → "1.235").
 * - Strips trailing zeros so 1.500 → "1.5".
 * - toFixed(3) also kills floating-point noise (0.1+0.2 → "0.300" → "0.3").
 * - Returns "∞" / "-∞" / "Error" for special values.
 */
export function fmt(num: number): string {
  if (!isFinite(num)) return num > 0 ? '∞' : '-∞';
  if (isNaN(num))     return 'Error';
  const s = parseFloat(num.toFixed(3)).toString();
  return s.includes('e') ? num.toExponential(3) : s;
}
