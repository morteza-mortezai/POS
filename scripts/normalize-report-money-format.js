#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const DIR = path.join(ROOT, 'frontend/static/script/js/modules/js');

const REPORTS = [
  'report_kot.js',
  'report_kiosk.js',
  'report_gstrnine.js',
  'report_dailysales.js',
  'report_taxdiscount.js',
  'report_receivings.js',
  'report_sales.js',
  'receiving_view.js',
  'receiving_add.js',
  'kot.js',
  'order/indexedDB.js',
  'order/assets/payment/script.js',
  'order/assets/thankyou/script.js',
  'order/assets/history/script.js',
  'menu/menu.js',
];

function patch(text) {
  const orig = text;
  text = text.replace(
    /([a-zA-Z_$][\w$]*Currency) \+ ' ' \+ ([a-zA-Z_$][\w$.[\]()]*)\.toFixed\(2\)/g,
    'PosnicPro.formatMoney($2)'
  );
  text = text.replace(
    /currency \+ '&nbsp;' \+ ([a-zA-Z_$][\w$.[\]()]*)\.toFixed\(2\)/g,
    'PosnicPro.formatMoney($1)'
  );
  text = text.replace(
    /cur \+ '&nbsp;' \+ ([a-zA-Z_$][\w$.[\]()]*)\.toFixed\(2\)/g,
    'PosnicPro.formatMoney($1)'
  );
  text = text.replace(/\.toFixed\(2\)/g, (match, offset) => {
    const line = text.slice(text.lastIndexOf('\n', offset) + 1, text.indexOf('\n', offset));
    if (/percent|qty|quantity|pax|weight|formatQty|DiscountPer_/i.test(line)) return match;
    return '.toFixed(PosnicPro.moneyDigits())';
  });
  return text === orig ? null : text;
}

let n = 0;
for (const rel of REPORTS) {
  const filePath = path.join(ROOT, rel);
  if (!fs.existsSync(filePath)) continue;
  const out = patch(fs.readFileSync(filePath, 'utf8'));
  if (out) {
    fs.writeFileSync(filePath, out);
    n += 1;
    console.log('updated', rel);
  }
}
console.log('files changed:', n);