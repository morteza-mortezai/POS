'use strict';

const fs = require('fs');
const path = require('path');

/**
 * Directory that holds api/ in dev (checkout) and after install (resources).
 * Do not use app.isPackaged here: a mistaken false would try app.asar/api,
 * which is never shipped (the tree lives under resources/api).
 */
function apiRoot() {
  const devRoot = path.join(__dirname, '..', 'api');
  if (process.resourcesPath) {
    const resRoot = path.join(process.resourcesPath, 'api');
    const marker = path.join(resRoot, 'src', 'utils', 'currency.js');
    if (fs.existsSync(marker)) return resRoot;
  }
  return devRoot;
}

/**
 * Load a module from api/ when running from a checkout or a packaged install.
 *
 * Main-process code under app.asar/src cannot load the API with a sibling
 * relative path: the API runtime is copied to resources/api via extraResources,
 * not beside src inside the archive. A plain relative require only works from source.
 */
function requireApiModule(relFromApi) {
  const rel = String(relFromApi).replace(/\\/g, '/');
  const file = path.join(apiRoot(), rel);
  return require(file);
}

module.exports = { requireApiModule, apiRoot };