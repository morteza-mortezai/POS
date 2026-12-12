# Jalali (Shamsi) calendar design

**Status:** Posnic uses **Gregorian** dates in storage and predominantly **Gregorian display** via Moment.js and branch `client_dateformat`. **Jalali is not implemented.**

## Current date/time behavior

### Storage

- MongoDB **Date** fields (UTC instant) on documents — e.g. `created_date`, sale timestamps.
- Business-day logic uses branch timezone via `api/src/utils/date-preference.js` and `api/src/utils/trading-day.js` (**NEEDS full read** when implementing fiscal calendars).

### Display configuration

`branch.client_dateformat` (default `dd/mm/yyyy`) maps to MongoDB `$dateToString` patterns:

| Setting value | Mongo format |
|---------------|----------------|
| `dd/mm/yyyy` | `%d/%m/%Y` |
| `yyyy/mm/dd` | `%Y/%m/%d` |
| `mm/dd/yyyy` | `%m/%d/%Y` |

Timezone: `branch.time_zone`, default **`Asia/Kolkata`** if unset (`date-preference.js`).

### Frontend pickers and reports

- Widespread **`moment(…).tz(timeZone).format('YYYY/MM/DD LT')`** in reports and sales history.
- Date range widgets: `daterangepicker` + `moment` in `report_sales.js` and peers.
- Some hard-coded **`en-IN`** `toLocaleDateString` in `sales.js` (quotations).

### Receipts / PDF

Formatted at render time from timestamps — follow branch date order, still Gregorian.

---

## Design goal for Ghazal

Operators see **Jalali** dates in UI, filters, and printed documents suitable for Iran, while **storage remains UTC instants** (no Jalali-string primary keys in MongoDB).

## Recommended architecture (proposed)

### 1. Presentation layer only

| Layer | Format |
|-------|--------|
| DB | `Date` UTC |
| API JSON | ISO-8601 strings (unchanged) |
| UI input/display | Jalali via dedicated library |
| Reports SQL/aggregation | Still bucket by **business timezone**; label buckets in Jalali |

### 2. Library choice

**NEEDS INVESTIGATION:** add dependency (e.g. `jalaali-js`, `moment-jalaali`, or modern `Intl` Persian calendar if target Electron Chromium supports `calendar: 'persian'`).

Constraints:

- Match existing **moment-timezone** usage or migrate incrementally.
- Bundle size acceptable for desktop offline.

### 3. Settings model extension (future)

Possible branch fields:

- `calendar_system`: `gregorian` | `jalali` (Ghazal default `jalali`)
- Keep `client_dateformat` for separator order or deprecate in favor of locale-driven format

Do **not** change `client_dateformat` meaning without migration — synced to other tills.

### 4. Date picker UX

- Dual display (Jalali primary, Gregorian hint) optional for transition.
- Fiscal reports: "Month of Farvardin 1404" titles.

### 5. Server-side reporting

`date-preference.js` should gain Jalali **label** formatters used only in response DTOs, not in `$dateToString` unless using a conversion pipeline in application code.

### 6. Print / receipt

Thermal and A4 templates need Jalali formatted strings generated once in bill payload to keep reprints stable.

---

## Risks

| Risk | Mitigation |
|------|------------|
| Filter off-by-one near midnight Tehran | Centralize timezone (`Asia/Tehran`) for Iranian branches |
| Synced branches in different calendar settings | Per-branch setting; cache in UI |
| Excel export with Jalali strings | Separate columns: `date_iso`, `date_jalali` |
| Legal/tax filings | May still require Gregorian — export both |

---

## Testing recommendations

- Unit: Tehran midnight boundary, DST (Iran abolished DST — verify policy)
- UI: month picker navigation, report range spanning year boundary (Esfand ↔ Farvardin)
- Regression: existing `date-preference.test.js` if present; add Jalali cases

## Related documents

- [IRANIAN_NUMBER_FORMATTING.md](IRANIAN_NUMBER_FORMATTING.md)
- [../product/IRAN_MARKET_REQUIREMENTS.md](../product/IRAN_MARKET_REQUIREMENTS.md)