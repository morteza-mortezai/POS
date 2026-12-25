# Persian localization audit (Ghazal)

Generated: 2026-12-25T14:33:16.052Z

## Summary

- Files scanned (hardcoded English pass): **1530**
- Files with hardcoded English findings: **217**
- Total findings: **167**

| Priority | Count |
| -------- | ----: |
| critical |    34 |
| high     |   120 |
| medium   |    13 |
| low      |     0 |

## Pack coverage

- UI `languages/fa.json`: {"enKeys":6172,"missing":0,"empty":0,"englishMirror":13}
- Server `languages/server/fa.json`: {"enKeys":1409,"missing":0,"empty":0}
- Customer menu runtime: {"keys":410,"missingInRuntime":0,"runtimeFaKeys":410}
- Referenced `lang_*` keys: {"used":6193,"missingOrEmpty":31}

## Architecture notes

- Main POS UI: `PosnicPro.i18n` + `languages/fa.json` + `languages/server/fa.json`
- Kitchen board: `api/src/kitchen-board/i18n.js` + `locales/fa.json`
- Customer /menu and /order: `menu/i18n.js` (mirrored to `order/assets/i18n.js`) English-keyed `DICT.fa`
- Ghazal default install language: `fa` in `frontend/gulpfile.js/config.js`

## Findings (sample)

### MEDIUM: ui-pack-english-mirror

- **File:** `languages/fa.json`
- **Text / key:** lang_en_us: en_US
- **Status:** identical-to-english
- **Recommendation:** Provide Persian wording

### MEDIUM: ui-pack-english-mirror

- **File:** `languages/fa.json`
- **Text / key:** lang_no_reply_yourshop_com: no-reply@yourshop.com
- **Status:** identical-to-english
- **Recommendation:** Provide Persian wording

### MEDIUM: ui-pack-english-mirror

- **File:** `languages/fa.json`
- **Text / key:** lang_openrouter: OpenRouter
- **Status:** identical-to-english
- **Recommendation:** Provide Persian wording

### MEDIUM: ui-pack-english-mirror

- **File:** `languages/fa.json`
- **Text / key:** lang_pax_2: PAX
- **Status:** identical-to-english
- **Recommendation:** Provide Persian wording

### MEDIUM: ui-pack-english-mirror

- **File:** `languages/fa.json`
- **Text / key:** lang_pharmacode: Pharmacode
- **Status:** identical-to-english
- **Recommendation:** Provide Persian wording

### MEDIUM: ui-pack-english-mirror

- **File:** `languages/fa.json`
- **Text / key:** lang_rc: RC
- **Status:** identical-to-english
- **Recommendation:** Provide Persian wording

### MEDIUM: ui-pack-english-mirror

- **File:** `languages/fa.json`
- **Text / key:** lang_sid_title: SID
- **Status:** identical-to-english
- **Recommendation:** Provide Persian wording

### MEDIUM: ui-pack-english-mirror

- **File:** `languages/fa.json`
- **Text / key:** lang_sms: SMS
- **Status:** identical-to-english
- **Recommendation:** Provide Persian wording

### MEDIUM: ui-pack-english-mirror

- **File:** `languages/fa.json`
- **Text / key:** lang_ta: TA
- **Status:** identical-to-english
- **Recommendation:** Provide Persian wording

### MEDIUM: ui-pack-english-mirror

- **File:** `languages/fa.json`
- **Text / key:** lang_textlocal: Textlocal
- **Status:** identical-to-english
- **Recommendation:** Provide Persian wording

### MEDIUM: ui-pack-english-mirror

- **File:** `languages/fa.json`
- **Text / key:** lang_turbo_c: Turbo C
- **Status:** identical-to-english
- **Recommendation:** Provide Persian wording

### MEDIUM: ui-pack-english-mirror

- **File:** `languages/fa.json`
- **Text / key:** lang_upc: UPC
- **Status:** identical-to-english
- **Recommendation:** Provide Persian wording

### MEDIUM: ui-pack-english-mirror

- **File:** `languages/fa.json`
- **Text / key:** lang_way2sms: Way2SMS
- **Status:** identical-to-english
- **Recommendation:** Provide Persian wording

### CRITICAL: customer-i18n-english

- **File:** `order/assets/i18n.js`
- **Text / key:** Google Pay
- **Status:** untranslated
- **Recommendation:** Update scripts/data/customer-fa-map.js

### CRITICAL: customer-i18n-english

- **File:** `order/assets/i18n.js`
- **Text / key:** PhonePe
- **Status:** untranslated
- **Recommendation:** Update scripts/data/customer-fa-map.js

