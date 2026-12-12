# Iranian number formatting (design)

Describes **current Posnic behavior** and **recommended Ghazal behavior** for numbers in Iran. No formatting code is implemented for Persian digits in core POS today.

## Current implementation (Posnic)

### General formatting

- Most UI money display concatenates **currency symbol** + `Number#toLocaleString` or `Intl.NumberFormat` with `currencyDigits` from branch/API (`frontend/static/script/js/modules/js/sales.js`, `api/src/utils/currency.js`).
- **Locale passed to `Intl`:** often `undefined` (browser default) or `document.documentElement.lang` in `CaptainMoney.display()` — not Iran-specific.
- **No Persian digit conversion** (`۰۱۲۳…`) found in application JS (only unrelated minified vendor bundles).

### Domain-specific numeric display

| Domain | Typical handling |
|--------|------------------|
| Prices / totals | `currencyDigits` (0–4 from ISO currency); symbol prefix |
| Quantities | Latin digits in UI |
| Barcodes / SKUs | Latin alphanumeric — must stay **LTR Latin** |
| Phone numbers | `intlTelInput` CSS present — **NEEDS INVESTIGATION** for +98 formatting |
| Reports export | CSV/Excel usually raw numbers — **verify per export** |
| Dates in UI | Gregorian `moment` / `toLocaleDateString('en-IN')` in several sales strings — India-biased |

### Hard-coded locale examples (technical debt for Ghazal)

`sales.js` uses `toLocaleDateString('en-IN')` in quotation/history helpers — independent of shop branch settings.

## Ghazal target UX (product requirements)

| Setting | Target |
|---------|--------|
| Thousands separator | `٬` or `,` (choose one standard for Ghazal; document in settings) |
| Decimal separator | `٫` or `.` — Toman often shown **without decimals** |
| Digit shapes | User preference: **Persian digits** vs **Latin digits** for display |
| Storage / API | **Latin digits in JSON and MongoDB** (unchanged) |

## Where to use Persian digits

| Use Persian digits | Keep Latin digits |
|--------------------|-------------------|
| On-screen prices (if operator preference) | Barcodes, QR payloads |
| Reports printed for local staff | Payment gateway raw amounts |
| Customer-facing totals on secondary display | Sync payloads / extension APIs |
| Calendar day/month in Jalali UI | ISO timestamps in DB |

## Recommended architecture (future)

1. **`formatInteger(locale, value, options)`** and **`formatMoney(amount, moneyPolicy, localeOptions)`** in one frontend module mirroring `api/src/utils/currency.js` (or shared isomorphic bundle).
2. **Branch/settings flags:**
   - `display_digit_script`: `latin` | `persian`
   - `number_locale`: `fa-IR` (for separators)
3. **Apply at render boundaries** — tables, receipts, PDF HTML — not inside arithmetic (`money-invariants` stays Latin Number).
4. **Receipts:** convert at ESC/POS raster text generation (`src/escpos-receipt.js`, `src/escpos-unicode.js`) so printer output matches screen policy.

## Persian digit conversion

Implementation sketch (not in repo): Unicode offset between Latin `0` (U+0030) and Persian `۰` (U+06F0) for `0-9` only; **do not** transform digits inside alphanumeric codes.

## Search

Item/customer search should normalize Persian digits to Latin internally before querying barcodes — **NEEDS INVESTIGATION** in `safe-search.js` / item repositories.

## Testing recommendations

- Unit: digit mapper round-trip, money with `currencyDigits: 0`
- Snapshot: formatted cell HTML in RTL table
- Regression: barcode scan still matches with Persian-digit display on another field

## Related documents

- [TOMAN_CURRENCY_DESIGN.md](TOMAN_CURRENCY_DESIGN.md)
- [JALALI_CALENDAR_DESIGN.md](JALALI_CALENDAR_DESIGN.md)
- [PERSIAN_TRANSLATION_GUIDE.md](PERSIAN_TRANSLATION_GUIDE.md)