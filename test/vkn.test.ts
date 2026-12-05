import { describe, expect, it } from 'vitest';
import { isVkn } from '../src/vkn.js';

describe('isVkn', () => {
  it('accepts valid VKN numbers', () => {
    expect(isVkn('0000000001')).toBe(true);
    expect(isVkn('1234567890')).toBe(true);
    expect(isVkn(' 1234567890 ')).toBe(true);
  });

  it('rejects wrong length or non-digits', () => {
    expect(isVkn('')).toBe(false);
    expect(isVkn('123456789')).toBe(false);
    expect(isVkn('12345678901')).toBe(false);
    expect(isVkn('123456789a')).toBe(false);
  });

  it('rejects invalid check digit', () => {
    expect(isVkn('0000000002')).toBe(false);
    expect(isVkn('1234567891')).toBe(false);
    expect(isVkn('1111111111')).toBe(false);
  });
});
