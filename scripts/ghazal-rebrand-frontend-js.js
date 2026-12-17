#!/usr/bin/env node
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.join(__dirname, '..', 'frontend', 'static', 'script', 'js');

const guards = [
  /PosnicPro/g,
  /window\.PosnicPro/g,
  /PosnicSalePayments/g,
  /PosnicItemText/g,
  /PosnicShelfLabels/g,
  /PosnicBillingSearch/g,
  /PosnicTaxEngine/g,
  /PosnicDishFacts/g,
  /PosnicReceiptDesign/g,
  /PosnicReceiptPage/g,
  /PosnicOrderJournal/g,
  /PosnicAssistCapture/g,
  /PosnicSignupLink/g,
  /PosnicScreenFit/g,
];

function rebrand(text) {
  const tokens = [];
  let s = text;
  for (const re of guards) {
    s = s.replace(re, (m) => {
      const t = `@F${tokens.length}@`;
      tokens.push({ t, m });
      return t;
    });
  }
  s = s
    .replace(/Posnic Innovations Private Limited/g, 'Ghazal')
    .replace(/Posnic POS/g, 'Ghazal POS')
    .replace(/Posnic Cloud/g, 'Ghazal Cloud')
    .replace(/Posnic Business/g, 'Ghazal Business')
    .replace(/Posnic Support/g, 'Ghazal Support')
    .replace(/Posnic Pro/g, 'Ghazal')
    .replace(/Powered by Posnic/g, 'Powered by Ghazal')
    .replace(/Made with Posnic/g, 'Made with Ghazal')
    .replace(/posnic\.com/g, 'ghazal.ir')
    .replace(/'Posnic'/g, "'Ghazal'")
    .replace(/"Posnic"/g, '"Ghazal"')
    .replace(/Posnic/g, 'Ghazal');
  for (const { t, m } of tokens) s = s.split(t).join(m);
  return s;
}

function walk(dir) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(p);
    else if (ent.name.endsWith('.js')) {
      const before = fs.readFileSync(p, 'utf8');
      const after = rebrand(before);
      if (after !== before) fs.writeFileSync(p, after);
    }
  }
}

walk(ROOT);
console.log('Frontend JS user-visible fallbacks rebranded.');