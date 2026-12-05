import { describe, expect, it } from 'vitest';
import { isTckn } from '../src/tckn.js';

describe('isTckn', () => {
  it('accepts valid TCKN numbers', () => {
    expect(isTckn('10000000146')).toBe(true);
    expect(isTckn('19090909018')).toBe(true);
    expect(isTckn(' 10000000146 ')).toBe(true);
  });

  it('rejects leading zero and wrong length', () => {
    expect(isTckn('01234567890')).toBe(false);
    expect(isTckn('1234567890')).toBe(false);
    expect(isTckn('123456789012')).toBe(false);
    expect(isTckn('')).toBe(false);
  });

  it('rejects non-numeric characters', () => {
    expect(isTckn('1000000014a')).toBe(false);
    expect(isTckn('100-000-00146')).toBe(false);
  });

  it('rejects invalid checksum digits', () => {
    expect(isTckn('10000000147')).toBe(false);
    expect(isTckn('10000000156')).toBe(false);
    expect(isTckn('11111111111')).toBe(false);
  });
});
