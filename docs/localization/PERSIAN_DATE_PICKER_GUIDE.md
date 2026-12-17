# Persian date picker guide (Ghazal)

## Library choice

| Component        | Library                                                     | Role                                                                  |
| ---------------- | ----------------------------------------------------------- | --------------------------------------------------------------------- |
| Conversion       | [`jalaali-js`](https://github.com/jalaali/jalaali-js) (MIT) | Gregorian ↔ Jalali math, leap years, month lengths                    |
| Timezone         | Existing `moment-timezone`                                  | Branch wall clock (`PosnicPro.timeZone()`)                            |
| Single date/time | `frontend/static/script/js/core/jalali-datepicker.js`       | Persian UI, Saturday-first week, Persian digits                       |
| Report ranges    | `bootstrap-daterangepicker` + `jalali-daterangepicker.js`   | Gregorian instants internally; Jalali labels in tooltips and captions |

`jalaali-js` is vendored once (`frontend/static/script/js/vendor/jalaali-js.js`) and wrapped by `api/src/utils/jalali.js` for both API unit tests and the browser (`PosnicPro.dates`).

## Architecture

```
User (Jalali display / picker)
        ↓
PosnicPro.dates  /  api/src/utils/jalali.js
        ↓
Gregorian instant or YYYY/MM/DD hh:mm A string
        ↓
Existing API + MongoDB Date fields
```

- **Never** persist Jalali strings in MongoDB.
- **Never** send Jalali strings to existing filter endpoints unless explicitly documented.

## When Jalali is active

`PosnicPro.dates.useJalali()` is true when:

1. UI language primary subtag is **`fa`** (فارسی in the header language menu), unless
2. `calendar_system` in local storage is set to `gregorian` (future branch setting).

**English UI keeps Gregorian dates.** Switch the shop language to **فارسی**, then reload the app (or run `npm run prepare:frontend` and restart Electron if you changed code).

Quick check in DevTools console:

```javascript
PosnicPro.i18n.code(); // should be "fa"
PosnicPro.dates.useJalali(); // should be true
```

To force Jalali calendar without changing other settings (debug only):

```javascript
PosnicPro.local.set("calendar_system", "jalali");
PosnicPro.local.set("language_code", "fa");
location.reload();
```

## Developer API

| Method                                                | Purpose                                                |
| ----------------------------------------------------- | ------------------------------------------------------ |
| `formatJalaliDate(date, { timeZone, persianDigits })` | Date-only display                                      |
| `formatJalaliDateTime(date, options)`                 | Date + local time                                      |
| `parseJalaliDate('1405/09/26')`                       | Parse after digit normalization                        |
| `getGregorianApiDate(jalali)`                         | `YYYY-MM-DD` for date-only APIs                        |
| `fieldApiValue($input)`                               | Read sale/purchase/expense field as Gregorian API text |
| `parseRangeInput(val)`                                | Split `start - end` range for list filters             |
| `attachPicker($input, { dateOnly })`                  | Bind Persian popup                                     |
| `enhanceDateInputs(container)`                        | Replace `input[type=date]` with Jalali proxy           |

### Adding a new date field

1. Use a text input (or `input[type=date]` and call `enhanceDateInputs` after render).
2. On save, use `PosnicPro.dates.fieldApiValue($('#your_field'))`, not raw `.val()`.
3. In lists, use `PosnicPro.convertDate(string_date)` — it formats Jalali when `useJalali()` is true.
4. Do **not** call `jalaali-js` from feature modules.

### Display-only formatting

```javascript
PosnicPro.convertDate(row.string_date); // respects timeformat + Jalali
```

## Timezone policy

- Branch timezone from settings (`Asia/Tehran` for Iranian installs).
- Date-only Jalali values convert via local civil midnight in that zone.
- Timestamps remain UTC `Date` in the database; formatting uses the branch zone.

## Tests

```bash
cd api && npm test -- tests/unit/utils/jalali.test.js
node --test tests/jalali-dates.test.js
```

## Related

- [JALALI_CALENDAR_DESIGN.md](JALALI_CALENDAR_DESIGN.md)
- [LOCALIZATION_OVERVIEW.md](LOCALIZATION_OVERVIEW.md)
