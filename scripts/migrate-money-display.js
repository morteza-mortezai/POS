#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const DIRS = [
  path.join(ROOT, 'frontend/static/script/js/modules/js'),
  path.join(ROOT, 'frontend/static/script/js/core'),
];

const SKIP = new Set(['captain-money.js', 'jquery.number.min.js']);

function migrateFile(filePath) {
  const base = path.basename(filePath);
  if (SKIP.has(base)) return false;
  let text = fs.readFileSync(filePath, 'utf8');
  const orig = text;

  // Display writes: .html(expr.toFixed(2)) / .text(expr.toFixed(2))
  text = text.replace(
    /\.html\(([^;()\n]{1,160}?)\.toFixed\(2\)\)/g,
    '.html(PosnicPro.formatMoneyAmount($1))'
  );
  text = text.replace(
    /\.text\(([^;()\n]{1,160}?)\.toFixed\(2\)\)/g,
    '.text(PosnicPro.formatMoneyAmount($1))'
  );

  // currency prefix + amount
  text = text.replace(
    /\(PosnicPro\.local\.get\(['"]currencySign['"]\)\s*\|\|\s*['"][^'"]*['"]\)\s*\+\s*['"]&nbsp;['"]\s*\+\s*([^+;]{1,100}?)\.toFixed\(2\)/g,
    'PosnicPro.formatMoney($1)'
  );
  text = text.replace(
    /\(PosnicPro\.local\.get\(['"]currencySign['"]\)\)\s*\+\s*['"]&nbsp;['"]\s*\+\s*([^+;]{1,100}?)\.toFixed\(2\)/g,
    'PosnicPro.formatMoney($1)'
  );
  text = text.replace(
    /currency\s*\+\s*['"]&nbsp;['"]\s*\+\s*([^+;]{1,100}?)\.toFixed\(2\)/g,
    'PosnicPro.formatMoney($1)'
  );
  text = text.replace(
    /currency\s*\+\s*['"] ['"]\s*\+\s*([^+;]{1,100}?)\.toFixed\(2\)/g,
    'PosnicPro.formatMoney($1)'
  );

  // $(...).number(x, 2) on money totals
  text = text.replace(/\.number\(([^,]{1,120}),\s*2\)/g, '.number($1, PosnicPro.moneyDigits())');

  text = text.replace(
    /\+\s*([a-zA-Z_$][\w$.()?\[\]]*)\.toFixed\(2\)\s*\+/g,
    '+ PosnicPro.formatMoneyAmount($1) +'
  );
  text = text.replace(
    /cur\s*\+\s*'&nbsp;'\s*\+\s*([^+]{1,80}?)\.toFixed\(2\)/g,
    'PosnicPro.formatMoney($1)'
  );

  if (text !== orig) {
    fs.writeFileSync(filePath, text);
    return true;
  }
  return false;
}

let changed = 0;
for (const dir of DIRS) {
  if (!fs.existsSync(dir)) continue;
  for (const name of fs.readdirSync(dir)) {
    if (!name.endsWith('.js')) continue;
    if (migrateFile(path.join(dir, name))) {
      changed += 1;
      console.log('updated', path.relative(ROOT, path.join(dir, name)));
    }
  }
}
console.log('files changed:', changed);