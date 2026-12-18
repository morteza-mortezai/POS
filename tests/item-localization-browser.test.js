const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

const source = fs.readFileSync(path.join(__dirname, '../api/src/utils/item-localization.js'), 'utf8');

test('browser bundle keeps PosnicItemText alias for sale tiles', () => {
  const root = {};
  root.globalThis = root;
  vm.runInNewContext(source, root);
  assert.equal(root.GhazalItemText, root.PosnicItemText);
  assert.equal(root.PosnicItemText.name({ name: 'Tea' }, 'en'), 'Tea');
});