import { describe, expect, it } from 'vitest';
import { isPhone, normalizePhone } from '../src/phone.js';

describe('isPhone', () => {
  it('accepts common Turkish mobile formats', () => {
    expect(isPhone('0532 123 45 67')).toBe(true);
    expect(isPhone('5321234567')).toBe(true);
    expect(isPhone('+90 532 123 45 67')).toBe(true);
    expect(isPhone('905321234567')).toBe(true);
    expect(isPhone('00905321234567')).toBe(true);
    expect(isPhone('(0532) 123-45-67')).toBe(true);
  });

  it('accepts landlines and 850 numbers unless mobileOnly is set', () => {
    expect(isPhone('0212 123 45 67')).toBe(true);
    expect(isPhone('0312 123 45 67')).toBe(true);
    expect(isPhone('0850 123 45 67')).toBe(true);

    expect(isPhone('0212 123 45 67', { mobileOnly: true })).toBe(false);
    expect(isPhone('0850 123 45 67', { mobileOnly: true })).toBe(false);
    expect(isPhone('0532 123 45 67', { mobileOnly: true })).toBe(true);
  });

  it('rejects foreign or malformed numbers', () => {
    expect(isPhone('+1 532 123 45 67')).toBe(false);
    expect(isPhone('0123 456 78 90')).toBe(false);
    expect(isPhone('0532 123 45 6')).toBe(false);
    expect(isPhone('0532 123 45 678')).toBe(false);
    expect(isPhone('')).toBe(false);
  });
});

describe('normalizePhone', () => {
  it('returns E.164 +90 format for valid numbers', () => {
    expect(normalizePhone('0532 123 45 67')).toBe('+905321234567');
    expect(normalizePhone('5321234567')).toBe('+905321234567');
    expect(normalizePhone('0090 (212) 123-45-67')).toBe('+902121234567');
  });

  it('returns null for invalid numbers', () => {
    expect(normalizePhone('12345')).toBeNull();
    expect(normalizePhone('0212 123 45 67', { mobileOnly: true })).toBeNull();
  });
});
