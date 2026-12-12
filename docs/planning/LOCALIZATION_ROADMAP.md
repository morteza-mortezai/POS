# Localization roadmap (Ghazal)

Prioritized stages for Persian-first, Iran-ready POS. Dependencies are ordered so money and calendar semantics are decided before wide UI translation freeze.

---

## Stage 1 — Foundation (documentation & decisions)

**Objectives:** Shared understanding; no production behavior change required.

| Item | Deliverable |
|------|-------------|
| Architecture docs | `docs/architecture/*`, `docs/localization/*` |
| Toman storage decision | Sign-off on Option A/B/C in TOMAN_CURRENCY_DESIGN |
| Branding strategy | appId vs display-only (BRANDING_CUSTOMIZATION) |
| Jalali library pick | Spike in branch — NEEDS INVESTIGATION |

**Risks:** Wrong monetary decision forces double migration.

**Acceptance:** Product owner can answer “what unit is stored in MongoDB?”

---

## Stage 2 — Persian localization

**Objectives:** Reviewed Persian UI; glossary consistency.

**Changes:**

- Complete/review `languages/fa.json`, `languages/server/fa.json`
- Update `_glossary.json` for Iranian retail terms
- Set `reviewed: true` for `fa` in `frontend/gulpfile.js/config.js` after QA
- Ghazal install default: `PosnicPro.i18n.detect()` with `fa-IR` preference

**Files:** `languages/*`, `config.js`, setup wizard copy in `src/simple-setup.js` / frontend install flows — **locate exact entry in implementation**

**Dependencies:** Stage 1 glossary.

**Risks:** Machine translations wrong on payment/tax strings.

**Tests:** `check-translations.js`, i18n tests, manual sale walkthrough.

---

## Stage 3 — RTL

**Objectives:** Sales, KOT, reports usable in RTL without mis-tapped controls.

**Changes:**

- Extend `rtl.css` for new utilities
- Refactor high-traffic inline styles in `sales.js`, `kot-workspace.js`, `items.js`
- Record workspace / receipt designer RTL rules

**Dependencies:** Stage 2 (longer Persian labels).

**Risks:** Regression in LTR languages.

**Tests:** `i18n.test.js`, new layout proofs, manual touch QA.

---

## Stage 4 — Iranian formatting

**Objectives:** Toman, separators, optional Persian digits, Jalali display.

**Changes:**

- Implement display formatters (frontend + receipt/PDF boundaries)
- Branch defaults: Iran country, `Asia/Tehran`, calendar setting
- Optional: `currencyDigits` / unit metadata per TOMAN decision
- Replace `en-IN` date snippets in `sales.js` with branch-aware formatters

**Files:** `api/src/utils/currency.js`, settings models, `date-preference.js`, `sales.js`, `escpos-receipt.js`, reports

**Dependencies:** Stage 1 Toman decision; Stage 3 for RTL number alignment.

**Risks:** Money migration; sync field additions.

**Tests:** currency unit tests, `audit-money.js` on clone, Jalali formatter tests.

---

## Stage 5 — Ghazal branding

**Objectives:** Customer-visible Ghazal identity.

**Changes:** Icons, `productName`, installer, login/splash, update channel metadata.

**Dependencies:** Legal review (AGPL, trademarks).

**Risks:** appId change breaks updates — see BRANDING_CUSTOMIZATION.

**Tests:** Packaging checks, smoke install.

---

## Stage 6 — Iranian market readiness

**Objectives:** Payments, fiscal, support workflows.

**Changes:** IPG integrations, receipt legal text, tax modules — **spec per IRAN_MARKET_REQUIREMENTS**.

**Dependencies:** Stages 2–4 stable.

**Risks:** Regulatory compliance — legal review required.

---

## Recommended implementation order (summary)

1. Stage 1 decisions (money, branding ID, Jalali lib)
2. Stage 2 Persian review (parallel with Stage 3 RTL on sales screen)
3. Stage 4 formatting (blocked on money decision)
4. Stage 5 branding (can parallel Stage 2–3 for visual identity)
5. Stage 6 market integrations

## Related documents

- [IMPLEMENTATION_CHECKLIST.md](IMPLEMENTATION_CHECKLIST.md)
- [TECHNICAL_DEBT.md](TECHNICAL_DEBT.md)