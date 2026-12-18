'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { windowsBinSymlinkOnlyFailure } = require('../src/api-runtime');

const sampleStderr = [
  'ERROR: Cannot create symbolic link : A required privilege is not held by the client. : C:\\Users\\m\\AppData\\Roaming\\posnic\\api-runtime\\current.extracting\\node_modules\\.bin\\acorn',
  'ERROR: Cannot create symbolic link : A required privilege is not held by the client. : C:\\Users\\m\\AppData\\Roaming\\posnic\\api-runtime\\current.extracting\\node_modules\\exceljs\\node_modules\\.bin\\uuid',
].join('\n');

test('Windows .bin symlink extraction errors are non-fatal for the API runtime', () => {
  const original = process.platform;
  Object.defineProperty(process, 'platform', { value: 'win32' });
  try {
    assert.equal(windowsBinSymlinkOnlyFailure(2, sampleStderr), true);
    assert.equal(windowsBinSymlinkOnlyFailure(0, sampleStderr), false);
    assert.equal(
      windowsBinSymlinkOnlyFailure(
        2,
        `${sampleStderr}\nERROR: Data error : C:\\broken\\node_modules\\express\\index.js`
      ),
      false
    );
  } finally {
    Object.defineProperty(process, 'platform', { value: original });
  }
});

test('non-Windows platforms do not ignore extraction failures', () => {
  const original = process.platform;
  Object.defineProperty(process, 'platform', { value: 'linux' });
  try {
    assert.equal(windowsBinSymlinkOnlyFailure(2, sampleStderr), false);
  } finally {
    Object.defineProperty(process, 'platform', { value: original });
  }
});