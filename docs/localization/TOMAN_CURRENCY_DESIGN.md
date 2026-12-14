# Toman currency design (Ghazal)

**Status:** Ghazal implements **Option B** (store Toman, display Toman) for new Iranian branches — see [MONETARY_AUDIT.md](MONETARY_AUDIT.md). Upstream Posnic without Ghazal defaults still uses configurable ISO-oriented currency.

## Executive summary

- **Internal storage** today is predominantly **decimal `Number` in major currency units** on sales/items, with newer **`totalMinor` integer** flows keyed by `currencyDigits`.
- **Iran reference data** maps country to ISO **`IRR`** (Rial), not Toman (`src/setup-region-data.js`, `frontend/static/json/currency.json`).
- **Display-only relabeling** to تومان without a storage policy is **unsafe** if operators enter amounts thinking in Toman while the system interprets Rial (or vice versa), or if integrations assume IRR.

Ghazal must choose an explicit **amount semantics** contract and migrate existing databases only with tooling — out of scope for this analysis phase.

---

## Current currency architecture (verified)

### Configuration surfaces

| Surface            | Location                                                                                                               |
| ------------------ | ---------------------------------------------------------------------------------------------------------------------- |
| Settings UI        | `frontend/static/script/js/modules/js/settings.js` — `currencyText`, `currency_type`, `currencySign` in `localStorage` |
| Reference list     | `frontend/static/json/currency.json` — includes "Iran Rial" entry (HTML entity &#65020;)                               |
| Branch persistence | `api/src/models/setting.model.js` — `currency`, `currency_text`, `currency_type`, `currency_value[]`                   |
| API utility        | `api/src/utils/currency.js` + `api/src/utils/currency-label.js`                                                        |
| Browser helper     | `frontend/static/script/js/core/captain-money.js` (parallel to API currency util)                                      |

### `policy(setting)` behavior (`api/src/utils/currency.js`)

1. Parses **ISO 4217 code** from `currency_text` / `currencyCode` text (regex `\b[A-Z]{3}\b`).
2. **`currencyDigits`:** explicit field, else `Intl.NumberFormat` for that ISO code.
   - **IRR** → ISO defines **0** fraction digits.
3. **`currencySymbol`:** stripped from settings text or symbol fields.
4. **`factor`:** `10 ** currencyDigits` for minor-unit conversions.
5. **`snapshot()`** forces default **2** digits when persisting immutable journals if unspecified — comment: legacy bills used hundredths.

### Display formatting

- `format(amount, setting, locale)` uses `Intl.NumberFormat` with `style: 'currency'` when code known; else symbol + number.
- Frontend duplicates patterns: symbol concatenation + `toLocaleString` in several report/sales modules (not all centralized).

### Minor units in business logic

Services use `toMinor` / `fromMinor` / `totalMinor` for captain payments, guest bills, payment correction, extension payments, outlet summaries, etc. Some older UI still divides by **100** hard-coded in places like `report_kot.js` guest lines — **inconsistency risk** when `currencyDigits !== 2`.

### Money integrity

`api/src/utils/money-invariants.js` validates sale arithmetic with **0.011 tolerance** — oriented to **2-decimal** thinking (comment: paisa).

---

## Questions answered

| Question                        | Answer                                                                                                                                  |
| ------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| Internal representation         | Mostly **major-unit Number** on sale/item documents; increasing use of **integer minor** + `currencyDigits` on snapshots                |
| Integers vs floats              | **Float `Number`** in MongoDB for legacy totals; minor integers in newer subdocuments                                                   |
| Currency configurable?          | **Yes** — per shop/branch settings                                                                                                      |
| Formatting centralized?         | **Partially** — `currency.js` / `captain-money.js`, but many ad-hoc concatenations remain                                               |
| Decimal places configurable?    | **Via `currencyDigits`** inferred or stored; branch validation allows **0–3** in some services (`business-summary-preparer.js`)         |
| Where displayed?                | Essentially all modules showing money — sales, reports, receipts, PDF, captain, shelf labels                                            |
| All amounts Rial?               | **No** — India-first defaults (₹, INR); Iran only as selectable reference currency                                                      |
| Display change without storage? | **Can mislead** operators and break integration if factor ≠ operator mental model                                                       |
| Third-party integrations        | Extensions / payment connectors carry `currencyCode` / `currencyDigits` — expect consistency (`api/src/services/extension-payments.js`) |

---

## Toman vs Rial (Iran market facts)

- **ISO currency:** IRR (Rial).
- **Common UX:** prices spoken/displayed in **Toman** = **10 Rials** (when Toman is used as a display unit).
- **Toman is not an ISO code** — using a fake code in `currency` fields may confuse `Intl` and connectors.

**Do not assume** `stored_value / 10` is always correct:

- Existing Posnic shops outside Iran unaffected.
- Iranian shop may have entered prices already in Rial **or** Toman depending on training.
- Hardware payment terminals may expect Rial integers.

---

## Recommended Ghazal monetary model (proposed)

### Option A — Store Rial, display Toman (conservative for ISO)

| Layer          | Value                                                                       |
| -------------- | --------------------------------------------------------------------------- |
| Storage        | Integer **Rial** or decimal Rial with `currencyDigits: 0`                   |
| `currencyCode` | `IRR`                                                                       |
| Display        | Divide by 10 for Toman labels only in formatters                            |
| Risk           | Operator entry must be clearly labeled "amount in Rial" or convert on input |

### Option B — Store Toman, display Toman (operator-friendly)

| Layer          | Value                                                                                                                    |
| -------------- | ------------------------------------------------------------------------------------------------------------------------ |
| Storage        | Integer **Toman** (custom convention)                                                                                    |
| `currencyCode` | Keep `IRR` in integration fields OR introduce internal `amount_unit: 'toman'` metadata (**schema change — sync impact**) |
| Display        | No division                                                                                                              |
| Risk           | Export to IRR-only government systems requires ×10 at boundary                                                           |

### Option C — Store minor Rial integers (align with captain-money)

| Layer   | Value                                                     |
| ------- | --------------------------------------------------------- |
| Storage | `amountMinor` in Rial (0 decimal)                         |
| Display | Toman = `amountMinor / 10` formatted with 0 decimals      |
| Risk    | Requires broad migration from legacy `sales_total` floats |

**Ghazal should pick one option in product planning** and document it in install wizard + settings ([IRAN_MARKET_REQUIREMENTS.md](../product/IRAN_MARKET_REQUIREMENTS.md)).

### Display symbol

- Symbol/name: **تومان** (word) — avoid deprecated Rial glyph assumptions in thermal fonts.
- **0 decimal places** for Toman UI (`currencyDigits: 0` at display layer minimum).

### Thousand separators

Use `Intl.NumberFormat('fa-IR', { maximumFractionDigits: 0 })` at display boundary.

---

## Migration considerations (future work)

1. **Inventory:** sample live `sales_total`, `selling_price`, captain `totalMinor` for magnitude (detect Rial vs Toman heuristics — manual review).
2. **Never** blind ×10/÷10 on all collections without shop backup.
3. **Immutable receipts:** sale snapshots with `currencyDigits` must remain printable — store original semantics on old bills.
4. **Sync:** any new field (`amount_unit`) must be in `collections.json` with gateway/agent agreement.
5. Run **`audit-money.js`** before/after on clone.

---

## Import/export

CSV templates and accounting export boundaries: [ACCOUNTING_EXPORT_BOUNDARIES.md](../ACCOUNTING_EXPORT_BOUNDARIES.md). Exports likely emit raw numbers — document unit in header for Ghazal.

---

## Testing recommendations

- Extend `api/tests/unit/utils/currency*.test.js` for IRR and display-only Toman formatter.
- Frontend tests for `CaptainMoney.display` with `lang=fa` and 0 digits.
- Regression on `money-invariants` if digit precision changes.

## Related documents

- [IRANIAN_NUMBER_FORMATTING.md](IRANIAN_NUMBER_FORMATTING.md)
- [../architecture/DATABASE_ARCHITECTURE.md](../architecture/DATABASE_ARCHITECTURE.md)