### CRITICAL: customer-i18n-english

- **File:** `order/assets/i18n.js`
- **Text / key:** Paytm
- **Status:** untranslated
- **Recommendation:** Update scripts/data/customer-fa-map.js

### CRITICAL: referenced-missing-key

- **File:** `languages/fa.json`
- **Text / key:** lang_choosecustomer
- **Status:** missing-or-empty
- **Recommendation:** Add translation to languages/fa.json

### CRITICAL: referenced-missing-key

- **File:** `languages/fa.json`
- **Text / key:** lang_receive_stock_supplier_invoice_number
- **Status:** missing-or-empty
- **Recommendation:** Add translation to languages/fa.json

### CRITICAL: referenced-missing-key

- **File:** `languages/fa.json`
- **Text / key:** lang_edit
- **Status:** missing-or-empty
- **Recommendation:** Add translation to languages/fa.json

### CRITICAL: referenced-missing-key

- **File:** `languages/fa.json`
- **Text / key:** lang_login_here
- **Status:** missing-or-empty
- **Recommendation:** Add translation to languages/fa.json

### CRITICAL: referenced-missing-key

- **File:** `languages/fa.json`
- **Text / key:** lang_search_again
- **Status:** missing-or-empty
- **Recommendation:** Add translation to languages/fa.json

### CRITICAL: referenced-missing-key

- **File:** `languages/fa.json`
- **Text / key:** lang_search_all_matches
- **Status:** missing-or-empty
- **Recommendation:** Add translation to languages/fa.json

### CRITICAL: referenced-missing-key

- **File:** `languages/fa.json`
- **Text / key:** lang_reason_
- **Status:** missing-or-empty
- **Recommendation:** Add translation to languages/fa.json

### CRITICAL: referenced-missing-key

- **File:** `languages/fa.json`
- **Text / key:** lang_continue
- **Status:** missing-or-empty
- **Recommendation:** Add translation to languages/fa.json

### CRITICAL: referenced-missing-key

- **File:** `languages/fa.json`
- **Text / key:** lang_captain_payment_uncertain
- **Status:** missing-or-empty
- **Recommendation:** Add translation to languages/fa.json

### CRITICAL: referenced-missing-key

- **File:** `languages/fa.json`
- **Text / key:** lang_captain_payment_connect
- **Status:** missing-or-empty
- **Recommendation:** Add translation to languages/fa.json

### CRITICAL: referenced-missing-key

- **File:** `languages/fa.json`
- **Text / key:** lang_captain_payment_storage
- **Status:** missing-or-empty
- **Recommendation:** Add translation to languages/fa.json

### CRITICAL: referenced-missing-key

- **File:** `languages/fa.json`
- **Text / key:** lang_settings_title
- **Status:** missing-or-empty
- **Recommendation:** Add translation to languages/fa.json

### CRITICAL: referenced-missing-key

- **File:** `languages/fa.json`
- **Text / key:** lang_all_title
- **Status:** missing-or-empty
- **Recommendation:** Add translation to languages/fa.json

### CRITICAL: referenced-missing-key

- **File:** `languages/fa.json`
- **Text / key:** lang_x
- **Status:** missing-or-empty
- **Recommendation:** Add translation to languages/fa.json

### CRITICAL: referenced-missing-key

- **File:** `languages/fa.json`
- **Text / key:** lang_customer_cancelled
- **Status:** missing-or-empty
- **Recommendation:** Add translation to languages/fa.json

### CRITICAL: referenced-missing-key

- **File:** `languages/fa.json`
- **Text / key:** lang_there_are_no_items_available
- **Status:** missing-or-empty
- **Recommendation:** Add translation to languages/fa.json

### CRITICAL: referenced-missing-key

- **File:** `languages/fa.json`
- **Text / key:** lang_unknown
- **Status:** missing-or-empty
- **Recommendation:** Add translation to languages/fa.json

### CRITICAL: referenced-missing-key

- **File:** `languages/fa.json`
- **Text / key:** lang_choose_cover
- **Status:** missing-or-empty
- **Recommendation:** Add translation to languages/fa.json

### CRITICAL: referenced-missing-key

- **File:** `languages/fa.json`
- **Text / key:** lang_photos
- **Status:** missing-or-empty
- **Recommendation:** Add translation to languages/fa.json

### CRITICAL: referenced-missing-key

- **File:** `languages/fa.json`
- **Text / key:** lang_channel_
- **Status:** missing-or-empty
- **Recommendation:** Add translation to languages/fa.json

### CRITICAL: referenced-missing-key

