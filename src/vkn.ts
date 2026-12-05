export function isValidVKN(vkn: string): boolean {
  if (typeof vkn !== 'string') return false;

  const clean = vkn.trim();
  if (!/^\d{10}$/.test(clean)) return false;

  const d = clean.split('').map(Number);
  let sum = 0;

  for (let i = 0; i < 9; i++) {
    const v1 = (d[i]! + (9 - i)) % 10;
    const v2 = (v1 * (1 << (9 - i))) % 9;
    sum += v1 !== 0 && v2 === 0 ? 9 : v2;
  }

  const lastDigit = (10 - (sum % 10)) % 10;
  return lastDigit === d[9];
}
