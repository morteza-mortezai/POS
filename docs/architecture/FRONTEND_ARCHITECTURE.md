# Frontend architecture

Verified against `frontend/` and `frontend/static/script/js/core/PosnicPro.js`.

## Stack

| Layer | Technology |
|-------|------------|
| Shell | Static HTML module pages under `frontend/modules/` and `frontend/static/` |
| JS | jQuery, global `PosnicPro` namespace, feature modules under `frontend/static/script/js/modules/js/` |
| CSS | Bootstrap 4-era utilities, custom themes in `frontend/static/style/css/`, `theme-variables.css` |
| Build | Gulp  (`frontend/gulpfile.js/`) — JS/CSS bundling, fingerprinting, service worker |
| Dates | `moment.js` + timezone (`moment-timezone` usage in sales/reports) |
| Rich text | Summernote, CKEditor plugins in `static/style/plugins/` |

There is **no React/Vue SPA router**; navigation loads HTML modules and attaches scripts listed in `pages_html_map.json` / `pages_css_js_map.json`.

## Build pipeline

`npm run prepare:frontend` runs the Gulp `build` series (`frontend/gulpfile.js/index.js`):

1. Copy static assets (fonts, images, JSON) to `frontend/public/static/`
2. Build CSS/JS bundles with content hashes
3. **Single HTML tree** — per-language HTML copies were removed; see `frontend/gulpfile.js/html.js`
4. Emit language packs to `frontend/public/languages/<code>.json` and `msg-<code>.json`
5. Fingerprint assets and build service worker precache manifest

English UI strings remain **in HTML** as `<lang class="lang_*">English</lang>` and in JS as the second argument to `PosnicPro.i18n.t(key, 'English')`.

## Runtime application object

`PosnicPro` (`frontend/static/script/js/core/PosnicPro.js`) centralizes:

- AJAX helpers, local storage (`PosnicPro.local`), alerts, routing helpers
- **i18n** (`PosnicPro.i18n`) — see [../localization/LOCALIZATION_OVERVIEW.md](../localization/LOCALIZATION_OVERVIEW.md)
- Feature modules registered on `PosnicPro.<feature>` (e.g. `PosnicPro.sales`, `PosnicPro.settings`)

## Layout and navigation

Typical authenticated layout (class names used in `rtl.css`):

- **`.leftbar`** — vertical navigation sidebar (physically left in LTR)
- **`.rightbar`** — main content with **`.topbar`**
- **Universal search / command palette** — `command-palette.js` (must stay in sync with routes per AGENTS.md)

Module HTML lives under `frontend/modules/*.html` (reports, sales, settings, etc.).

## Key user-facing surfaces (file anchors)

| Surface | Primary modules |
|---------|-----------------|
| Sales / billing | `frontend/static/script/js/modules/js/sales.js`, `sales_view.js`, `kot.js`, `kot-workspace.js` |
| Items / inventory | `items.js`, `receiving*.js`, `stocklog.js` |
| Reports | `report_*.js` under `modules/js/` |
| Settings | `settings.js` (very large; currency, locale, features) |
| Receipt designer | `frontend/static/script/js/core/receipt-designer.js` |
| Users / roles | `users.js` |
| Restaurant / tables | `kot-workspace.js`, table flows in `sales.js` |

## Styling and typography

- Default UI font stack: **DM Sans** (self-hosted under `frontend/static/fonts/dmsans/`) with **Noto Sans** fallback — `theme-variables.css`
- RTL does **not** switch to a Persian-specific UI font today; Persian text relies on system/Noto fallbacks unless themed.

## RTL architecture (current)

1. **Declaration:** Languages with `dir: 'rtl'` in `frontend/gulpfile.js/config.js` (Persian `fa` is included).
2. **Runtime:** `PosnicPro.i18n.mark()` sets `<html lang="…" dir="rtl|ltr">` based on `PosnicPro.i18n._rtl` set (`ar`, `he`, `fa`, `ur`, …) — `PosnicPro.js` ~4944–4967.
3. **CSS mirror layer:** `frontend/static/style/css/rtl.css` loaded **last**; rules scoped under `[dir="rtl"]` flip sidebar, Bootstrap `.mr-*`/`.ml-*`, `.text-left`, floats, etc.
4. **Partial logical properties:** A few newer sheets use `margin-inline-*` (e.g. `ask-posnic.css`, `business-approval.css`); most of the codebase still uses physical left/right.

**Known RTL debt:** Inline `style="margin-left:…"`, `left:` positioning, and hardcoded `mr-2` in dynamically built HTML (e.g. `sales.js`, `kot-workspace.js`, `items.js`). These are **not** fully covered by `rtl.css`. See [../localization/RTL_IMPLEMENTATION_GUIDE.md](../localization/RTL_IMPLEMENTATION_GUIDE.md).

## Internationalization touchpoints

| Mechanism | Location |
|-----------|----------|
| Static HTML keys | `<lang class="lang_save_title">Save</lang>` |
| Dynamic strings | `PosnicPro.i18n.t('lang_save_title', 'Save')` |
| Server messages | `languages/msg-<code>.json` + `PosnicPro.i18n.say()` |
| Wording overrides | `wording-profiles.js` fetches `settings/wording/bundle` per locale |
| Build-time validation | `frontend/gulpfile.js/index.js` `buildLangPacks`, mojibake check |

Language change: `PosnicPro.i18n.select(href)` updates `language_code` in local storage; **full page navigation** may still use legacy `language_herf` filename pattern for some flows, but HTML is no longer duplicated per language.

## POS / touch UX

Sales screen builds large amounts of DOM as HTML strings (`sales.js`). Payment tiles, quantity steppers, and restaurant table pickers embed physical directions — high priority for Ghazal RTL QA.

## Electron-only UI

Separate HTML/JS under `src/` for splash, diagnostics, hardware manager, kitchen audio, shop profiles, install wizard — not all paths go through `PosnicPro.i18n`. **NEEDS INVESTIGATION** for complete Persian coverage of native window strings.

## Related documents

- [../localization/LOCALIZATION_OVERVIEW.md](../localization/LOCALIZATION_OVERVIEW.md)
- [../localization/RTL_IMPLEMENTATION_GUIDE.md](../localization/RTL_IMPLEMENTATION_GUIDE.md)
- [BACKEND_ARCHITECTURE.md](BACKEND_ARCHITECTURE.md) (API consumed by frontend)