- **File:** `languages/fa.json`
- **Text / key:** lang_claim_
- **Status:** missing-or-empty
- **Recommendation:** Add translation to languages/fa.json

### CRITICAL: referenced-missing-key

- **File:** `languages/fa.json`
- **Text / key:** lang_applied_to_balance
- **Status:** missing-or-empty
- **Recommendation:** Add translation to languages/fa.json

### CRITICAL: referenced-missing-key

- **File:** `languages/fa.json`
- **Text / key:** lang_excess_credit
- **Status:** missing-or-empty
- **Recommendation:** Add translation to languages/fa.json

### CRITICAL: referenced-missing-key

- **File:** `languages/fa.json`
- **Text / key:** lang_no_categories_found_with_available_or_nega
- **Status:** missing-or-empty
- **Recommendation:** Add translation to languages/fa.json

### CRITICAL: referenced-missing-key

- **File:** `languages/fa.json`
- **Text / key:** lang_purchase_invoice
- **Status:** missing-or-empty
- **Recommendation:** Add translation to languages/fa.json

### CRITICAL: referenced-missing-key

- **File:** `languages/fa.json`
- **Text / key:** lang_purchase_return_invoice
- **Status:** missing-or-empty
- **Recommendation:** Add translation to languages/fa.json

### CRITICAL: referenced-missing-key

- **File:** `languages/fa.json`
- **Text / key:** lang_sales_return_receipt
- **Status:** missing-or-empty
- **Recommendation:** Add translation to languages/fa.json

### CRITICAL: referenced-missing-key

- **File:** `languages/fa.json`
- **Text / key:** lang_ai_spend_recorded
- **Status:** missing-or-empty
- **Recommendation:** Add translation to languages/fa.json

### CRITICAL: referenced-missing-key

- **File:** `languages/fa.json`
- **Text / key:** lang_ai_spend_pending
- **Status:** missing-or-empty
- **Recommendation:** Add translation to languages/fa.json

### CRITICAL: referenced-missing-key

- **File:** `languages/fa.json`
- **Text / key:** lang_ai_unconfirmed_requests
- **Status:** missing-or-empty
- **Recommendation:** Add translation to languages/fa.json

### CRITICAL: referenced-missing-key

- **File:** `languages/fa.json`
- **Text / key:** lang_ai_voice_pending
- **Status:** missing-or-empty
- **Recommendation:** Add translation to languages/fa.json

### HIGH: hardcoded-english

