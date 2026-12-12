# Testing strategy

Current Posnic testing layout and **recommended additions** for Ghazal. Destructive or DB-writing tests are not required for documentation work.

## Existing layers

| Layer | Location | Command | Notes |
|-------|----------|---------|-------|
| API unit | `api/tests/unit` | `cd api && npm test` | ~7.7k tests; Jest; 64.8% stmt coverage per DEVELOPMENT.md |
| API quarantined | `api/jest.known-failures.js` | `npm run test:known-failures` | Known drift |
| API local Mongo | `api/scripts/test-local.js` | `npm run test:local` | Real DB |
| Desktop / repo | `tests/*.test.js` | `npm test` (root) | Node test runner |
| i18n | `tests/i18n.test.js`, `i18n-runtime.test.js`, `translation-*.test.js` | root `npm test` | RTL CSS order, `fa` config |
| Money invariants | `api/tests/unit` + `api/scripts/audit-money.js` | audit script read-only on URI |
| Packaging | `scripts/check-packaged-modules.js` | `npm run check:modules` | ASAR allowlist |
| Playwright E2E | External [Posnic/Automation](https://github.com/Posnic/Automation) | Not in-repo CI by default |
| Visual/layout proofs | `tests/tools/*-proof.cjs` | Manual/electron | Sales, KOT, receipts |

Frontend build validation: `npm run prepare:frontend` (mojibake check in `buildLangPacks`).

## CI policy (upstream)

GitHub Actions runs unit/desktop/packaging checks. AGENTS.md: **prefer local verification**; do not add CI jobs without explicit authorization.

## Ghazal-recommended test additions (future)

| Area | Suggested test |
|------|----------------|
| Persian coverage | Gate empty `fa` keys for critical screens only (smaller allowlist than all keys) |
| RTL layout | DOM assertions on sales/KOT with `dir=rtl` (extend `i18n-runtime.test.js` pattern) |
| Toman format | `currency.js` policy for IRR + display formatter; `currencyDigits: 0` |
| Jalali | Date formatter unit tests with fixed `Asia/Tehran` instant |
| Persian search | Item search with Persian digits input → Latin barcode match |
| Receipts | `tests/fixtures/receipt-languages.json` fa + raster proof on CI when Electron available |
| Regression | Run `audit-money.js` on golden fixture DB before/after migration scripts |

## Manual acceptance (Ghazal)

Document in release notes:

- Login, sale, return, partial payment, held bill
- RTL Persian on 1280×1024 and touch layout
- Receipt reprint matches original totals
- Report date filter with Jalali (once implemented)
- Offline sale while disconnected

## Commands cheat sheet

```bash
cd api && npm test
cd api && npm run test:coverage
npm test
node tests/tools/i18n-coverage.js --worksheet fa
node tests/tools/check-translations.js
npm run check:attribution
```

## Related documents

- [DEVELOPMENT.md](../DEVELOPMENT.md)
- [DEVELOPMENT_GUIDE.md](DEVELOPMENT_GUIDE.md)