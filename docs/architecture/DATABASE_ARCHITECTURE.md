# Database architecture

Posnic uses **MongoDB** as the primary datastore. On desktop, a bundled `mongod` instance is managed by `src/mongodb-manager.js`.

## Connection

- Default URI pattern on desktop: `mongodb://127.0.0.1:<derived-port>/PosnicPro` (set in `src/main.js`)
- Database name **`PosnicPro`** is longstanding; changing it would break existing installs and sync pairing unless explicitly migrated.

## ODM and collections

Schemas are defined in `api/src/models/*.model.js` (Mongoose). Collection names generally follow model pluralization conventions used in repositories.

**Field naming:** Mix of `snake_case` and `camelCase` on persisted documents (documented in ARCHITECTURE.md). **Do not rename persisted fields** in routine PRs — sync and field apps depend on wire names.

## Monetary amounts (verified)

### Sales and line items

In `api/src/models/sale.model.js`:

- Totals such as `sales_total`, `items_total`, `discount`, `tax` use **`type: Number`**
- Line economics are validated via `api/src/utils/money-invariants.js` with tolerance **0.011** (commented as paisa-scale slack for float noise)

Amounts are stored as **decimal numbers in major currency units** (e.g. rupees/dollars), **not** as integer minor units in the main sale document, though many newer flows also use **minor-unit integers** in specialized subdocuments/APIs.

### Minor-unit fields (newer flows)

Examples:

- `business_decision_receipt.payableMinor` with immutable `currencyDigits` (enum **2** only in schema snippet) — `sale.model.js`
- Captain/guest payment plans expose `totalMinor`, `paidMinor` — services under `api/src/services/captain-*.js`
- `api/src/utils/currency.js` `toMinor` / `fromMinor` use `currencyDigits` and `BigInt` for parsing

### Items

`api/src/models/item.model.js`: `selling_price` is **`Number`** (major units).

### Branch / shop currency metadata

Branch documents include locale fields such as `client_dateformat`, `time_zone` (`branch.model.js`). Currency code and digit precision are resolved for APIs through settings/branch helpers using `api/src/utils/currency.js` `policy()` — often derived from `currency_text` labels like `"India Rupee / INR or ₹"`.

Iran in setup reference data is linked to ISO **`IRR`** (`src/setup-region-data.js`).

## Dates and times

- Stored as **MongoDB Date** / ISO timestamps on documents (`created_date`, etc.)
- Display aggregation uses branch `client_dateformat` and `time_zone` via `api/src/utils/date-preference.js` (Gregorian formatting strings for `$dateToString`)
- **No Jalali fields** in core schemas today (see JALALI_CALENDAR_DESIGN)

## Transactions and integrity

Critical domains (sales completion, stock movements, payments) use service-layer orchestration; some paths use Mongo transactions where multi-document updates are required — **verify per feature** in the relevant `*.service.js` before changing write paths.

Read-only verification: `api/scripts/audit-money.js` runs `money-invariants` over historical sales.

## Local-only vs synced data

See `api/src/sync/collections.json` and AGENTS.md. Credentials, printer queues, and device-local state are intentionally excluded from blind replication.

## Ghazal / Toman caution

Changing **only** display labels from Rial to Toman **without** a documented **storage convention** risks off-by-10 errors if some layers assume IRR minor units (0 decimal ISO) vs shop-entered integers. See [../localization/TOMAN_CURRENCY_DESIGN.md](../localization/TOMAN_CURRENCY_DESIGN.md) before any migration.

## Related documents

- [BACKEND_ARCHITECTURE.md](BACKEND_ARCHITECTURE.md)
- [../localization/TOMAN_CURRENCY_DESIGN.md](../localization/TOMAN_CURRENCY_DESIGN.md)