# Ghazal branding audit

**Status:** Implementation pass completed **2026-12-17** (Ghazal / غزال rebrand on the `morteza-mortezai/POS` fork).

This document classifies **Posnic** occurrences and records what was changed vs intentionally retained.

## Product identity (updated)

| Setting                         | Before            | After                        |
| ------------------------------- | ----------------- | ---------------------------- |
| `build.productName`             | Posnic            | **Ghazal**                   |
| NSIS `shortcutName`             | Posnic            | **Ghazal**                   |
| Default splash / shutdown title | Posnic            | **Ghazal** (`src/splash.js`) |
| `loading.html` document title   | Loading Posnic…   | **Loading Ghazal…**          |
| Linux AppStream `<name>`        | Posnic            | **Ghazal**                   |
| UI `lang_posnic` (en)           | Posnic            | **Ghazal**                   |
| UI `lang_posnic` (fa)           | Posnic            | **غزال**                     |
| English marketing title         | Posnic POS        | **Ghazal POS**               |
| Email footer (non-white-label)  | Powered by Posnic | **Powered by Ghazal**        |
| Kitchen board window title      | … · Posnic        | … · **Ghazal**               |
| Customer order footer           | Powered by Posnic | **Powered by Ghazal**        |

`package.json` `name` remains **`posnic`** (Linux `.deb` id / package manager compatibility per [BRANDING_CUSTOMIZATION.md](../product/BRANDING_CUSTOMIZATION.md)).

## Classification key

1. **User-facing branding** — shown to operators, customers, or installers → **replaced** with Ghazal / غزال.
2. **Internal technical identifier** — breaking if renamed → **retained**; documented below.
3. **Third-party / upstream reference** — AGPL attribution, upstream URLs in legal/historical context → **retained** where required.
4. **Historical documentation** — describes upstream Posnic → **updated** for Ghazal product name where the doc is fork operator-facing; upstream links kept where they are evidence or licence context.

## User-facing branding — changed areas

- **Translations:** all `languages/*.json` values, `api/src/catalogs/wording-core.json`, `languages/server/*` message keys and values, kitchen-board locales, Persian pack (`fa`).
- **Electron / desktop:** `src/main.js` (tray, dialogs, about, cloud UI strings), `src/loading.html`, `src/support-request.html`, `src/update-manager.html`, installer copy in `builds/installer.nsh`, `builds/installer-license.txt`, Linux metainfo and packages index.
- **Web UI:** `frontend/public/*.html` titles and meta, built `frontend/dist` via `npm run prepare:frontend`.
- **Frontend fallbacks:** hardcoded English fallbacks in `frontend/static/script/js/**` (e.g. receipt designer default footer, AI Assist).
- **API messages:** user-visible strings in `api/src` (responses, AI assist, email layout, install, branch limits, root API greeting in `api/app.js`).
- **Order / receipt pages:** `order/receipt.html`, `order/thankyou.html`.
- **Metadata:** `codemeta.json`, `README.md` header, `package.json` description/homepage, `api/package.json` description.

## Internal technical identifiers — retained (compatibility)

| Identifier                               | Value                                       | Reason                                                |
| ---------------------------------------- | ------------------------------------------- | ----------------------------------------------------- |
| npm `name`                               | `posnic`                                    | Existing `.deb` / package names; see product doc      |
| `build.appId`                            | `com.posnic.app`                            | OS install identity, updates, side-by-side rules      |
| URL protocol                             | `posnic://`                                 | Registered handlers and deep links                    |
| MongoDB database                         | `PosnicPro`                                 | Existing shop data paths                              |
| User data / backup folders               | `Posnic-Backups`, etc.                      | No data migration in branding-only work               |
| JS global                                | `PosnicPro`                                 | Entire frontend module surface                        |
| `POSNIC_*` env vars                      | unchanged                                   | Deployment and tooling                                |
| API route paths                          | unchanged                                   | Client contracts                                      |
| `lang_posnic*` i18n keys                 | key names unchanged                         | Stable translation ids                                |
| Windows spooler job prefixes             | some `Ghazal-*` where safe; paths unchanged | Spooler visibility vs compatibility                   |
| Linux `posnic.gpg`, `apt install posnic` | in packages-index template                  | Package repo naming not migrated in this pass         |
| Icon files                               | `builds/512-posnic.png`, `app.ico`          | **Asset filenames unchanged** (see artwork gap below) |

