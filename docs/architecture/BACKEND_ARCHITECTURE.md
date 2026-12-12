# Backend (API) architecture

The REST API lives in `api/` and runs inside the Electron main process on desktop installs (`src/server.js` → `api/server.js`).

## Stack

- **Node.js** ≥ 22.12 (aligned with Electron 43)
- **Express**, CommonJS throughout
- **Mongoose** models in `api/src/models/`
- Layering convention: `routes/` → `controllers/` → `services/` → `repositories/` → `models/` (with acknowledged legacy controller→model drift)

Endpoint catalog: [API.md](../API.md) (generated from routes).

## Layer responsibilities

| Layer | Path pattern | Responsibility |
|-------|--------------|----------------|
| Routes | `api/src/routes/*.routes.js` | HTTP paths, middleware attachment |
| Controllers | `api/src/controllers/*.controller.js` | Request/response shaping |
| Services | `api/src/services/*.service.js` | Business rules, orchestration |
| Repositories | `api/src/repositories/*.repository.js` | Query/persistence helpers |
| Models | `api/src/models/*.model.js` | Mongoose schemas, hooks |
| Utils | `api/src/utils/` | Cross-cutting helpers (currency, dates, auth, money invariants) |

Legacy **duplicate route mounts** (e.g. `/settings` and `/setting`) remain for old PHP clients — use primary paths in new work.

## Authentication and authorization

Session/token handling, branch scoping, and permission checks are centralized in middleware and helpers such as:

- `api/src/utils/pos-permission.util.js`
- `api/src/utils/branch-access.js`
- `api/src/utils/tenant-context.js`

Exact flow per route: **see controller middleware** on each route file; this document does not duplicate every gate.

## Financial logic (high level)

Money-related code paths share:

- **`api/src/utils/currency.js`** — currency code inference, `currencyDigits`, `toMinor`/`fromMinor`, `format()` via `Intl.NumberFormat`
- **`api/src/utils/money-invariants.js`** — sale/purchase arithmetic rules used in tests and `api/scripts/audit-money.js`
- **`api/src/helpers/bill-payload.js`** — attaches `currencyDigits` to bill/receipt payloads from branch settings
- Sale line totals stored as **JavaScript numbers** on documents (see [DATABASE_ARCHITECTURE.md](DATABASE_ARCHITECTURE.md))

**Localization separation:** Backend should emit **machine values** (numbers, ISO dates in DB, ISO currency codes where required) and optional **display metadata** (`currencySymbol`, `currencyDigits`). Formatting for UI/receipts should not hard-code India-only assumptions in services intended to be generic.

## Settings and reference data

- Shop/branch configuration: `api/src/models/setting.model.js`, `branch.model.js`, `api/src/services/setting.service.js`
- Reference lists exposed to UI: e.g. `GET` handlers serve `currency.json` from `frontend/static/json/currency.json` via `settings.controller.js`
- Country list for setup: embedded in desktop `src/setup-region-data.js` (Iran → **IRR** ISO code)

## Sync

Collection manifest: `api/src/sync/collections.json`. Changes to persisted fields or collection names require gateway/agent alignment (AGENTS.md sync section).

## Background / workers

Price schedules, WhatsApp outbox, tax engines, and extension hosts live under `api/src/services/` and worker entry points. **Not exhaustively listed here** — search `api/src` for `setInterval`, job queues, and `*-worker.js` when touching async behavior.

## Desktop integration

Electron `src/` modules call the local API over HTTP and handle:

- Printing (ESC/POS, PDF, Windows spooler)
- Scales, cash drawer, kitchen display feed
- File uploads path (`POSNIC_UPLOADS_DIR` in `src/server.js`)

Kitchen board i18n: `api/src/kitchen-board/locales/*.json` (separate from main `languages/` packs).

## Error messages and i18n

Server-generated user-visible strings are translated via per-language catalogs in `languages/server/<code>.json`, packaged for the frontend as `msg-<code>.json`. API should continue to return stable **English message keys or English text** with client-side `say()` fallback (see LOCALIZATION_OVERVIEW).

## Testing

- **Unit:** Jest in `api/tests/unit` — `cd api && npm test`
- **Money audit (read-only):** `cd api && node scripts/audit-money.js <mongo-uri>`

## Related documents

- [DATABASE_ARCHITECTURE.md](DATABASE_ARCHITECTURE.md)
- [../localization/TOMAN_CURRENCY_DESIGN.md](../localization/TOMAN_CURRENCY_DESIGN.md)
- [../localization/JALALI_CALENDAR_DESIGN.md](../localization/JALALI_CALENDAR_DESIGN.md)