const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const pkg = require('../package.json');

test('asset-updater ships in resources/src, not in the asar allowlist', () => {
  const extra = pkg.build.extraResources
    .filter((r) => typeof r.from === 'string')
    .map((r) => r.from);

  assert.ok(
    extra.includes('src/asset-updater.js'),
    'API extension code loads asset-updater from resources/src',
  );
  assert.ok(
    !pkg.build.files.includes('src/asset-updater.js'),
    'listing asset-updater in build.files as well removes it from app.asar and main.js ' +
      'fails with Cannot find module',
  );
});

test('main.js resolves asset-updater through the shared resource helper', () => {
  const src = fs.readFileSync(path.join(ROOT, 'src', 'main.js'), 'utf8');
  assert.doesNotMatch(src, /require\(['"]\.\/asset-updater['"]\)/);
  assert.match(src, /requireSharedResource\([\s\S]*?['"]asset-updater['"][\s\S]*?\)/);
});

test('packaged win-unpacked layout serves asset-updater beside the API', () => {
  const layout = path.join(ROOT, 'dist', 'win-unpacked');
  if (!fs.existsSync(layout)) return;
  const resource = path.join(layout, 'resources', 'src', 'asset-updater.js');
  assert.ok(fs.existsSync(resource), `${resource} must exist after npm run build`);
});