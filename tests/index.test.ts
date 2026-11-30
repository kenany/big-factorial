import { bigFactorial } from 'big-factorial';
import { describe, expect, it } from 'vitest';

describe('bigFactorial', () => {
  it('should calculate factorials', () => {
    expect(bigFactorial(0).toString()).toBe('1');
    expect(bigFactorial(10).toString()).toBe('3628800');
    expect(bigFactorial(21).toString()).toBe('51090942171709440000');
  });

  it('should accept strings', () => {
    expect(bigFactorial('21').toString()).toBe('51090942171709440000');
  });
});
