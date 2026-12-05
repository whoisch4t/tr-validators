export function isIban(iban: string): boolean {
  if (typeof iban !== 'string') return false;

  const clean = iban.replace(/\s+/g, '').toUpperCase();
  if (!/^TR\d{24}$/.test(clean)) return false;

  // Move country + check digits to the end, then run mod 97 char-by-char to avoid BigInt
  const rearranged = clean.slice(4) + clean.slice(0, 4);
  let rem = 0;

  for (let i = 0; i < rearranged.length; i++) {
    const code = rearranged.charCodeAt(i);
    if (code >= 65 && code <= 90) {
      const val = code - 55;
      rem = (rem * 10 + Math.floor(val / 10)) % 97;
      rem = (rem * 10 + (val % 10)) % 97;
    } else {
      rem = (rem * 10 + (code - 48)) % 97;
    }
  }

  return rem === 1;
}
