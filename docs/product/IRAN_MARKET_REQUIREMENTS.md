# Iran market requirements (Ghazal)

Product and compliance **backlog** derived from Ghazal goals and Posnic capabilities. Items are **not implemented** unless marked otherwise.

## Localization and UX

| Requirement | Priority | Posnic baseline |
|-------------|----------|-----------------|
| Persian UI reviewed (`fa`, `reviewed: true`) | P0 | Machine fill, beta |
| RTL sales/KOT polish | P0 | Global `rtl.css` + JS inline debt |
| Persian UI font (e.g. Vazirmatn, IRANSans — **license TBD**) | P1 | DM Sans + Noto fallback |
| Jalali calendar in UI/reports | P0 | Gregorian only |
| Persian / Latin digit preference | P1 | Latin only |
| Toman pricing UX | P0 | IRR reference entry |
| `Asia/Tehran` default timezone for new Iranian branches | P1 | Defaults to Asia/Kolkata |
| Phone +98 validation / display | P2 | intlTelInput present |

## Financial

| Requirement | Notes |
|-------------|-------|
| Clear **amount unit** contract (Rial vs Toman storage) | See TOMAN_CURRENCY_DESIGN |
| Thousand separators for Toman | `fa-IR` Intl |
| Rounding rules for cash | May need Iran-specific tender presets |
| Tax / VAT models for Iran | Posnic India GST-heavy — **greenfield** for Iran |
| Fiscal receipt / SAMM / POS certification | **NEEDS legal/product research** — not in Posnic |

## Payments

| Requirement | Notes |
|-------------|-------|
| Iranian payment switches / SHETAB / IPG | **Not in Posnic** — integration phase |
| Cash-first workflows | Supported |

## Hardware

| Requirement | Notes |
|-------------|-------|
| Thermal receipt UTF-8 Persian | Raster path + Noto Arabic — verify quality |
| Common Iranian printers | **HARDWARE_MATRIX** is global — extend for Ghazal |

## Operations

| Requirement | Notes |
|-------------|-------|
| Offline-first | Core Posnic strength |
| Local backup | `backup-manager` |
| No dependency on Posnic Cloud | Supported for local edition |
| AGPL compliance for distributed binaries | See LICENSE / THIRD-PARTY-NOTICES |

## Out of scope (initial Ghazal MVP unless reprioritized)

- Posnic Cloud white-label branding pipeline
- India e-invoicing ([INDIA_EINVOICING_DESIGN.md](../INDIA_EINVOICING_DESIGN.md))
- Full replacement of India-specific tax reports

## Acceptance themes

Each release candidate should document verified workflows: install → branch setup (Iran) → item → sale → payment → receipt → day report, with screenshots in Persian RTL.

## Related documents

- [GHAZAL_PRODUCT_VISION.md](GHAZAL_PRODUCT_VISION.md)
- [../localization/TOMAN_CURRENCY_DESIGN.md](../localization/TOMAN_CURRENCY_DESIGN.md)
- [../localization/JALALI_CALENDAR_DESIGN.md](../localization/JALALI_CALENDAR_DESIGN.md)