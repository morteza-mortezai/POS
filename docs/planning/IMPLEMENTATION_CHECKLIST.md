# Implementation checklist (Ghazal)

Use as a gate list for implementation PRs. Check only items touched by the PR.

## Before any localization PR

- [ ] Read [TOMAN_CURRENCY_DESIGN.md](../localization/TOMAN_CURRENCY_DESIGN.md) if touching money
- [ ] Read AGENTS.md sync section if touching persisted fields
- [ ] No English placeholders added to `fa.json` to pass coverage alone

## Persian translation PR

- [ ] Keys added/updated in `languages/fa.json` (+ server catalog if API messages)
- [ ] Glossary updated when changing shared terms
- [ ] `node tests/tools/check-translations.js`
- [ ] `npm test -- tests/i18n.test.js tests/translation-checks.test.js`
- [ ] Screenshot or note of screens reviewed

## RTL PR

- [ ] `<html dir>` still set via `PosnicPro.i18n.mark()`
- [ ] `rtl.css` remains last-loaded (or test updated intentionally)
- [ ] No new unscoped global CSS that breaks LTR
- [ ] Sales or KOT manual test in `fa`

## Currency PR

- [ ] Documented storage unit (Rial/Toman/minor)
- [ ] `currency.js` / settings alignment
- [ ] `audit-money.js` on sample DB (read-only)
- [ ] Receipt/reprint snapshot semantics preserved

## Jalali PR

- [ ] DB still stores UTC `Date`
- [ ] Timezone `Asia/Tehran` for Iranian branches tested
- [ ] Export formats documented (ISO + Jalali)

## Branding PR

- [ ] THIRD-PARTY-NOTICES and LICENSE preserved in packages
- [ ] `check:attribution` pass
- [ ] Update channel / appId impact documented

## Release PR

- [ ] `npm run check` / relevant tests reported
- [ ] Upgrade/migration notes for existing Ghazal installs
- [ ] Sync manifest updated if collections changed

## Related documents

- [LOCALIZATION_ROADMAP.md](LOCALIZATION_ROADMAP.md)
- [../development/TESTING_STRATEGY.md](../development/TESTING_STRATEGY.md)