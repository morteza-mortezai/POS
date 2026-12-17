#!/usr/bin/env node
/**
 * One-shot helper for Ghazal user-facing string rebranding.
 * Replaces Posnic product names in translation values and API message catalogs.
 * Does not rename technical identifiers (keys like lang_posnic, PosnicPro, DB names).
 */
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.join(__dirname, '..');

function rebrandEnglish(text) {
  if (typeof text !== 'string' || !text.includes('Posnic') && !text.includes('POSNIC') && !text.includes('posnic.com')) {
    return text;
  }
  return text
    .replace(/Posnic Innovations Pvt Ltd/g, 'Ghazal')
    .replace(/Posnic Innovations Private Limited/g, 'Ghazal')
    .replace(/Posnic Innovation Pvt Ltd/g, 'Ghazal')
    .replace(/POSNIC/g, 'GHAZAL')
    .replace(/Posnic POS/g, 'Ghazal POS')
    .replace(/Posnic Cloud/g, 'Ghazal Cloud')
    .replace(/Posnic Business/g, 'Ghazal Business')
    .replace(/Posnic Pro/g, 'Ghazal')
    .replace(/Posnic captain/g, 'Ghazal captain')
    .replace(/Posnic's/g, "Ghazal's")
    .replace(/Posnic/g, 'Ghazal')
    .replace(/posnic\.com/g, 'ghazal.ir')
    .replace(/posnic\.io/g, 'ghazal.ir');
}

function rebrandPersian(text) {
  if (typeof text !== 'string') return text;
  let s = rebrandEnglish(text);
  s = s
    .replace(/Ghazal POS/g, 'غزال')
    .replace(/Ghazal Cloud/g, 'ابر غزال')
    .replace(/Ghazal/g, 'غزال');
  return s;
}

function walkJsonValues(obj, fn) {
  if (Array.isArray(obj)) {
    return obj.map((v) => walkJsonValues(v, fn));
  }
  if (obj && typeof obj === 'object') {
    const out = {};
    for (const [k, v] of Object.entries(obj)) {
      out[k] = walkJsonValues(v, fn);
    }
    return out;
  }
  return fn(obj);
}

function rebrandServerCatalog(filePath, fn) {
  const raw = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  const out = {};
  for (const [key, val] of Object.entries(raw)) {
    const newKey = fn(key);
    out[newKey] = val;
  }
  fs.writeFileSync(filePath, JSON.stringify(out, null, 2) + '\n');
}

// UI languages
const langDir = path.join(ROOT, 'languages');
for (const name of fs.readdirSync(langDir)) {
  if (!name.endsWith('.json')) continue;
  const filePath = path.join(langDir, name);
  const fn = name === 'fa.json' ? rebrandPersian : rebrandEnglish;
  const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  const updated = walkJsonValues(data, fn);
  fs.writeFileSync(filePath, JSON.stringify(updated, null, 2) + '\n');
}

// API wording core (flat key -> string)
const wordingPath = path.join(ROOT, 'api', 'src', 'catalogs', 'wording-core.json');
const wording = JSON.parse(fs.readFileSync(wordingPath, 'utf8'));
for (const [k, v] of Object.entries(wording)) {
  if (typeof v === 'string') wording[k] = rebrandEnglish(v);
}
fs.writeFileSync(wordingPath, JSON.stringify(wording, null, 2) + '\n');

// Server message catalogs (English message keys)
const serverDir = path.join(ROOT, 'languages', 'server');
for (const name of fs.readdirSync(serverDir)) {
  if (!name.endsWith('.json')) continue;
  const fn = name === 'fa.json' ? rebrandPersian : rebrandEnglish;
  rebrandServerCatalog(path.join(serverDir, name), fn);
}

// Glossary brand terms
const glossaryPath = path.join(ROOT, 'languages', '_glossary.json');
if (fs.existsSync(glossaryPath)) {
  const glossary = JSON.parse(fs.readFileSync(glossaryPath, 'utf8'));
  const updated = walkJsonValues(glossary, rebrandEnglish);
  fs.writeFileSync(glossaryPath, JSON.stringify(updated, null, 2) + '\n');
}

console.log('Ghazal rebrand strings applied to languages/, wording-core, and server catalogs.');