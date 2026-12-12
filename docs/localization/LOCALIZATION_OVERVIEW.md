# Localization overview

How Posnic handles languages and locale today, and what Ghazal (Persian / Iran) builds on.

Upstream contributor guide: [TRANSLATING.md](../TRANSLATING.md).

## Current behavior summary

| Concern | Implementation |
|---------|----------------|
| Primary source language | **English** (in HTML/JS, not in `languages/en.json`) |
| UI translations | `languages/<code>.json` keyed by `lang_*` strings |
| Server messages | `languages/server/<code>.json` → built to `frontend/public/languages/msg-<code>.json` |
| Shared vocabulary | `languages/_glossary.json` |
| Language registry | `frontend/gulpfile.js/config.js` (`LANGUAGES` array) |
| Runtime API | `PosnicPro.i18n` in `frontend/static/script/js/core/PosnicPro.js` |
| Missing keys | Fallback to **English** passed into `t(key, english)` |
| Direction (RTL) | `dir: 'rtl'` in config + `PosnicPro.i18n.mark()` + `static/style/css/rtl.css` |
| Item names | Per-item translations in DB — [ITEM_LANGUAGES.md](../ITEM_LANGUAGES.md) |
| Receipt scripts | Separate font/rendering path — [RECEIPT-LANGUAGES.md](../RECEIPT-LANGUAGES.md) |

## Persian (`fa`) status (verified Dec 2025 workspace)

| Item | Status |
|------|--------|
| Registered in language picker | Yes — `{ code: 'fa', name: 'فارسی', …, dir: 'rtl' }` in `config.js` |
| `reviewed` flag | **`false`** (beta / machine-assisted) |
| UI key coverage | ~**5357** / **5434** `lang_*` keys filled in `languages/fa.json`; **~77** empty/missing → English fallback |
| RTL document direction | **Yes** — `fa` ∈ `PosnicPro.i18n._rtl` |
| Receipt proof sample | `tests/fixtures/receipt-languages.json` includes `fa` |
| Dedicated Noto Persian font in `src/fonts/manifest.json` | **No** — Arabic Noto used for RTL receipts per RECEIPT-LANGUAGES.md |
| Jalali calendar | **Not implemented** |
| Toman / IRR display policy | **Not implemented** — reference data uses **IRR** (`setup-region-data.js`, `currency.json` "Iran Rial") |

## Translation key conventions

- HTML: `<lang class="lang_some_key">English text</lang>`
- JS: `PosnicPro.i18n.t('lang_some_key', 'English text')`
- Attributes: `data-t-title="lang_key"` / `data-t-<attr>` processed by i18n apply pass
- Placeholders: preserve `{name}`, `{0}`, HTML markers — see TRANSLATING.md

## Loading and language switches

1. On load, `PosnicPro.i18n.code()` reads `language_code` (migrated from legacy `language_herf` filename).
2. `PosnicPro.i18n.mark()` sets `lang` and `dir` on `<html>` **before** pack fetch.
3. `PosnicPro.i18n.load()` fetches `languages/<code>.json` (+ msg file) from the service worker/static host — **not awaited** by callers; English shows until JSON arrives.
4. `PosnicPro.i18n.apply()` replaces `<lang>` nodes and attribute-backed strings.

Changing language via `PosnicPro.i18n.select(href)` clears cached dict and server-message index; may require **navigation** to refresh HTML that was not processed by `apply()`.

**Restart:** Not strictly required for dictionary swap, but some modules cache strings at init — screen review needed after switch.

## Build / CI guards

- `node tests/tools/i18n-coverage.js` — coverage worksheets
- `node tests/tools/check-translations.js` — validation
- `tests/i18n.test.js`, `tests/translation-checks.test.js`, `tests/translation-quality.test.js`
- Gulp `buildLangPacks` rejects invalid JSON / mojibake

## Scope boundaries (separate from main UI pack)

- Captain app / mobile POS strings
- Electron native dialogs and `src/*.html` without i18n
- Kitchen board: `api/src/kitchen-board/locales/`
- Customer menu / order microsites (`menu/`, `order/`)
- Summernote Persian: `summernote-fa-IR.js` (plugin only)

## Ghazal principles (target — not current code)

1. **fa-IR** as default for new Ghazal installs (detection + setup wizard defaults).
2. **Persian reviewed** pack — flip `reviewed: true` only after native speaker sign-off.
3. **Terminology glossary** — extend `_glossary.json` for Iranian retail terms before bulk translation edits.
4. **Do not** raise coverage by copying English into empty keys.

## Related documents

- [PERSIAN_TRANSLATION_GUIDE.md](PERSIAN_TRANSLATION_GUIDE.md)
- [RTL_IMPLEMENTATION_GUIDE.md](RTL_IMPLEMENTATION_GUIDE.md)
- [IRANIAN_NUMBER_FORMATTING.md](IRANIAN_NUMBER_FORMATTING.md)
- [TOMAN_CURRENCY_DESIGN.md](TOMAN_CURRENCY_DESIGN.md)
- [JALALI_CALENDAR_DESIGN.md](JALALI_CALENDAR_DESIGN.md)