# Persian translation guide (Ghazal)

Operational guide for completing and reviewing **Persian (`fa`)** UI strings on top of Posnic’s i18n system. This does **not** replace [TRANSLATING.md](../TRANSLATING.md).

## Files to edit

| File | Purpose |
|------|---------|
| `languages/fa.json` | Main POS UI strings (`lang_*` keys) |
| `languages/server/fa.json` | API error/toast catalog (English-keyed) |
| `languages/_glossary.json` | Cross-screen vocabulary (`"Save": { "fa": "…" }`) |
| `frontend/gulpfile.js/config.js` | Set `reviewed: true` only after human review |

Do **not** create `languages/en.json` — English remains in source HTML/JS.

## Current coverage baseline

Measured against `languages/_english.json` UI keys:

- **~5357** translated non-empty entries in `fa.json`
- **~77** missing or empty → English fallback at runtime

Regenerate counts:

```bash
node tests/tools/i18n-coverage.js --worksheet fa
```

## Workflow

1. Run coverage worksheet for missing keys and screen context.
2. Translate **full sentences**; keep placeholders `{0}`, `{name}`, brand names, and HTML.
3. Prefer glossary terms for repeated retail words (Item, Customer, Total, Tax).
4. Run mechanical checks:

```bash
node tests/tools/check-translations.js
npm test -- tests/i18n.test.js tests/translation-checks.test.js tests/translation-quality.test.js
```

5. **Screen review** (required for Ghazal): login, sale, return, payment, items, customers, reports, restaurant/KOT, settings, printing.

## Persian-specific language notes

### Script and characters

- Use **Persian** forms where they differ from Arabic (ی vs ي, ک vs ك). Machine translations may mix Arabic glyphs — fix in review.
- **NEEDS INVESTIGATION:** whether search normalization handles Arabic/Persian variant letters (`api/src/utils/safe-search.js`, item search).

### Terminology (suggested directions — not enforced in code)

| English (POS) | Notes for Iranian retail |
|-------------|---------------------------|
| Register / Till | صندوق / ترمینال فروش — pick one consistently |
| Sale / Bill | فاکتور / رسید — distinguish quote vs completed sale |
| Item | کالا / محصول |
| Customer | مشتری |
| GST / VAT labels | Replace with Iranian tax wording only when tax module is localized — until then translate generically |

Document chosen terms in `_glossary.json` so all screens stay aligned.

### Typography in UI

UI fonts are **Latin-centric** (DM Sans). Persian renders via fallback fonts. For Ghazal, plan a **Persian-capable UI font** (see IRAN_MARKET_REQUIREMENTS) — not active today.

### Wording profiles

Shops can override strings per locale via `settings/wording/bundle` (`frontend/static/script/js/core/wording-profiles.js`). Ghazal deployments should document which keys are safe for operators to customize.

## RTL interaction

Persian selects `dir="rtl"` automatically. Longer Persian labels need layout QA on:

- Settings forms (`settings.js`)
- Sales action bar (`sales.js`)
- Data tables with fixed column widths

See [RTL_IMPLEMENTATION_GUIDE.md](RTL_IMPLEMENTATION_GUIDE.md).

## Receipts and kitchen

UI translation ≠ receipt translation. Receipts use:

- Item language snapshots on sale lines ([ITEM_LANGUAGES.md](../ITEM_LANGUAGES.md))
- Unicode raster path + fonts in `src/fonts/` ([RECEIPT-LANGUAGES.md](../RECEIPT-LANGUAGES.md))

Persian receipt sample exists in tests; bundled font path uses **NotoSansArabic** for Arabic script blocks — verify print quality on real 58/80mm printers before claiming production readiness.

## Promoting `fa` out of beta

Per TRANSLATING.md, set `reviewed: true` on the `fa` entry in `config.js` **only** after native speaker sign-off in PR description.

Optional installer flag `POSNIC_REVIEWED_LANGUAGES_ONLY=1` hides unreviewed languages — Ghazal builds may ship with `fa` reviewed and others optional.

## Related documents

- [LOCALIZATION_OVERVIEW.md](LOCALIZATION_OVERVIEW.md)
- [IRANIAN_NUMBER_FORMATTING.md](IRANIAN_NUMBER_FORMATTING.md)