import { describe, expect, it } from 'vitest';
import { isIban } from '../src/iban.js';

describe('isIban', () => {
  it('accepts valid TR IBANs with or without spaces', () => {
    expect(isIban('TR330006100519786457841326')).toBe(true);
    expect(isIban('TR33 0006 1005 1978 6457 8413 26')).toBe(true);
    expect(isIban('tr33 0006 1005 1978 6457 8413 26')).toBe(true);
  });

  it('rejects non-TR or malformed IBANs', () => {
    expect(isIban('DE89370400440532013000')).toBe(false);
    expect(isIban('TR33000610051978645784132')).toBe(false);
    expect(isIban('TR3300061005197864578413260')).toBe(false);
    expect(isIban('TR33000610051978645784132A')).toBe(false);
    expect(isIban('')).toBe(false);
  });

  it('rejects invalid mod-97 checksum', () => {
    expect(isIban('TR340006100519786457841326')).toBe(false);
    expect(isIban('TR330006100519786457841327')).toBe(false);
  });
});
