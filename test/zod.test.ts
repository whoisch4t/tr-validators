import { describe, expect, it } from 'vitest';
import { ibanSchema, phoneSchema, tcknSchema, vknSchema } from '../src/zod.js';

describe('zod schemas', () => {
  it('validates tckn', () => {
    const schema = tcknSchema();
    expect(schema.safeParse('10000000146').success).toBe(true);
    expect(schema.safeParse(' 10000000146 ').data).toBe('10000000146');

    const bad = tcknSchema('Hatali TC').safeParse('12345678901');
    expect(bad.success).toBe(false);
    if (!bad.success) {
      expect(bad.error.issues[0]?.message).toBe('Hatali TC');
    }
  });

  it('validates vkn', () => {
    const schema = vknSchema();
    expect(schema.safeParse('1234567890').success).toBe(true);
    expect(schema.safeParse('1234567891').success).toBe(false);
  });

  it('validates iban', () => {
    const schema = ibanSchema();
    expect(schema.safeParse('TR33 0006 1005 1978 6457 8413 26').success).toBe(true);
    expect(schema.safeParse('DE89370400440532013000').success).toBe(false);
  });

  it('validates phone with options', () => {
    expect(phoneSchema().safeParse('0212 123 45 67').success).toBe(true);
    expect(phoneSchema({ mobileOnly: true }).safeParse('0212 123 45 67').success).toBe(false);
    expect(phoneSchema({ mobileOnly: true }).safeParse('+90 532 123 45 67').success).toBe(true);
  });
});
