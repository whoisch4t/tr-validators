export interface PhoneOptions {
  mobileOnly?: boolean;
}

function toDigits(phone: string): string | null {
  if (typeof phone !== 'string') return null;

  let s = phone.replace(/[\s().-]/g, '');
  if (!s) return null;

  if (s.startsWith('+')) {
    if (!s.startsWith('+90')) return null;
    s = s.slice(3);
  } else if (s.startsWith('0090') && s.length === 14) {
    s = s.slice(4);
  } else if (s.startsWith('90') && s.length === 12) {
    s = s.slice(2);
  } else if (s.startsWith('0') && s.length === 11) {
    s = s.slice(1);
  }

  return /^\d{10}$/.test(s) ? s : null;
}

export function normalizePhone(phone: string, opts?: PhoneOptions): string | null {
  const digits = toDigits(phone);
  if (!digits) return null;

  const pattern = opts?.mobileOnly ? /^5\d{9}$/ : /^(5\d{9}|[234]\d{9}|850\d{7})$/;
  return pattern.test(digits) ? `+90${digits}` : null;
}

export function isPhone(phone: string, opts?: PhoneOptions): boolean {
  return normalizePhone(phone, opts) !== null;
}
