# Jalali (Shamsi) calendar design

**Status (Ghazal):** Jalali **presentation and input** implemented. Storage and API contracts remain **Gregorian UTC instants**.

## Current date/time behavior

### Storage

- MongoDB **Date** fields (UTC instant) on documents — unchanged.
- Business-day logic uses branch timezone via `api/src/utils/date-preference.js` and `api/src/utils/trading-day.js`.

### Display configuration

Upstream Posnic `branch.client_dateformat` still controls Gregorian order for non-`fa` locales. When `PosnicPro.dates.useJalali()` is true, list and detail formatting goes through `PosnicPro.convertDate()` → Jalali via `api/src/utils/jalali.js`.

Timezone: `branch.time_zone`; Iranian installs default **`Asia/Tehran`** via install regional helpers.

### Frontend pickers and reports

| UI                                 | Ghazal (`fa`)                                                                                  |
| ---------------------------------- | ---------------------------------------------------------------------------------------------- |
| Sale / purchase / expense datetime | `jalali-datepicker.js` on `.commonDate` / `.commonEditDate`                                    |
| Dashboard + report range buttons   | `daterangepicker` (Gregorian selection grid) + Jalali captions via `jalali-daterangepicker.js` |
| Native `input[type=date]`          | Proxied to Jalali text + picker (`enhanceDateInputs`)                                          |

### Receipts / PDF

Still formatted from timestamps at render time. Receipt Jalali strings are a follow-up at bill-payload boundaries (see risks below).

---

## Architecture

| Layer                 | Format                                        |
| --------------------- | --------------------------------------------- |
| DB                    | `Date` UTC                                    |
| API JSON              | ISO-8601 / existing `string_date` (Gregorian) |
| UI input/display      | Jalali via `PosnicPro.dates`                  |
| Report filters (wire) | `YYYY/MM/DD h:mm A` Gregorian (unchanged)     |

### Library choice

**`jalaali-js`** for calendar math; **`moment-timezone`** (already bundled) for branch offsets. No second calendar dependency.

Rationale: small MIT module, works in Node and Electron, no coupling to deprecated `moment-jalaali` maintenance.

### Settings model extension (future)

Possible branch fields:

- `calendar_system`: `gregorian` | `jalali` (Ghazal default `jalali` for `fa`)

`client_dateformat` remains for LTR locales and sync compatibility.

---

## Risks

| Risk                                   | Mitigation                                                          |
| -------------------------------------- | ------------------------------------------------------------------- |
| Filter off-by-one near midnight Tehran | `formatJalaliDate` / `gregorianDateFromJalali` use branch zone      |
| Range picker grid still Gregorian      | Documented; captions/tooltips Jalali; full Jalali grid is follow-up |
| Excel export                           | Prefer ISO column + optional Jalali label column                    |
| Receipt reprints                       | Generate Jalali label once in payload when implemented              |

---

## Testing

- `api/tests/unit/utils/jalali.test.js` — conversion, leap years, digit normalization
- `tests/jalali-dates.test.js` — shared module smoke tests

## Related documents

- [PERSIAN_DATE_PICKER_GUIDE.md](PERSIAN_DATE_PICKER_GUIDE.md)
- [IRANIAN_NUMBER_FORMATTING.md](IRANIAN_NUMBER_FORMATTING.md)
