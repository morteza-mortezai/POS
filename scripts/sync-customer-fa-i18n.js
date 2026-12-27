#!/usr/bin/env node
'use strict';

/**
 * Ghazal: inject Persian customer dictionary and default language into menu/order i18n.js
 */

const fs = require('fs');
const path = require('path');

const map = require('./data/customer-fa-map.js');
const targets = [
  path.join(__dirname, '..', 'menu', 'i18n.js'),
  path.join(__dirname, '..', 'order', 'assets', 'i18n.js'),
];

function buildFaBlock() {
  const lines = ['    fa: {'];
  for (const [key, value] of Object.entries(map)) {
  const esc = (s) =>
      String(s)
        .replace(/\\/g, '\\\\')
        .replace(/"/g, '\\"')
        .replace(/\n/g, '\\n');
    lines.push(`      "${esc(key)}": "${esc(value)}",`);
  }
  lines.push('    }');
  return lines.join('\n');
}

const faBlock = buildFaBlock();

for (const file of targets) {
  let src = fs.readFileSync(file, 'utf8');

  src = src.replace(
    /var LANGS = \{[^}]+\};/,
    'var LANGS = { fa: "فارسی" };'
  );

  src = src.replace(
    /else lang = \(LANGS\[saved\(\)\][\s\S]*?\|\| "en";/,
    'else lang = (LANGS[saved()] || (window.PosnicItemText && window.PosnicItemText.locale(saved()))) ? saved() : fromPhone() || "fa";'
  );

  if (!src.includes('fa: {')) {
    src = src.replace(
      /(\n    ta: \{[\s\S]*?\n    \}\n)(  \};)/,
      `$1,\n${faBlock}\n$2`
    );
  } else {
    src = src.replace(/fa: \{[\s\S]*?\n    \}/, faBlock);
  }

  fs.writeFileSync(file, src, 'utf8');
  console.log('Updated', path.relative(process.cwd(), file));
}