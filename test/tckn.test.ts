import { describe, expect, it } from 'vitest';
import { isValidTCKN } from '../src/tckn.js';

describe('isValidTCKN', () => {
  it('accepts valid TCKN numbers', () => {
    expect(isValidTCKN('10000000146')).toBe(true);
    expect(isValidTCKN('19090909018')).toBe(true);
    expect(isValidTCKN(' 10000000146 ')).toBe(true);
  });

  it('rejects leading zero and wrong length', () => {
    expect(isValidTCKN('01234567890')).toBe(false);
    expect(isValidTCKN('1234567890')).toBe(false);
    expect(isValidTCKN('123456789012')).toBe(false);
    expect(isValidTCKN('')).toBe(false);
  });

  it('rejects non-numeric characters', () => {
    expect(isValidTCKN('1000000014a')).toBe(false);
    expect(isValidTCKN('100-000-00146')).toBe(false);
  });

  it('rejects invalid checksum digits', () => {
    expect(isValidTCKN('10000000147')).toBe(false);
    expect(isValidTCKN('10000000156')).toBe(false);
    expect(isValidTCKN('11111111111')).toBe(false);
  });
});
