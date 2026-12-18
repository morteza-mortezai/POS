'use strict';

const fs = require('fs');
const path = require('path');

/**
 * Load modules that ship in resources/src/ for the API and must not be
 * duplicated inside app.asar.
 *
 * electron-builder drops a path from the asar when it also appears in
 * extraResources. Main-process files still listed in build.files must reach
 * those modules through this helper (same pattern as credentials-store).
 */
function requireSharedResource(moduleName) {
  const base = String(moduleName).replace(/^\.\//, '');
  const file = base.endsWith('.js') ? base : `${base}.js`;
  const local = path.join(__dirname, file);
  if (fs.existsSync(local)) return require(local);
  if (process.resourcesPath) {
    const resource = path.join(process.resourcesPath, 'src', file);
    if (fs.existsSync(resource)) return require(resource);
  }
  return require(local);
}

module.exports = { requireSharedResource };