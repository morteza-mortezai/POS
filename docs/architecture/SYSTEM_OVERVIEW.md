# System overview (Posnic / Ghazal fork baseline)

This document describes **how the Posnic POS repository is structured today**, verified against source. Ghazal (غزال) is a planned Persian-first fork; nothing in this file assumes Ghazal is already implemented.

For the upstream narrative, see also [ARCHITECTURE.md](../ARCHITECTURE.md).

## Product shape

Posnic is an **offline-first** point of sale:

- **Electron** desktop shell (`src/main.js`) hosts the UI and boots the API **in-process** (not a separate Node service on the till).
- **MongoDB Community Server** runs as a **bundled child process** (`src/mongodb-manager.js`).
- The **web UI** (`frontend/`) is served over HTTP to `BrowserWindow` instances against the local API.
- **Optional cloud sync** uses a separately delivered sync agent and gateway (not required for local operation).

```
┌─────────────────────────────────────────────────────────┐
│  Electron (src/main.js)                                 │
│    ├── MongoDB (bundled, supervised)                    │
│    ├── Express API (api/, loaded via src/server.js)     │
│    ├── sync-agent (optional, src/sync-agent-manager.js) │
│    └── BrowserWindow → frontend/public (HTTP)           │
└─────────────────────────────────────────────────────────┘
```

## Repository map (major directories)

| Path | Role |
|------|------|
| `src/` | Electron main process: windows, IPC, printers, scales, MongoDB, API bootstrap, cloud, updates |
| `api/` | Express REST API (models, repositories, services, controllers, routes, sync metadata) |
| `frontend/` | Gulp-built SPA: HTML modules, bundled JS/CSS, static assets, language pack output |
| `languages/` | UI translation JSON (`<code>.json`), glossary, server message catalogs (`server/`) |
| `tests/` | Desktop/repo-level tests (Node test runner); API tests live in `api/tests/` |
| `scripts/` | Build, packaging, translation tooling, local checks |
| `builds/` | Installer art, icons, NSIS hooks, optional `brand-seed/`, bundled runtime dirs |
| `connectors/` | Connector packages (e.g. WhatsApp bridge under `connectors/whatsapp/`) |
| `menu/`, `order/` | Customer ordering / menu assets (packaged as extraResources) |
| `docs/` | Project documentation (this tree plus many topic guides) |
| `mongodb/` | Platform MongoDB binaries for packaging (when present in workspace) |

**Note:** Upstream docs mention `brands/` for white-label definitions; that directory is **not present** in this checkout. Brand seeding uses `builds/brand-seed/` at build time and user-data branding at runtime (`src/main.js`).

## Entry points

| Entry | File | Purpose |
|-------|------|---------|
| Desktop app | `package.json` → `"main": "src/main.js"` | Electron lifecycle, starts MongoDB + API + windows |
| API (desktop) | `src/server.js` | Wires module paths, calls into `api/server.js` |
| API (standalone) | `api/server.js` | Self-hosted / dev API entry |
| Frontend build | `frontend/gulpfile.js/index.js` (`npm run prepare:frontend`) | Produces `frontend/public/` |
| Frontend runtime | `frontend/public/index.html` + hashed bundles | Loaded in Electron/browser |

## Ports and coexistence

`src/local-ports.js` derives MongoDB and API ports from the **application name** (hash into 47000–47899 / 42000–42899), persisted in user data `.ports.json`. Stock Posnic typically uses **47590** / **42590**; a renamed `productName` in `package.json` gets a different pair so two branded builds can coexist.

**Critical rule (documented in ARCHITECTURE.md):** never read `process.env.POSNIC_MONGO_PORT` at module scope in code loaded before `main.js` sets env vars.

## Data stores

- Default local database name: **`PosnicPro`** (`mongodb://127.0.0.1:<port>/PosnicPro` in `src/main.js`).
- User data directory: Electron `app.getPath('userData')` — overridable with absolute `POSNIC_USER_DATA` (`src/user-data-path.js`). Default folder name follows the app (`posnic` on Linux per DEVELOPMENT.md).

## White-label / branding hooks (current)

Without implementing Ghazal branding:

1. **`seedBrandFromBuild()`** — copies `brand-seed/brand.json` + logos from installer resources on first launch (`src/main.js`).
2. **`refreshBrand()`** — fetches brand from Posnic Cloud when connected.
3. **`productName` / `appId`** in `package.json` `build` section affect installer identity and port derivation.

Cloud white-label **build pipeline** is outside this public repository (see [ARCHITECTURE.md](../ARCHITECTURE.md#white-label)).

## Testing at a glance

| Suite | Location | Command |
|-------|----------|---------|
| API unit | `api/tests/unit` | `cd api && npm test` |
| Desktop | `tests/*.test.js` | `npm test` (repo root) |
| i18n / RTL | `tests/i18n.test.js`, `tests/i18n-runtime.test.js` | root `npm test` |
| Packaging | `scripts/check-packaged-modules.js` | `npm run check:modules` |

See [development/TESTING_STRATEGY.md](../development/TESTING_STRATEGY.md).

## Ghazal fork implications (planning only)

- **Maintainability:** Prefer extending existing i18n (`PosnicPro.i18n`), `rtl.css`, and `api/src/utils/currency.js` rather than parallel systems.
- **Upgrade path:** Avoid renaming persisted MongoDB fields, sync collection names, or `appId`/protocol handlers without a migration plan.
- **Distribution:** Repository license is **AGPL-3.0-only** for Posnic source; commercial redistribution requires compliance review (see [product/BRANDING_CUSTOMIZATION.md](../product/BRANDING_CUSTOMIZATION.md)).

## Related documents

- [FRONTEND_ARCHITECTURE.md](FRONTEND_ARCHITECTURE.md)
- [BACKEND_ARCHITECTURE.md](BACKEND_ARCHITECTURE.md)
- [DATABASE_ARCHITECTURE.md](DATABASE_ARCHITECTURE.md)
- [../localization/LOCALIZATION_OVERVIEW.md](../localization/LOCALIZATION_OVERVIEW.md)