# Ghazal product vision

**Ghazal (غزال)** is a commercial Persian-first POS product planned as a fork of [Posnic](https://github.com/Posnic/POS), targeting the Iranian market while preserving Posnic’s offline-first retail and restaurant capabilities.

## Product intent

| Dimension | Ghazal target | Posnic baseline (today) |
|-----------|---------------|-------------------------|
| Primary UI language | Persian (`fa-IR`) | English + 58 language packs |
| Interface direction | RTL default | RTL for `fa` via `dir=rtl` + `rtl.css` |
| Currency UX | Toman (تومان), 0 decimals typical | Multi-currency; Iran listed as **IRR** Rial |
| Calendar | Jalali (Shamsi) display | Gregorian + branch format string |
| Brand | Ghazal / غزال | Posnic |
| Market | Iran (tax, payments, receipts TBD) | Global / India-strong features |

## Maintainability and upgrades

Ghazal should **track upstream Posnic** where possible:

- Merge security and core POS fixes from Posnic.
- Keep localization in `languages/fa.json` and shared i18n infrastructure rather than forking entire modules.
- Avoid renaming sync fields, MongoDB collections, or `appId` without migration budgets.
- Document Ghazal-only behavior in `docs/product/` and `docs/localization/`.

## Architectural non-goals (initial phases)

- Replacing Electron/MongoDB stack
- Rewriting sales engine in a new framework
- Embedding private Posnic Cloud / sync agent sources (see AGENTS.md distribution rules)

## Success criteria (high level)

1. Authorized Iranian operator completes sale E2E in Persian RTL with correct Toman display.
2. Existing Posnic regression tests pass on Ghazal branch (plus Ghazal-specific tests).
3. Upgrade from prior Ghazal release preserves data without silent money scale changes.
4. AGPL and third-party license obligations documented for commercial distribution.

## Related documents

- [IRAN_MARKET_REQUIREMENTS.md](IRAN_MARKET_REQUIREMENTS.md)
- [BRANDING_CUSTOMIZATION.md](BRANDING_CUSTOMIZATION.md)
- [../planning/LOCALIZATION_ROADMAP.md](../planning/LOCALIZATION_ROADMAP.md)