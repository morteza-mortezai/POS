# Monetary architecture audit (Ghazal)

**Date:** 2025-12-14  
**Status:** findings recorded; Ghazal implements **Option B (store Toman, display Toman)** for new Iranian branches without rewriting historical databases.

## 1. How values are stored today

| Area                              | Representation                                                     | Notes                                                                   |
| --------------------------------- | ------------------------------------------------------------------ | ----------------------------------------------------------------------- |
| Sale / item lines                 | `Number` major units (`sales_total`, `selling_price`, line totals) | Floats in MongoDB for legacy totals                                     |
| Captain / guest bills             | `totalMinor` integers + `currencyDigits` on snapshots              | `toMinor` / `fromMinor` in `api/src/utils/currency.js`                  |
| Branch settings                   | `currency`, `currency_text`, `currency_type`, `currency_value[]`   | No persisted `currencyDigits` on branch; inferred from ISO code in text |
| Payments                          | Major units on sale; minor integers in captain payment journals    |                                                                         |
| Registers / expenses / receivings | Major-unit `Number` fields                                         | Same pattern as sales                                                   |
| Customer / supplier balances      | Major-unit amounts on linked transactions                          |                                                                         |
| Reports / exports                 | Mostly raw numbers in CSV; UI concatenates symbol + `toFixed(2)`   | India-biased default decimals                                           |

**Iran reference data (before Ghazal Toman work):** `country_currency.json` maps `IR` → `IRR`; `currency.json` lists “Iran Rial / IRR or ﷼”. Install wizard resolves currency by ISO code — Iranian signups got **Rial metadata**, not Toman UX.

**Historical data:** Existing shops keep whatever amounts operators entered. Ghazal does **not** run a automatic ×10/÷10 migration. Operators upgrading from Rial-labeled installs must follow an explicit migration plan (backup, `audit-money.js`, manual review) documented in [TOMAN_CURRENCY_DESIGN.md](TOMAN_CURRENCY_DESIGN.md).

## 2. Calculation model

- Central policy: `api/src/utils/currency.js` (`policy`, `toMinor`, `fromMinor`, `format`).
- Browser twin: `frontend/static/script/js/core/captain-money.js` (kept in sync).
- Integrity: `api/src/utils/money-invariants.js` (0.011 tolerance — oriented to 2-decimal legacy).
- **Risk:** Many UI modules use hard-coded `.toFixed(2)` or default `currencyDigits: 2` when API omits digits — inconsistent with IRR/Toman (0 digits).

## 3. Formatting (before centralization)

- Partial server formatting via `currency.format()` and `currency-label.js`.
- Frontend: `currencySign` from `localStorage` + ad-hoc `toLocaleString` / `toFixed(2)` across sales, reports, KOT, registers, items, receipts.
- `CaptainMoney.display()` exists but `posnic.money.*` was rarely populated; INR fallback was common.

## 4. External integrations

- Extension payments carry `currencyCode` / `currencyDigits` — expect consistency with branch policy.
- ISO **IRR** remains the **integration** code where a connector requires it; Ghazal amounts in DB are **Toman** when `currency_amount_unit: 'toman'`.
- Boundary helper: `toIntegrationMinor` / `fromIntegrationMinor` in `currency.js` (×10 / ÷10) — use only at export/gateway boundaries, not in sale arithmetic.

## 5. Ghazal decision (implemented)

| Topic            | Choice                                                                                                 |
| ---------------- | ------------------------------------------------------------------------------------------------------ |
| Storage unit     | **Integer Toman** (major units, `currencyDigits: 0`)                                                   |
| Internal unit id | `currency_amount_unit: 'toman'` (not an ISO code)                                                      |
| Display          | `formatMoney()` — `fa-IR` grouping, **0** fraction digits, suffix **تومان**                            |
| Integration code | **IRR** retained in currency label text for connectors; Rial = Toman × 10 at boundary                  |
| New IR branches  | Default currency entry “Iran Toman / IRR or تومان”, timezone `Asia/Tehran` where install supplies Iran |
| Existing DBs     | Unchanged unless operator runs a reviewed migration                                                    |

## 6. Rounding policy

- **Internal:** `toMinor` uses `BigInt` scaling with half-up at minor boundaries.
- **Display:** format at render only; no rounding of intermediate line math.
- **Toman:** no fractional display; cash tenders round at payment confirmation per existing sale/payment flows.

## 7. Verification checklist

- `api/tests/unit/utils/currency.test.js` — Toman policy, `formatMoney`, integration conversion.
- Manual: new install (Iran) → item price → sale → receipt → day report — all **۰** decimal places and تومان suffix.
- `node api/scripts/audit-money.js` on a clone before/after any future data migration.

## Related

- [TOMAN_CURRENCY_DESIGN.md](TOMAN_CURRENCY_DESIGN.md)
- [IRANIAN_NUMBER_FORMATTING.md](IRANIAN_NUMBER_FORMATTING.md)
