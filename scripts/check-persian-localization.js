#!/usr/bin/env node
'use strict';

/**
 * Ghazal Persian localization checker.
 *
 * Scans UI packs, server messages, customer menu, and common hardcoded English
 * in application sources. Writes JSON + Markdown reports.
 *
 * Usage:
 *   node scripts/check-persian-localization.js
 *   node scripts/check-persian-localization.js --json-only
 *   node scripts/check-persian-localization.js --audit docs/localization/PERSIAN_LOCALIZATION_AUDIT.md
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const REPORT_JSON = path.join(ROOT, 'reports', 'persian-localization.json');
const { looksLikeMojibake } = require('./lib/translation-encoding');

const args = process.argv.slice(2);
const jsonOnly = args.includes('--json-only');
const auditFlag = args.indexOf('--audit');
const auditPath =
  auditFlag >= 0 && args[auditFlag + 1]
    ? path.resolve(ROOT, args[auditFlag + 1])
    : path.join(ROOT, 'docs', 'localization', 'PERSIAN_LOCALIZATION_AUDIT.md');

const SKIP_DIRS = new Set([
  'node_modules',
  'dist',
  'build',
  'public',
  '.git',
  'coverage',
  'agent-tools',
]);
const SKIP_FILE = /\.(min|map)\.(js|css)$/;
const PROTECTED_BRANDS = /\b(?:POSNIC|Posnic|Ghazal|OpenAI|Anthropic|WhatsApp|Razorpay|PhonePe|Paytm|Google Pay|SKU|GST|CGST|SGST|IGST|UPI|HSN|MRP|MSI|Ctrl|Alt|VS Code)\b/i;

const report = {
  generatedAt: new Date().toISOString(),
  filesScanned: 0,
  filesWithFindings: 0,
  summary: { critical: 0, high: 0, medium: 0, low: 0 },
  findings: [],
  stats: {},
};

const MAX_FINDINGS = 800;
const MAX_HARDCODED = 120;

function addFinding(priority, category, file, line, text, status, recommendation) {
  if (report.findings.length >= MAX_FINDINGS) return;
  if (category === 'hardcoded-english') {
    const n = report.findings.filter((f) => f.category === 'hardcoded-english').length;
    if (n >= MAX_HARDCODED) return;
  }
  report.findings.push({
    priority,
    category,
    file: path.relative(ROOT, file),
    line,
    text: String(text).slice(0, 200),
    status,
    recommendation,
  });
  report.summary[priority] += 1;
}

function walk(dir, out = []) {
  let entries;
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true });
  } catch {
    return out;
  }
  for (const entry of entries) {
    if (SKIP_DIRS.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
}

function isSourceFile(file) {
  if (SKIP_FILE.test(file)) return false;
  return /\.(js|html|ts|tsx|jsx|vue)$/.test(file) && !file.includes(`${path.sep}frontend${path.sep}public${path.sep}`);
}

function lineHasUserString(line) {
  const trimmed = line.trim();
  if (!trimmed || trimmed.startsWith('//') || trimmed.startsWith('*') || trimmed.startsWith('/*')) return false;
  if (/console\.(log|debug|info|warn|error)|require\(|import |module\.exports/.test(line)) return false;
  if (/https?:\/\//.test(line)) return false;
  if (/^\s*@(param|returns|type|typedef)/.test(trimmed)) return false;
  const patterns = [
    />([A-Z][a-z]{2,}(?:\s+[a-z]+){0,6})</,
    /placeholder=["']([A-Z][^"']{2,})["']/,
    /title=["']([A-Z][^"']{2,})["']/,
    /aria-label=["']([A-Z][^"']{2,})["']/,
    /\.(?:alert|text|html)\(\s*['"]([A-Z][^'"]{4,})['"]/,
    /PosnicPro\.i18n\.t\(\s*['"]lang_[^'"]+['"]\s*,\s*['"]([A-Z][^'"]{4,})['"]/,
  ];
  for (const re of patterns) {
    const m = line.match(re);
    if (m && m[1] && /[a-z]/.test(m[1]) && !PROTECTED_BRANDS.test(m[1])) return m[1];
  }
  return null;
}

function checkUiPack() {
  const en = JSON.parse(fs.readFileSync(path.join(ROOT, 'languages', '_english.json'), 'utf8'));
  const faPath = path.join(ROOT, 'languages', 'fa.json');
  const fa = JSON.parse(fs.readFileSync(faPath, 'utf8'));
  let missing = 0;
  let empty = 0;
  let englishMirror = 0;
  for (const key of Object.keys(en)) {
    if (!(key in fa)) {
      missing += 1;
      addFinding('critical', 'ui-pack-missing-key', faPath, 0, key, 'missing', 'Add Persian to languages/fa.json');
    } else if (!String(fa[key]).trim()) {
      empty += 1;
      addFinding('critical', 'ui-pack-empty', faPath, 0, key, 'empty', 'Translate this key in languages/fa.json');
    } else if (fa[key] === en[key] && /^[A-Za-z]/.test(en[key]) && !PROTECTED_BRANDS.test(en[key])) {
      englishMirror += 1;
      addFinding('medium', 'ui-pack-english-mirror', faPath, 0, `${key}: ${en[key]}`, 'identical-to-english', 'Provide Persian wording');
    }
  }
  report.stats.uiPack = { enKeys: Object.keys(en).length, missing, empty, englishMirror };
}

function checkServerPack() {
  const en = JSON.parse(fs.readFileSync(path.join(ROOT, 'languages', 'server', '_english.json'), 'utf8'));
  const faPath = path.join(ROOT, 'languages', 'server', 'fa.json');
  const fa = JSON.parse(fs.readFileSync(faPath, 'utf8'));
  let missing = 0;
  let empty = 0;
  for (const key of Object.keys(en)) {
    if (!(key in fa)) {
      missing += 1;
      addFinding('high', 'server-pack-missing-key', faPath, 0, key.slice(0, 120), 'missing', 'Add to languages/server/fa.json');
    } else if (!String(fa[key]).trim()) {
      empty += 1;
      addFinding('high', 'server-pack-empty', faPath, 0, key.slice(0, 120), 'empty', 'Translate server message');
    }
  }
  report.stats.serverPack = { enKeys: Object.keys(en).length, missing, empty };
}

function checkCustomerDict() {
  const vm = require('vm');
  const map = require('./data/customer-fa-map.js');
  const src = fs.readFileSync(path.join(ROOT, 'order', 'assets', 'i18n.js'), 'utf8');
  const at = src.indexOf('var DICT = {');
  const end = src.indexOf('\n  };', at);
  const box = {};
  vm.runInNewContext(src.slice(at, end + 5).replace('var DICT', 'DICT'), box);
  const dict = box.DICT || {};
  const fa = dict.fa || {};
  const keys = Object.keys(map);
  let missing = 0;
  for (const key of keys) {
    if (!(key in fa)) {
      missing += 1;
      addFinding('critical', 'customer-i18n-missing', 'order/assets/i18n.js', 0, key, 'missing', 'Run node scripts/sync-customer-fa-i18n.js');
    } else if (fa[key] === key) {
      addFinding('critical', 'customer-i18n-english', 'order/assets/i18n.js', 0, key, 'untranslated', 'Update scripts/data/customer-fa-map.js');
    }
  }
  if (!/var LANGS = \{ fa:/.test(src)) {
    addFinding('critical', 'customer-default-lang', 'order/assets/i18n.js', 0, 'LANGS', 'not-persian-only', 'Set LANGS to fa and default lang to fa');
  }
  report.stats.customerMenu = { keys: keys.length, missingInRuntime: missing, runtimeFaKeys: Object.keys(fa).length };
}

function scanHardcodedEnglish() {
  const roots = [
    path.join(ROOT, 'frontend', 'static'),
    path.join(ROOT, 'frontend', 'modules'),
    path.join(ROOT, 'api', 'src'),
    path.join(ROOT, 'src'),
  ];
  const files = [];
  for (const r of roots) files.push(...walk(r).filter(isSourceFile));
  report.stats.hardcodedScanRoots = roots.map((r) => path.relative(ROOT, r));

  for (const file of files) {
    report.filesScanned += 1;
    let content;
    try {
      content = fs.readFileSync(file, 'utf8');
    } catch {
      continue;
    }
    const lines = content.split('\n');
    let fileHit = false;
    for (let i = 0; i < lines.length; i++) {
      const hit = lineHasUserString(lines[i]);
      if (!hit) continue;
      fileHit = true;
      const pri = file.includes('sales') || file.includes('login') ? 'critical' : 'high';
      addFinding(pri, 'hardcoded-english', file, i + 1, hit, 'hardcoded', 'Use lang_* key or existing i18n mechanism');
    }
    if (fileHit) report.filesWithFindings += 1;
  }
}

function checkReferencedKeys() {
  const fa = JSON.parse(fs.readFileSync(path.join(ROOT, 'languages', 'fa.json'), 'utf8'));
  const frontend = path.join(ROOT, 'frontend');
  const keyRe = /lang_[a-z0-9_]+/g;
  const used = new Set();
  for (const file of walk(frontend).filter((f) => f.endsWith('.html') || f.endsWith('.js'))) {
    const text = fs.readFileSync(file, 'utf8');
    let m;
    while ((m = keyRe.exec(text))) used.add(m[0]);
  }
  let missing = 0;
  for (const key of used) {
    if (!(key in fa) || !String(fa[key]).trim()) {
      missing += 1;
      if (missing <= 50) {
        addFinding('critical', 'referenced-missing-key', 'languages/fa.json', 0, key, 'missing-or-empty', 'Add translation to languages/fa.json');
      }
    }
  }
  report.stats.referencedKeys = { used: used.size, missingOrEmpty: missing };
}

function writeReports() {
  try {
    fs.mkdirSync(path.dirname(REPORT_JSON), { recursive: true });
    fs.writeFileSync(REPORT_JSON, JSON.stringify(report, null, 2) + '\n', 'utf8');
  } catch (e) {
    console.warn('Could not write JSON report:', e.message);
  }

  if (jsonOnly) return;

  const byPriority = ['critical', 'high', 'medium', 'low'];
  const lines = [
    '# Persian localization audit (Ghazal)',
    '',
    `Generated: ${report.generatedAt}`,
    '',
    '## Summary',
    '',
    `- Files scanned (hardcoded English pass): **${report.filesScanned}**`,
    `- Files with hardcoded English findings: **${report.filesWithFindings}**`,
    `- Total findings: **${report.findings.length}**`,
    '',
    '| Priority | Count |',
    '|----------|------:|',
    ...byPriority.map((p) => `| ${p} | ${report.summary[p]} |`),
    '',
    '## Pack coverage',
    '',
    `- UI \`languages/fa.json\`: ${JSON.stringify(report.stats.uiPack || {})}`,
    `- Server \`languages/server/fa.json\`: ${JSON.stringify(report.stats.serverPack || {})}`,
    `- Customer menu runtime: ${JSON.stringify(report.stats.customerMenu || {})}`,
    `- Referenced \`lang_*\` keys: ${JSON.stringify(report.stats.referencedKeys || {})}`,
    '',
    '## Architecture notes',
    '',
    '- Main POS UI: `PosnicPro.i18n` + `languages/fa.json` + `languages/server/fa.json`',
    '- Kitchen board: `api/src/kitchen-board/i18n.js` + `locales/fa.json`',
    '- Customer /menu and /order: `menu/i18n.js` (mirrored to `order/assets/i18n.js`) English-keyed `DICT.fa`',
    '- Ghazal default install language: `fa` in `frontend/gulpfile.js/config.js`',
    '',
    '## Findings (sample)',
    '',
  ];

  const show = report.findings.slice(0, 200);
  for (const f of show) {
    lines.push(
      `### ${f.priority.toUpperCase()}: ${f.category}`,
      '',
      `- **File:** \`${f.file}\`${f.line ? ` line ${f.line}` : ''}`,
      `- **Text / key:** ${f.text.replace(/\|/g, '\\|')}`,
      `- **Status:** ${f.status}`,
      `- **Recommendation:** ${f.recommendation}`,
      '',
    );
  }
  if (report.findings.length > show.length) {
    lines.push(`_… and ${report.findings.length - show.length} more (see reports/persian-localization.json)._`, '');
  }
  lines.push(
    '## Machine-readable output',
    '',
    '`reports/persian-localization.json`',
    '',
    'Re-run: `npm run check:persian`',
    '',
  );

  fs.mkdirSync(path.dirname(auditPath), { recursive: true });
  fs.writeFileSync(auditPath, lines.join('\n'), 'utf8');
}

checkUiPack();
checkServerPack();
checkCustomerDict();
checkReferencedKeys();
scanHardcodedEnglish();
writeReports();

const critical = report.summary.critical;
console.log(`Persian localization check: ${report.findings.length} finding(s), ${critical} critical`);
console.log(`JSON: ${path.relative(ROOT, REPORT_JSON)}`);
if (!jsonOnly) console.log(`Audit: ${path.relative(ROOT, auditPath)}`);

const packCritical = report.findings.filter(
  (f) =>
    f.priority === 'critical' &&
    /^(ui-pack|server-pack|customer|referenced)/.test(f.category),
).length;
process.exit(packCritical > 0 ? 1 : 0);