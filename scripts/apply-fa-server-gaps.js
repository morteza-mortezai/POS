#!/usr/bin/env node
'use strict';

/**
 * Merges scripts/data/fa-server-gap-translations.json into languages/server/fa.json.
 * Keys are English server message strings; values are Persian text.
 */

const fs = require('fs');
const path = require('path');

const gapsPath = path.join(__dirname, 'data', 'fa-server-gap-translations.json');
const faPath = path.join(__dirname, '..', 'languages', 'server', 'fa.json');

if (!fs.existsSync(gapsPath)) {
  console.error('Missing', gapsPath);
  process.exit(1);
}

const gaps = JSON.parse(fs.readFileSync(gapsPath, 'utf8'));
const fa = JSON.parse(fs.readFileSync(faPath, 'utf8'));
let added = 0;
for (const [key, value] of Object.entries(gaps)) {
  if (!value || !String(value).trim()) continue;
  if (!(key in fa)) added += 1;
  fa[key] = value;
}
const sorted = Object.fromEntries(Object.keys(fa).sort().map((k) => [k, fa[k]]));
fs.writeFileSync(faPath, JSON.stringify(sorted, null, 2) + '\n', 'utf8');
console.log(`Merged ${added} new server message(s) into languages/server/fa.json`);