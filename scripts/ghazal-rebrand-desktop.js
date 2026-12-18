#!/usr/bin/env node
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.join(__dirname, '..');

const guards = [
  /PosnicPro/g,
  /dropPosnicDatabase/g,
  /PosnicRawPrint/g,
  /PosnicRemoval/g,
  /PosnicReceiptPage/g,
  /PosnicSetupRegionData/g,
  /PosnicSetupRegion/g,
  /PosnicScreenFit/g,
  /Posnic-Backups/g,
  /PosnicPro\./g,
  /hasPosnicLoginContext/g,
  /512-posnic\.png/g,
  /512-ghazal\.png/g,
  /com\.posnic\.app/g,
  /POSNIC_/g,
  /posnic:\/\//g,
];

function rebrand(text) {
  const tokens = [];
  let s = text;
  for (const re of guards) {
    s = s.replace(re, (m) => {
      const t = `@G${tokens.length}@`;
      tokens.push({ t, m });
      return t;
    });
  }
  s = s
    .replace(/Posnic Innovations Private Limited/g, 'Ghazal')
    .replace(/POSNIC/g, 'GHAZAL')
    .replace(/Posnic POS/g, 'Ghazal POS')
    .replace(/Posnic Cloud/g, 'Ghazal Cloud')
    .replace(/Posnic Pro/g, 'Ghazal')
    .replace(/Powered by Posnic/g, 'Powered by Ghazal')
    .replace(/Loading Posnic/g, 'Loading Ghazal')
    .replace(/Quit Posnic/g, 'Quit Ghazal')
    .replace(/Open Posnic/g, 'Open Ghazal')
    .replace(/Start Posnic/g, 'Start Ghazal')
    .replace(/Close Posnic/g, 'Close Ghazal')
    .replace(/Install Posnic/g, 'Install Ghazal')
    .replace(/Posnic is/g, 'Ghazal is')
    .replace(/Posnic will/g, 'Ghazal will')
    .replace(/Posnic could/g, 'Ghazal could')
    .replace(/Posnic must/g, 'Ghazal must')
    .replace(/Posnic only/g, 'Ghazal only')
    .replace(/Posnic includes/g, 'Ghazal includes')
    .replace(/Posnic '/g, "Ghazal '")
    .replace(/"Posnic"/g, '"Ghazal"')
    .replace(/'Posnic'/g, "'Ghazal'")
    .replace(/`Posnic`/g, '`Ghazal`')
    .replace(/Posnic/g, 'Ghazal')
    .replace(/posnic\.com/g, 'ghazal.ir')
    .replace(/github\.com\/Posnic\/POS/g, 'github.com/morteza-mortezai/POS');
  for (const { t, m } of tokens) s = s.split(t).join(m);
  return s;
}

function walkFiles(root, extRe) {
  for (const ent of fs.readdirSync(root, { withFileTypes: true })) {
    const p = path.join(root, ent.name);
    if (ent.isDirectory() && ent.name !== 'node_modules' && ent.name !== 'dist') walkFiles(p, extRe);
    else if (ent.isFile() && extRe.test(ent.name)) {
      const before = fs.readFileSync(p, 'utf8');
      const after = rebrand(before);
      if (after !== before) fs.writeFileSync(p, after);
    }
  }
}

walkFiles(path.join(ROOT, 'src'), /\.(js|html)$/);
walkFiles(path.join(ROOT, 'frontend', 'public'), /\.html$/);
walkFiles(path.join(ROOT, 'frontend'), /\.html$/);
walkFiles(path.join(ROOT, 'builds'), /\.(nsh|txt|xml|html|ps1)$/);

console.log('Desktop and frontend HTML rebrand pass complete.');