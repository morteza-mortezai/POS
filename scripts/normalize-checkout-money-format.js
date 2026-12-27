#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const FRONTEND_MODULES = path.join(ROOT, 'frontend/static/script/js/modules/js');
const FRONTEND_CORE = path.join(ROOT, 'frontend/static/script/js/core');

const SKIP = new Set(['captain-money.js', 'jquery.number.min.js', 'jspdf.umd.min.js', 'jspdf.debug.js']);

const DIGITS_TERNARY =
  /Number\.isInteger\((\w+)\.currencyDigits\) && \1\.currencyDigits >= 0 && \1\.currencyDigits <= 4 \? \1\.currencyDigits : 2/g;

function patchFile(filePath) {
  const base = path.basename(filePath);
  if (SKIP.has(base)) return false;
  let text = fs.readFileSync(filePath, 'utf8');
  const orig = text;

  text = text.replace(DIGITS_TERNARY, 'PosnicPro.recordCurrencyDigits($1)');

  text = text.replace(/PosnicPro\.sales\.currencyDigits \?\? 2/g, 'PosnicPro.sales.currencyDigits');

  text = text.replace(/catalogMoney\?\.currencyDigits \?\? 2/g, 'PosnicPro.moneyDigits()');

  // Checkout line money (not quantities): common sale screen pattern.
  if (base === 'sales.js') {
    text = text.replace(
      /\(Math\.round\(\(Number\(v\) \|\| 0\) \* 100\) \/ 100\)\.toFixed\(2\)/g,
      'PosnicPro.formatMoneyAmount(v)'
    );
    const skipToFixed2 = new Set();
    const lines = text.split('\n');
    lines.forEach((line, i) => {
      if (/formatQty|DiscountPer_|isPercentage|item_quantity|\.toFixed\(3\)/.test(line)) return;
      if (/\.toFixed\(2\)/.test(line) && !/percent|qty|quantity|weight|gstin/i.test(line)) {
        skipToFixed2.add(i);
      }
    });
    if (skipToFixed2.size) {
      let idx = 0;
      text = lines
        .map((line) => {
          if (!skipToFixed2.has(idx++)) return line;
          return line.replace(/\.toFixed\(2\)/g, '.toFixed(PosnicPro.sales.currencyDigits)');
        })
        .join('\n');
    }
  }

  if (text !== orig) {
    fs.writeFileSync(filePath, text);
    return true;
  }
  return false;
}

let changed = 0;
for (const dir of [FRONTEND_MODULES, FRONTEND_CORE]) {
  if (!fs.existsSync(dir)) continue;
  for (const name of fs.readdirSync(dir)) {
    if (!name.endsWith('.js')) continue;
    if (patchFile(path.join(dir, name))) {
      changed += 1;
      console.log('updated', path.relative(ROOT, path.join(dir, name)));
    }
  }
}
console.log('files changed:', changed);