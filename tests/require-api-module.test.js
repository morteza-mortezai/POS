const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');

test('currency formatting loads from the checkout api tree', () => {
  const { requireApiModule, apiRoot } = require('../src/require-api-module');
  assert.ok(fs.existsSync(path.join(apiRoot(), 'src', 'utils', 'currency.js')));
  const Money = requireApiModule('src/utils/currency.js');
  assert.equal(typeof Money.formatMoney, 'function');
  assert.match(Money.formatMoney(8, { currency: 'Rs', currencyDigits: 2 }, { suffix: 'Rs' }), /8\.00/);
});

test('packaged layout resolves api from process.resourcesPath', () => {
  const source = fs.realpathSync(path.join(ROOT, 'api', 'src', 'utils', 'currency.js'));
  const fakeResources = fs.mkdtempSync(path.join(require('os').tmpdir(), 'ghazal-res-'));
  const apiTree = path.join(fakeResources, 'api', 'src', 'utils');
  fs.mkdirSync(apiTree, { recursive: true });
  try {
    fs.linkSync(source, path.join(apiTree, 'currency.js'));
    const previous = process.resourcesPath;
    process.resourcesPath = fakeResources;
    delete require.cache[require.resolve('../src/require-api-module')];
    const { requireApiModule, apiRoot } = require('../src/require-api-module');
    assert.equal(apiRoot(), path.join(fakeResources, 'api'));
    const Money = requireApiModule('src/utils/currency.js');
    assert.equal(typeof Money.formatMoney, 'function');
    process.resourcesPath = previous;
    delete require.cache[require.resolve('../src/require-api-module')];
  } finally {
    fs.rmSync(fakeResources, { recursive: true, force: true });
  }
});

test('the resolver ships with the receipt stack', () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
  assert.ok(pkg.build.files.includes('src/require-api-module.js'));
});

test('the API runtime ships in resources so packaged installs can resolve it', () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
  const api = pkg.build.extraResources.find((e) => e && e.from === 'api');
  assert.ok(api, 'api/ must be in extraResources');
  assert.ok(
    fs.existsSync(path.join(ROOT, 'api', 'src', 'utils', 'currency.js')),
    'currency.js must exist in the checkout api tree copied to resources',
  );
});