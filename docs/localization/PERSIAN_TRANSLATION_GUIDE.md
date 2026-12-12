# Persian translation guide (Ghazal)

Operational guide for completing and reviewing **Persian (`fa`, locale `fa-IR`)** UI strings on top of Posnic’s i18n system. This does **not** replace [TRANSLATING.md](../TRANSLATING.md).

## Files to edit

| File | Purpose |
|------|---------|
| `languages/fa.json` | Main POS UI strings (`lang_*` keys) |
| `languages/server/fa.json` | API error/toast catalog (English-keyed) |
| `languages/_glossary.json` | Cross-screen vocabulary (`"Save": { "fa": "…" }`) |
| `frontend/gulpfile.js/config.js` | `defaultInstallLanguage`, `reviewed: true` only after human review |

Do **not** create `languages/en.json` — English remains in source HTML/JS.

## How translations work

1. **Source:** English in HTML (`<lang class="lang_*">`) and JS (`PosnicPro.i18n.t('lang_*', 'English')`).
2. **Packs:** `languages/<code>.json` keyed by `lang_*`; server messages in `languages/server/<code>.json`.
3. **Runtime:** `PosnicPro.i18n` in `frontend/static/script/js/core/PosnicPro.js` — load, `apply()`, `t()`, `say()` for API text.
4. **Missing keys:** Empty or absent values show the English fallback passed into `t()` — never fill with English in `fa.json` to cheat coverage.
5. **Placeholders:** Preserve `{0}`, `{name}`, brand names, and allowed HTML (`<span>`, `<i>`, …) exactly.
6. **Ghazal first run:** Build writes `languages/install-default.json` (`code: fa`, `locale: fa-IR`). Browser `fa-IR` resolves via BCP 47 aliases; otherwise install default applies when detection would use English.

## Naming conventions

- Keys: `lang_snake_case` matching the English source key in HTML/JS.
- Glossary rows: English **term as used on screen** (e.g. `"Dashboard"`, `"Purchase"`).
- Product copy: natural Iranian Persian; POS terms from glossary where they fit **in context** (فاکتور vs رسید for completed sale vs payment slip).

### Ghazal terminology (preferred)

| English (POS) | Persian (when it fits) |
|---------------|-------------------------|
| Product / Item | کالا |
| Products | کالاها |
| Customer | مشتری |
| Supplier | تأمین‌کننده |
| Sales | فروش |
| Purchase | خرید |
| Inventory / Stock | موجودی (انبار) |
| Invoice | فاکتور (or رسید in receipt context) |
| Receipt | رسید |
| Payment | پرداخت |
| Discount | تخفیف |
| Quantity | تعداد |
| Price | قیمت |
| Total | جمع کل |
| Settings | تنظیمات |
| Dashboard | داشبورد |
| Employee | کارمند |
| Cashier | صندوقدار |

## Workflow

1. Regenerate the gap worksheet:

```bash
node tests/tools/i18n-coverage.js --worksheet fa
```

2. Translate **full sentences**; run the glossary seeder only for new terms (does not overwrite existing `fa.json` values):

```bash
node tests/tools/seed-from-glossary.js fa
```

3. Mechanical checks:

```bash
node tests/tools/check-translations.js
npm test -- tests/i18n.test.js tests/i18n-runtime.test.js tests/translation-checks.test.js tests/translation-quality.test.js tests/ghazal-default-language.test.js
```

4. **Screen review** (required before `reviewed: true`): login, sale, return, payment, items, customers, reports, restaurant/KOT, settings, printing.

5. Merge worksheet results:

```bash
node tests/tools/i18n-coverage.js --merge fa --out fa-to-translate.json
```

## Persian-specific language notes

### Script and characters

- Use **Persian** forms where they differ from Arabic (ی vs ي, ک vs ك). Machine translations may mix Arabic glyphs — fix in review.
- **NEEDS INVESTIGATION:** whether search normalization handles Arabic/Persian variant letters (`api/src/utils/safe-search.js`, item search).

### Typography in UI

UI fonts are **Latin-centric** (DM Sans). Persian renders via fallback fonts. A dedicated Persian UI font is planned separately — not part of this foundation stage.

### Wording profiles

Shops can override strings per locale via `settings/wording/bundle` (`frontend/static/script/js/core/wording-profiles.js`).

## Receipts and kitchen

UI translation ≠ receipt translation. See [ITEM_LANGUAGES.md](../ITEM_LANGUAGES.md) and [RECEIPT-LANGUAGES.md](../RECEIPT-LANGUAGES.md).

## Promoting `fa` out of beta

Per [TRANSLATING.md](../TRANSLATING.md), set `reviewed: true` on the `fa` entry in `config.js` **only** after native speaker sign-off in the PR description.

`POSNIC_REVIEWED_LANGUAGES_ONLY=1` builds with reviewed languages only — optional for installers that want a narrower menu.

## Out of scope (separate stages)

RTL layout polish, Toman currency, Jalali calendar, branding replacement, captain/menu microsites.

## Related documents

- [LOCALIZATION_OVERVIEW.md](LOCALIZATION_OVERVIEW.md)
- [IRANIAN_NUMBER_FORMATTING.md](IRANIAN_NUMBER_FORMATTING.md)