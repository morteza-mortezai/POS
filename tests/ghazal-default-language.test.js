'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const path = require('node:path');

const FRONTEND = path.join(__dirname, '..', 'frontend');
const configPath = path.join(FRONTEND, 'gulpfile.js', 'config.js');
const i18nSource = () =>
  require('fs').readFileSync(path.join(FRONTEND, 'static', 'script', 'js', 'core', 'PosnicPro.js'), 'utf8');

test('Ghazal builds declare Persian as the first-install default', () => {
  const config = require(configPath);
  assert.equal(config.defaultInstallLanguage, 'fa');
});

test('POSNIC_DEFAULT_LANGUAGE can restore upstream English first-run behaviour', () => {
  const r = spawnSync(process.execPath, ['-e', 'console.log(require(process.argv[1]).defaultInstallLanguage)', configPath], {
    encoding: 'utf8',
    env: { ...process.env, POSNIC_DEFAULT_LANGUAGE: '' },
  });
  assert.equal(r.stdout.trim(), 'null');
});

test('language packs ship install-default metadata from the build', () => {
  const gulp = require('fs').readFileSync(path.join(FRONTEND, 'gulpfile.js', 'index.js'), 'utf8');
  assert.match(gulp, /install-default\.json/, 'buildLangPacks does not write install-default.json');
});

test('first run falls back to install-default when detection finds English', () => {
  const src = i18nSource();
  assert.match(src, /install-default\.json/, 'first run does not read install-default.json');
});