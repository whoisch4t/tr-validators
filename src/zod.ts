import { z } from 'zod';
import { isIban } from './iban.js';
import { isPhone, type PhoneOptions } from './phone.js';
import { isTckn } from './tckn.js';
import { isVkn } from './vkn.js';

export function tcknSchema(message = 'Invalid TCKN') {
  return z.string().trim().refine(isTckn, { message });
}

export function vknSchema(message = 'Invalid VKN') {
  return z.string().trim().refine(isVkn, { message });
}

export function ibanSchema(message = 'Invalid TR IBAN') {
  return z.string().trim().refine(isIban, { message });
}

export function phoneSchema(opts?: PhoneOptions & { message?: string }) {
  const { message = 'Invalid phone number', ...phoneOpts } = opts ?? {};
  return z.string().trim().refine((val) => isPhone(val, phoneOpts), { message });
}
