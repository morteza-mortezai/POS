# Coding conventions (observed in Posnic)

Distilled from repository patterns for Ghazal contributors. When in doubt, **match surrounding files**.

## Language and modules

- **JavaScript**, CommonJS (`require`/`module.exports`) in `api/` and Electron `src/`.
- Frontend: browser JS, global `PosnicPro` namespace, jQuery.
- **No TypeScript** in core POS paths.

## File naming (API)

Per [ARCHITECTURE.md](../ARCHITECTURE.md):

- Singular: `*.model.js`, `*.repository.js`, `*.service.js`
- Plural: `*.controller.js`, `*.routes.js`

## Persisted data

- **Do not rename** MongoDB field names in routine changes (sync + field clients).
- Mixed `snake_case` and `camelCase` on documents — follow the model you edit.

## Environment variables

- Read `process.env.POSNIC_*` **inside functions**, not at module top level, when values are set by `main.js` at runtime.

## Internationalization

- User-visible English in JS must use `PosnicPro.i18n.t('lang_key', 'English')`.
- HTML uses `<lang class="lang_key">English</lang>`.
- New keys: add to `languages/_english.json` / tagging tooling per [TRANSLATING.md](../TRANSLATING.md).

## Money and numbers

- Use `api/src/utils/currency.js` for policy, minor units, and formatting in API code.
- Use `CaptainMoney` / mirrored frontend helper for display where already wired.
- Sale integrity rules live in `api/src/utils/money-invariants.js` — update tests if arithmetic rules change.

## Dates

- Use `api/src/utils/date-preference.js` for branch-aware Mongo display formats and timezone — avoid new hard-coded `YYYY/MM/DD` format strings in services.

## CSS

- Prefer **`[dir="rtl"]` scoped** rules in `rtl.css` for mirroring Bootstrap utilities.
- New layout CSS: prefer **logical properties** (`margin-inline-*`, `text-align: start`).

## Features and settings

- Optional behaviors default **off**; settings live on module pages, not Features cards (AGENTS.md).
- Update **universal search** when adding routes or settings controls.

## Tests

- API: Jest in `api/tests/unit`
- Desktop/repo: Node `node --test tests/*.test.js`
- Name tests descriptively; money tests often live beside feature names

## Documentation

- Technical docs in `docs/` with clear **current vs proposed** sections for Ghazal.
- Link from AGENTS.md rather than duplicating long guides.

## Related documents

- [DEVELOPMENT_GUIDE.md](DEVELOPMENT_GUIDE.md)
- [TESTING_STRATEGY.md](TESTING_STRATEGY.md)