- **File:** `frontend/static/offline.html` line 32
- **Text / key:** Try now
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/pages/jquery.autocomplete.init.js` line 46
- **Text / key:** You selected:
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/pages/jquery.autocomplete.init.js` line 52
- **Text / key:** You selected: none
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/pages/jquery.autocomplete.init.js` line 67
- **Text / key:** You selected:
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/pages/jquery.calendar.js` line 47
- **Text / key:** Change event name
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/pages/jquery.calendar.js` line 74
- **Text / key:** Insert Event Name
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/pages/jquery.calendar.js` line 75
- **Text / key:** Category
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/pages/jquery.calendar.js` line 77
- **Text / key:** Danger
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/pages/jquery.calendar.js` line 78
- **Text / key:** Success
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/pages/jquery.calendar.js` line 79
- **Text / key:** Purple
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/pages/jquery.calendar.js` line 80
- **Text / key:** Primary
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/pages/jquery.calendar.js` line 81
- **Text / key:** Pink
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/pages/jquery.calendar.js` line 82
- **Text / key:** Info
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/pages/jquery.calendar.js` line 83
- **Text / key:** Inverse
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/pages/jquery.calendar.js` line 84
- **Text / key:** Warning
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 350
- **Text / key:** All Time
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 551
- **Text / key:** Update
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 732
- **Text / key:** Filter
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 1168
- **Text / key:** Could not load the report tools - check the connection and try again.
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 1196
- **Text / key:** Could not open printing. Download the PDF and try printing it again.
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 1202
- **Text / key:** PDF saved. Open it to print. Update the desktop app for direct printing.
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 1277
- **Text / key:** Run the report first, then export it.
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 1284
- **Text / key:** Page
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 1305
- **Text / key:** Period:
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 1417
- **Text / key:** PDF tools not loaded - refresh and retry.
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 1430
- **Text / key:** Allow pop-ups so the report can print.
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 1443
- **Text / key:** Run the report first, then export it.
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 1463
- **Text / key:** Email this report
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 1466
- **Text / key:** Send to
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 1470
- **Text / key:** Cancel
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 1471
- **Text / key:** Send
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 1476
- **Text / key:** Enter a valid email address
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 1508
- **Text / key:** Run the report first, then export it.
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 1638
- **Text / key:** Could not load every report row for export. Please try again.
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 1747
- **Text / key:** Export
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 1749
- **Text / key:** Download A4 PDF
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 1750
- **Text / key:** Export CSV
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 1751
- **Text / key:** Excel
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 1752
- **Text / key:** Email
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 2054
- **Text / key:** Select must atleast one row!!.
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 2418
- **Text / key:** Enter PIN instead
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 2422
- **Text / key:** Swipe card instead
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 2437
- **Text / key:** Swipe a card
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 2523
- **Text / key:** Loading…
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 2539
- **Text / key:** Not clocked in
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 2606
- **Text / key:** All employees
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 2666
- **Text / key:** Run the report first. There is nothing to export.
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 2694
- **Text / key:** No shifts in this range.
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 2711
- **Text / key:** Could not load shifts for the export.
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 2754
- **Text / key:** Could not load staff
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 2796
- **Text / key:** Pick a staff member.
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 2833
- **Text / key:** Selected Row Empty!!.
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 2836
- **Text / key:** Please selected atleast one row!!.
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 2839
- **Text / key:** No accesss to delete Records!!.
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 2868
- **Text / key:** No accesss to delete Records!!.
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 3222
- **Text / key:** Reports
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 3548
- **Text / key:** Item
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 3549
- **Text / key:** Amount
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 3842
- **Text / key:** Sent to printer
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 3843
- **Text / key:** Sent to printer
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 3850
- **Text / key:** Print failed
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 4017
- **Text / key:** Print failed
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 4070
- **Text / key:** Print failed
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 4075
- **Text / key:** Print failed
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 4404
- **Text / key:** Receiving
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 4430
- **Text / key:** Select must atleast one row!!.
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 4437
- **Text / key:** Date
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 4438
- **Text / key:** Date
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 4439
- **Text / key:** Date
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 4440
- **Text / key:** Date
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 4441
- **Text / key:** Date
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 4442
- **Text / key:** Item name
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 4443
- **Text / key:** Category
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 4444
- **Text / key:** Name
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 4445
- **Text / key:** Name
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 4446
- **Text / key:** Name
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 4447
- **Text / key:** Name
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 4448
- **Text / key:** Date
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 4449
- **Text / key:** Date
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 4450
- **Text / key:** Amount
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 4451
- **Text / key:** Name
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 4452
- **Text / key:** Date
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 4453
- **Text / key:** Date
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 4454
- **Text / key:** Date
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 4455
- **Text / key:** Date
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 4457
- **Text / key:** Date
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 4458
- **Text / key:** Date
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 4459
- **Text / key:** Date
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 4460
- **Text / key:** Qty
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 4461
- **Text / key:** Date
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 4462
- **Text / key:** Sale
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 4463
- **Text / key:** Name
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 4464
- **Text / key:** Amount
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 4465
- **Text / key:** Name
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 4466
- **Text / key:** Item name
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 4493
- **Text / key:** Date
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 4494
- **Text / key:** Name
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 4495
- **Text / key:** Amount
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 4496
- **Text / key:** Register name
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 4541
- **Text / key:** Date
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 4542
- **Text / key:** Date
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 4543
- **Text / key:** Name
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 4544
- **Text / key:** Name
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 4545
- **Text / key:** Name
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 4546
- **Text / key:** Name
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 4547
- **Text / key:** Name
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 4548
- **Text / key:** Name
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 4549
- **Text / key:** Amount
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 4550
- **Text / key:** Register name
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 4551
- **Text / key:** Name
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 4560
- **Text / key:** Name
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 4561
- **Text / key:** Name
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 4562
- **Text / key:** Name
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 4563
- **Text / key:** Name
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 4564
- **Text / key:** Name
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 4565
- **Text / key:** Type
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 5761
- **Text / key:** Empty CSV file
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 5781
- **Text / key:** Two CSV columns map to the same field. Keep only one column for each field.
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 6301
- **Text / key:** This removes sample products (even edited ones), sales, purchases, quotes, customers and suppliers.\nEvery sale with a sample product is removed, including mixed sales with your own products.\nSales c
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

### HIGH: hardcoded-english

- **File:** `frontend/static/script/js/core/PosnicPro.js` line 6303
- **Text / key:** Start fresh?
- **Status:** hardcoded
- **Recommendation:** Use lang_* key or existing i18n mechanism

## Machine-readable output

`reports/persian-localization.json`

Re-run: `npm run check:persian`
