# Technical debt (localization / Ghazal relevance)

Observed issues verified in codebase review. Not an exhaustive global debt list.

## Internationalization

| Item | Location | Impact |
|------|----------|--------|
| Hard-coded `en-IN` dates | `frontend/static/script/js/modules/js/sales.js` | Wrong locale for Iran |
| Default timezone India | `api/src/utils/date-preference.js` `DEFAULT_TIMEZONE` | Report day boundaries |
| `fa` unreviewed, ~77 empty UI keys | `languages/fa.json` | English fallback on screen |
| Electron/native strings not in i18n | `src/*.html`, `main.js` logs/user messages | Mixed-language install |
| Kitchen/mobile separate catalogs | `api/src/kitchen-board/`, captain apps | Incomplete Persian |

## RTL

| Item | Location | Impact |
|------|----------|--------|
| Inline `left`/`margin-left` in sales/KOT JS | `sales.js`, `kot-workspace.js`, etc. | Broken touch targets in RTL |
| Bootstrap 4 physical utilities | Widespread HTML | Mitigated by `rtl.css`, not complete |
| Minimal `margin-inline-*` adoption | Most CSS | Future maintenance cost |

## Currency / money

| Item | Location | Impact |
|------|----------|--------|
| Ad-hoc money string concat | Various `report_*.js`, `sales.js` | Inconsistent separators |
| Hard-coded `/100` in some KOT guest UI | `report_kot.js` | Wrong when `currencyDigits !== 2` |
| `money-invariants` 0.011 tolerance | `money-invariants.js` | IRR/Toman 0-decimal semantics |
| Iran = IRR only in reference data | `currency.json`, `setup-region-data.js` | No Toman UX |
| Float `sales_total` | `sale.model.js` | Cumulative float noise |

## Typography

| Item | Location | Impact |
|------|----------|--------|
| Latin-first UI fonts | `theme-variables.css` | Persian readability |
| Receipt font: Noto Arabic for `fa` sample | `RECEIPT-LANGUAGES.md` | Glyph quality for Persian |

## Calendar

| Item | Location | Impact |
|------|----------|--------|
| No Jalali | — | Market expectation gap |
| Moment-heavy reporting | `report_*.js` | Migration cost to new calendar lib |

## Branding / identity

| Item | Location | Impact |
|------|----------|--------|
| Tight coupling to Posnic appId/protocol | `package.json`, `main.js` | Ghazal side-by-side install |
| `PosnicPro` global name | Frontend | Rename cost |

## Related documents

- [LOCALIZATION_ROADMAP.md](LOCALIZATION_ROADMAP.md)
- [../localization/RTL_IMPLEMENTATION_GUIDE.md](../localization/RTL_IMPLEMENTATION_GUIDE.md)