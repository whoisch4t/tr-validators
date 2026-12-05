import { describe, expect, it } from 'vitest';
import { isValidVKN } from '../src/vkn.js';

describe('isValidVKN', () => {
  it('accepts valid VKN numbers', () => {
    expect(isValidVKN('0000000001')).toBe(true);
    expect(isValidVKN('1234567890')).toBe(true);
    expect(isValidVKN(' 1234567890 ')).toBe(true);
  });

  it('rejects wrong length or non-digits', () => {
    expect(isValidVKN('')).toBe(false);
    expect(isValidVKN('123456789')).toBe(false);
    expect(isValidVKN('12345678901')).toBe(false);
    expect(isValidVKN('123456789a')).toBe(false);
  });

  it('rejects invalid check digit', () => {
    expect(isValidVKN('0000000002')).toBe(false);
    expect(isValidVKN('1234567891')).toBe(false);
    expect(isValidVKN('1111111111')).toBe(false);
  });
});