## Third-party / upstream — retained examples

- **Copyright** on upstream files (e.g. Linux metainfo header: Posnic Innovations Private Limited).
- **`THIRD-PARTY-NOTICES.md`**, `LICENSE`, AGPL text referencing upstream.
- **`codemeta.json` `author` / `publisher`** still list Posnic Innovations (original copyright holder).
- **Ask Posnic / AI knowledge fixtures** (`api/tests/fixtures/ask-posnic-knowledge-sources.json`) — training corpus still mentions Posnic in procedural text; separate content migration if Ghazal-specific guides are required.
- **`README.md`** sections still link to upstream Posnic evidence, demo (`demo.posnic.io`), and GitHub Actions badges for `Posnic/POS` where fork CI was not re-pointed.

## Logo and icon artwork gap

No new Ghazal logo binaries were added in this pass. Code still references:

| Asset                                                | Role                                     | Ghazal artwork needed                         |
| ---------------------------------------------------- | ---------------------------------------- | --------------------------------------------- |
| `builds/app.ico`                                     | Windows/Linux app icon                   | Replace with Ghazal mark                      |
| `builds/512-posnic.png`                              | Splash, loading, README                  | Rename or add `512-ghazal.png` and wire paths |
| `builds/icon-256.png`                                | Packaging                                | Same                                          |
| `builds/installerSidebar.bmp`, `installerHeader.bmp` | NSIS installer                           | Ghazal-branded installer art                  |
| `builds/brand-seed/*`                                | First-run seed (cleared on public build) | Optional Ghazal seed pack                     |

Run `npm run art` after new artwork exists.

## Remaining `Posnic` strings (post-pass)

A repository-wide search still finds **many** matches. Expected buckets:

- **`PosnicPro` and related globals** (`PosnicSalePayments`, etc.) — internal API, not product name.
- **`tests/**`** — assertions, fixtures, and descriptions of upstream behavior (update incrementally when tests assert visible copy).
- **`docs/**`** — architecture and localization docs describing upstream or fork lineage.
- **`scripts/**`** — rebrand helpers and dev tooling filenames.
- **Comments** in source (non-user-facing).

**User-visible surfaces verified clean in this pass:** `frontend/public` HTML (no `\bPosnic\b`), default splash title **Ghazal**, login/meta via i18n **Ghazal** / **غزال**.

Re-run audit before release:

```bash
rg '\bPosnic\b' frontend/public src/*.html order api/src/kitchen-board languages/_english.json
```

## Application identity checklist

- [x] Electron `productName` → Ghazal
- [x] Splash default brand → Ghazal
- [x] Login / dashboard titles via `lang_posnic_title` → Ghazal POS / غزال
- [x] Installer user-visible strings → Ghazal (NSIS copy)
- [ ] Executable still derived from `productName` (Ghazal.exe on Windows after rebuild)
- [ ] Custom Ghazal icons in installer (artwork pending)
- [x] `com.posnic.app` unchanged (technical)

## Manual verification checklist

1. Start Electron app — window title and splash show **Ghazal**.
2. Login page — **Ghazal POS** (English) / **غزال** (Persian).
3. Dashboard header and About — **Ghazal**.
4. Kitchen display (`api/src/kitchen-board`) — title ends with **Ghazal**.
5. Online order thank-you / receipt — **Powered by Ghazal**.
6. Thermal receipt default branding line — **Made with Ghazal** (when shop branding unset).
7. Existing MongoDB data opens (`PosnicPro` unchanged).
8. No **mixed** “Ghazal powered by Posnic” in default builds.

## Related documents

- [BRANDING_CUSTOMIZATION.md](../product/BRANDING_CUSTOMIZATION.md)
- [GHAZAL_PRODUCT_VISION.md](../product/GHAZAL_PRODUCT_VISION.md)
- [LOCALIZATION_OVERVIEW.md](../localization/LOCALIZATION_OVERVIEW.md)
