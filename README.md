# tr-validators

Small TypeScript validation helpers for Turkish IDs (TCKN), tax numbers (VKN), IBANs and phone numbers. Comes with optional Zod schema wrappers.

Zero runtime dependencies.

## Install

```bash
npm install tr-validators
```

If you want to use the Zod helpers (`tr-validators/zod`), make sure `zod` is installed as well.

## Usage

```ts
import { isTckn, isVkn, isIban, isPhone, normalizePhone } from 'tr-validators';

isTckn('10000000146'); // true
isVkn('1234567890');   // true

isIban('TR33 0006 1005 1978 6457 8413 26'); // true

isPhone('0532 123 45 67');                  // true
isPhone('0212 123 45 67', { mobileOnly: true }); // false

normalizePhone('0532 123 45 67'); // '+905321234567'
normalizePhone('invalid');        // null
```

## Zod

```ts
import { z } from 'zod';
import { tcknSchema, vknSchema, ibanSchema, phoneSchema } from 'tr-validators/zod';

const formSchema = z.object({
  tckn: tcknSchema('Gecersiz TC Kimlik No'),
  vkn: vknSchema().optional(),
  iban: ibanSchema(),
  phone: phoneSchema({ mobileOnly: true }),
});
```

## Notes

- `isTckn` checks 11-digit format, non-zero first digit, and 10th/11th checksum digits.
- `isVkn` validates 10-digit tax numbers against the GIB checksum algorithm.
- `isIban` ignores spaces/casing, checks `TR` + 24 digits, and runs ISO 7064 mod-97.
- `isPhone` and `normalizePhone` accept `05xx`, `+90`, `90`, `0090`, landlines (`2xx`/`3xx`/`4xx`), and `850` numbers. Pass `{ mobileOnly: true }` to restrict to `5xx` mobile numbers.

## Development

```bash
npm run typecheck
npm test
npm run build
```

## License

MIT
