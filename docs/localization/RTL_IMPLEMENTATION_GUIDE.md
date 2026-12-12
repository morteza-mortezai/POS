# RTL implementation guide

Current Posnic RTL support and recommended work for Ghazal (Persian-first).

## Architecture today

### 1. Language metadata

`frontend/gulpfile.js/config.js`:

```javascript
{ code: 'fa', name: 'فارسی', englishName: 'Persian', flag: 'ir', reviewed: false, dir: 'rtl' }
```

Arabic, Hebrew, Urdu also declare `dir: 'rtl'`.

### 2. Document direction (runtime)

`PosnicPro.i18n.mark()` (`frontend/static/script/js/core/PosnicPro.js`):

- Sets `document.documentElement.lang` from `PosnicPro.i18n.code()`
- Sets `dir="rtl"` when primary subtag is in `_rtl` (`ar`, `he`, `fa`, `ur`, `ps`, `sd`, `ug`, `yi`, `dv`, `ckb`)

Runs on load **before** translation JSON fetch so layout direction is immediate.

### 3. CSS mirror layer

`frontend/static/style/css/rtl.css`:

- Scoped exclusively under `[dir="rtl"]`
- Flips sidebar (`.leftbar`), content margin (`.rightbar`), topbar offsets
- Mirrors Bootstrap 4 utilities: `.text-left`/`.text-right`, `.float-*`, `.mr-*`, `.ml-*`, `.pl-*`, `.pr-*`
- Must load **last** in page CSS order — enforced by `tests/i18n.test.js`

### 4. Component-level RTL

Some newer CSS uses logical properties (`margin-inline-start` in `ask-posnic.css`, `business-approval.css`). **Majority of `style.css` / `custom.css` still uses physical `margin-left`/`margin-right`.**

`frontend/static/style/css/record-workspace.css` includes explicit `[dir="rtl"]` rules for record dialogs.

Third-party plugins (Select2, Slick, Summernote) ship partial `[dir="rtl"]` rules under `static/style/plugins/`.

## What RTL does **not** fix automatically

| Category | Examples | Risk for Persian |
|----------|----------|------------------|
| Inline styles in JS | `sales.js` quantity buttons `margin-left:-7px`, table picker `left: 12px` | Controls visually wrong side |
| Positional JS | `.css({ left: off.left })` autocomplete (`sales.js`) | Dropdown misaligned |
| Icons implying direction | `icon-chevron-right`, `fa-angle-left` pagination | Chevrons mirrored in menu but not everywhere |
| Charts / canvases | Report charts | **NEEDS INVESTIGATION** per chart library |
| Electron windows | `src/*.html`, hardware manager | May stay LTR |
| PDF / print layouts | `a4print.css`, receipt designer | Physical margins dominate |
| Mixed LTR in RTL | Numbers, Latin SKUs, barcodes | Desired — use `dir="ltr"` on micro-fields where needed |

## Files with high-impact RTL debt (verified samples)

**JS modules with physical CSS in dynamic HTML:**

- `frontend/static/script/js/modules/js/sales.js`
- `frontend/static/script/js/modules/js/sales_view.js`
- `frontend/static/script/js/modules/js/kot-workspace.js`
- `frontend/static/script/js/modules/js/kot.js`
- `frontend/static/script/js/modules/js/items.js`
- `frontend/static/script/js/modules/js/receiving_view.js`
- `frontend/static/script/js/modules/js/report_dailysales.js`
- `frontend/static/script/js/modules/js/sale-extensions.js`
- `frontend/static/script/js/modules/js/whatsapp.js`
- `frontend/static/script/js/modules/js/stocklog.js`

**Core:**

- `frontend/static/script/js/core/receipt-designer.js`
- `frontend/static/script/js/core/shelf-labels.js`
- `frontend/static/script/js/core/PosnicPro.js`

**CSS with many physical rules (prefer incremental logical migration):**

- `frontend/static/style/css/style.css`
- `frontend/static/style/css/custom.css`
- `frontend/static/style/css/a4print.css`
- `frontend/static/style/css/modules/kot-v2.css`
- `frontend/static/style/css/modules/sales.css`

## Recommended strategy for Ghazal

### Phase A — Keep global mirror (low risk)

- Retain `rtl.css` as safety net for Bootstrap utility classes.
- Ensure every layout page still includes `rtl.css` last.

### Phase B — Logical properties for new edits

For touched code, prefer:

- `margin-inline-start` / `margin-inline-end`
- `padding-inline-*`
- `inset-inline-start` / `inset-inline-end`
- `text-align: start` / `end`

Avoid new `mr-*` / `ml-*` in Ghazal-specific components.

### Phase C — Screen-specific passes (highest value)

Priority order for Iranian operators:

1. **Sales / payment** (`sales.js`, `sales_view.js`)
2. **KOT / restaurant** (`kot-workspace.js`, `kot-v2.css`)
3. **Reports** tables and date filters
4. **Settings** long forms (`settings.js`)
5. **Receipt designer** preview chrome

Replace inline `left`/`right` with CSS classes scoped under `[dir="rtl"]` where mirror utilities cannot reach.

### Phase D — Mixed direction content

| Content | Direction |
|---------|-----------|
| Persian labels | RTL |
| Latin barcodes, card numbers | LTR (`unicode-bidi: plaintext` or `dir="ltr"`) |
| Currency amounts | Usually LTR digits; optional Persian digits per IRANIAN_NUMBER_FORMATTING |

## Testing

Automated:

```bash
npm test -- tests/i18n.test.js tests/i18n-runtime.test.js tests/kitchen-display-i18n.test.js
```

Manual acceptance:

- Toggle `fa` language; confirm `<html dir="rtl">`
- Walk sales flow on 1366×768 and touch layout
- Narrow viewport (mobile POS browsers if used)

Proof tools under `tests/tools/*-layout-proof.cjs` exist for several modules — extend pattern for sales RTL.

## Related documents

- [LOCALIZATION_OVERVIEW.md](LOCALIZATION_OVERVIEW.md)
- [../architecture/FRONTEND_ARCHITECTURE.md](../architecture/FRONTEND_ARCHITECTURE.md)