#!/usr/bin/env node
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.join(__dirname, '..', 'api', 'src');
const guards = [
  /PosnicPro/g,
  /isValidPosnic/g,
  /ask-posnic/g,
  /PosnicRawPrint/g,
  /PosnicReceiptPage/g,
  /PosnicSetup/g,
  /PosnicScreenFit/g,
];

function rebrand(text) {
  const tokens = [];
  let s = text;
  for (const re of guards) {
    s = s.replace(re, (m) => {
      const t = `@GUARD${tokens.length}@`;
      tokens.push({ t, m });
      return t;
    });
  }
  s = s
    .replace(/Posnic Innovations Private Limited/g, 'Ghazal')
    .replace(/Posnic Innovations Pvt Ltd/g, 'Ghazal')
    .replace(/Posnic Team/g, 'Ghazal Team')
    .replace(/POSNIC/g, 'GHAZAL')
    .replace(/Posnic POS/g, 'Ghazal POS')
    .replace(/Posnic Cloud/g, 'Ghazal Cloud')
    .replace(/Posnic Business/g, 'Ghazal Business')
    .replace(/Posnic Pro/g, 'Ghazal')
    .replace(/Posnic's/g, "Ghazal's")
    .replace(/Powered by Posnic/g, 'Powered by Ghazal')
    .replace(/Posnic </g, 'Ghazal <')
    .replace(/'Posnic'/g, "'Ghazal'")
    .replace(/"Posnic"/g, '"Ghazal"')
    .replace(/`Posnic`/g, '`Ghazal`')
    .replace(/Posnic/g, 'Ghazal')
    .replace(/posnic\.com/g, 'ghazal.ir');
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
console.log('API src user-facing Posnic strings rebranded (guarded technical ids).');