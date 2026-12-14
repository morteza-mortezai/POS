# Localization overview

How Posnic handles languages and locale today, and what Ghazal (Persian / Iran) builds on.

Upstream contributor guide: [TRANSLATING.md](../TRANSLATING.md).

## Current behavior summary

| Concern                 | Implementation                                                                        |
| ----------------------- | ------------------------------------------------------------------------------------- |
| Primary source language | **English** (in HTML/JS, not in `languages/en.json`)                                  |
| UI translations         | `languages/<code>.json` keyed by `lang_*` strings                                     |
| Server messages         | `languages/server/<code>.json` → built to `frontend/public/languages/msg-<code>.json` |
| Shared vocabulary       | `languages/_glossary.json`                                                            |
| Language registry       | `frontend/gulpfile.js/config.js` (`LANGUAGES` array)                                  |
| Runtime API             | `PosnicPro.i18n` in `frontend/static/script/js/core/PosnicPro.js`                     |
| Missing keys            | Fallback to **English** passed into `t(key, english)`                                 |
| Direction (RTL)         | `dir: 'rtl'` in config + `PosnicPro.i18n.mark()` + `static/style/css/rtl.css`         |
| Item names              | Per-item translations in DB — [ITEM_LANGUAGES.md](../ITEM_LANGUAGES.md)               |
| Receipt scripts         | Separate font/rendering path — [RECEIPT-LANGUAGES.md](../RECEIPT-LANGUAGES.md)        |

## Persian (`fa`) status (Ghazal foundation)

| Item                                                     | Status                                                                                                                                                                                               |
| -------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Language code                                            | **`fa`** in packs; BCP 47 locale **`fa-IR`** in `languages/install-default.json`                                                                                                                     |
| Registered in language picker                            | Yes — `{ code: 'fa', name: 'فارسی', …, dir: 'rtl' }` in `config.js`                                                                                                                                  |
| New-install default (Ghazal)                             | **`fa`** when browser locale matches nothing shipped — `defaultInstallLanguage` in `frontend/gulpfile.js/config.js`; override with `POSNIC_DEFAULT_LANGUAGE=` (empty) for upstream English behaviour |
| `reviewed` flag                                          | **`false`** until native-speaker sign-off (not beta-blocked in default builds)                                                                                                                       |
| UI key coverage                                          | Regenerate: `node tests/tools/i18n-coverage.js --worksheet fa` — targets **100%** of keys in `languages/_english.json`                                                                               |
| RTL document direction                                   | **Yes** — `fa` ∈ `PosnicPro.i18n._rtl`                                                                                                                                                               |
| Receipt proof sample                                     | `tests/fixtures/receipt-languages.json` includes `fa`                                                                                                                                                |
| Dedicated Noto Persian font in `src/fonts/manifest.json` | **No** — Arabic Noto used for RTL receipts per RECEIPT-LANGUAGES.md                                                                                                                                  |
| Jalali calendar                                          | **Not implemented**                                                                                                                                                                                  |
| Toman / IRR display policy                               | **Ghazal:** store/display **Toman** (`currency_amount_unit`, `formatMoney`) — [MONETARY_AUDIT.md](MONETARY_AUDIT.md)                                                                                 |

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

## Ghazal principles

1. **fa-IR** preference: `fa-IR` / `fa-AF` browser tags map to pack **`fa`**; first run reads `languages/install-default.json` when detection would stay on English.
2. **Persian reviewed** pack — flip `reviewed: true` in `config.js` only after native speaker sign-off.
3. **Terminology glossary** — Iranian retail terms in `languages/_glossary.json` (کالا، مشتری، فاکتور، …); seed with `node tests/tools/seed-from-glossary.js` without overwriting hand edits.
4. **Do not** raise coverage by copying English into empty keys.

### Verifying completeness

```bash
node tests/tools/i18n-coverage.js --worksheet fa
node tests/tools/check-translations.js
npm test -- tests/i18n.test.js tests/i18n-runtime.test.js tests/translation-checks.test.js tests/translation-quality.test.js tests/ghazal-default-language.test.js
```

Empty `fa` values and missing keys fall back to English in `PosnicPro.i18n.t()` — the worksheet lists gaps with screen context.

## Related documents

- [PERSIAN_TRANSLATION_GUIDE.md](PERSIAN_TRANSLATION_GUIDE.md)
- [RTL_IMPLEMENTATION_GUIDE.md](RTL_IMPLEMENTATION_GUIDE.md)
- [IRANIAN_NUMBER_FORMATTING.md](IRANIAN_NUMBER_FORMATTING.md)
- [TOMAN_CURRENCY_DESIGN.md](TOMAN_CURRENCY_DESIGN.md)
- [JALALI_CALENDAR_DESIGN.md](JALALI_CALENDAR_DESIGN.md)
