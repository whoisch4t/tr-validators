export function isValidTCKN(tckn: string): boolean {
  if (typeof tckn !== 'string') return false;

  const clean = tckn.trim();
  if (!/^[1-9]\d{10}$/.test(clean)) return false;

  const d = clean.split('').map(Number);
  const odd = d[0]! + d[2]! + d[4]! + d[6]! + d[8]!;
  const even = d[1]! + d[3]! + d[5]! + d[7]!;

  // JS % keeps the minus sign on inputs like 19090909018
  const c10 = (((odd * 7 - even) % 10) + 10) % 10;
  if (c10 !== d[9]) return false;

  const sum10 = odd + even + c10;
  return sum10 % 10 === d[10];
}
