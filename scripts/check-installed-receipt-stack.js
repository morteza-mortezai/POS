#!/usr/bin/env node
'use strict';

/*
 * Confirms the installed Ghazal/Posnic build loads receipt money code from
 * resources/api, not a stale require('../api/...') inside app.asar.
 *
 *   node scripts/check-installed-receipt-stack.js
 *   node scripts/check-installed-receipt-stack.js "C:/Users/m/AppData/Local/Programs/Ghazal"
 */

const fs = require('fs');
const path = require('path');

const ROOTS = [
  process.argv[2],
  path.join(process.env.LOCALAPPDATA || '', 'Programs', 'Ghazal'),
  path.join(process.env.LOCALAPPDATA || '', 'Programs', 'Posnic'),
  path.join(process.env.PROGRAMFILES || '', 'Ghazal'),
  path.join(process.env.PROGRAMFILES || '', 'Posnic Desktop'),
].filter(Boolean);

function openAsar(file) {
  const fd = fs.openSync(file, 'r');
  const head = Buffer.alloc(16);
  fs.readSync(fd, head, 0, 16, 0);
  const size = head.readUInt32LE(12);
  const json = Buffer.alloc(size);
  fs.readSync(fd, json, 0, size, 16);
  const index = JSON.parse(json.toString('utf8'));
  const base = 16 + size;

  return (entry) => {
    let node = index;
    for (const part of entry.split('/')) {
      node = node && node.files ? node.files[part] : null;
      if (!node) return null;
    }
    if (!node.size) return '';
    const body = Buffer.alloc(Number(node.size));
    fs.readSync(fd, body, 0, Number(node.size), base + Number(node.offset));
    return body.toString('utf8');
  };
}

function main() {
  const installRoot = ROOTS.find((dir) => fs.existsSync(path.join(dir, 'resources', 'app.asar')));
  if (!installRoot) {
    console.error('No install found. Pass the folder that contains resources/app.asar');
    process.exit(2);
  }

  const resources = path.join(installRoot, 'resources');
  const read = openAsar(path.join(resources, 'app.asar'));
  const receipt = read('src/escpos-receipt.js') || '';
  const loader = read('src/require-api-module.js') || '';
  const currencyOnDisk = path.join(resources, 'api', 'src', 'utils', 'currency.js');
  const assetUpdaterOnDisk = path.join(resources, 'src', 'asset-updater.js');
  const mainJs = read('src/main.js') || '';

  const problems = [];

  if (!currencyOnDisk || !fs.existsSync(currencyOnDisk)) {
    problems.push('MISSING resources/api/src/utils/currency.js');
  }
  if (!loader) {
    problems.push('MISSING src/require-api-module.js inside app.asar (installer built from old sources)');
  }
  if (/require\(\s*['"]\.\.\/api\/src\/utils\/currency\.js['"]\s*\)/.test(receipt)) {
    problems.push(
      'STALE src/escpos-receipt.js still uses require("../api/src/utils/currency.js") inside app.asar',
    );
  }
  if (receipt && !/require-api-module/.test(receipt)) {
    problems.push('src/escpos-receipt.js in app.asar does not use require-api-module');
  }
  if (!fs.existsSync(assetUpdaterOnDisk)) {
    problems.push('MISSING resources/src/asset-updater.js');
  }
  if (/require\(\s*['"]\.\/asset-updater['"]\s*\)/.test(mainJs)) {
    problems.push(
      'STALE src/main.js still require("./asset-updater") inside app.asar',
    );
  }
  if (mainJs && !/requireSharedResource\([\s\S]*?['"]asset-updater['"]/.test(mainJs)) {
    problems.push('src/main.js does not load asset-updater via requireSharedResource');
  }

  console.log(`Install: ${installRoot}\n`);
  if (problems.length) {
    console.log('Receipt stack is NOT fixed in this install:\n');
    for (const p of problems) console.log('  - ' + p);
    console.log(
      '\nresources/api having currency.js is normal; the crash is from app.asar code.\n' +
        'Rebuild the installer from sources that include require-api-module.js, reinstall,\n' +
        'then run this script again.\n',
    );
    process.exit(1);
  }

  console.log('OK  resources/api/src/utils/currency.js is present');
  console.log('OK  app.asar ships require-api-module.js');
  console.log('OK  escpos-receipt.js loads currency through the resources-aware loader');
  console.log('\nIf the app still errors, quit Ghazal completely (Task Manager) and start again.\n');
}

main();