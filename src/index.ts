import bigInt, { type BigInteger } from 'big-integer';
import bilby from 'bilby';

function _factorial(acc: BigInteger, n: BigInteger): bilby.Bounce<BigInteger> {
  return n.greater(0)
    ? bilby.cont(() => _factorial(acc.times(n), n.minus(1)))
    : bilby.done(acc);
}

/**
 * Calculates the factorial of an arbitrarily large integer.
 *
 * Unlike a naive recursive implementation, this does not overflow the call
 * stack for large inputs, and unlike a `number`-based implementation, the
 * result does not become `Infinity` past `170!`.
 *
 * @param value The integer to calculate the factorial of.
 * @returns The factorial of `value`.
 *
 * @example
 * ```ts
 * bigFactorial(21).toString();
 * // => '51090942171709440000'
 * ```
 */
export function bigFactorial(value: number | string): BigInteger {
  const n = typeof value === 'number' ? bigInt(value) : bigInt(value);
  return bilby.trampoline(_factorial(bigInt.one, n));
}
