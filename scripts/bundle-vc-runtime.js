'use strict';
/*
 * Put the Visual C++ runtime next to mongod.exe.
 *
 * mongod.exe imports vcruntime140.dll, vcruntime140_1.dll and msvcp140.dll
 * directly. Those are not part of Windows - they arrive with Office, Visual
 * Studio, or some other application that happened to install the
 * redistributable. A developer machine always has them; a shop's brand new
 * till does not, and mongod then exits with 0xC0000135 (DLL not found) before
 * it can log anything of its own.
 *
 * Windows searches the folder holding the executable before the system
 * folders, so three files beside mongod.exe fix it for every machine. That is
 * about 600 KB, against 25 MB for bundling the redistributable installer, and
 * it needs no elevation and no extra step during setup.
 *
 * The Universal CRT (api-ms-win-crt-*.dll) is deliberately not copied: it has
 * shipped as part of Windows since Windows 10, which is our floor.
 *
 *   node scripts/bundle-vc-runtime.js
 */
const fs = require('fs');
const path = require('path');
const os = require('os');
const { spawnSync } = require('child_process');

const ROOT = path.join(__dirname, '..');
const TARGET = path.join(ROOT, 'mongodb', 'bin');

// Exactly what mongod.exe imports. Anything else is somebody guessing.
const NEEDED = ['vcruntime140.dll', 'vcruntime140_1.dll', 'msvcp140.dll'];

/*
 * Where to look, best first.
 *
 * The redistributable's own install directory is preferred over System32:
 * both hold the same files on an x64 machine, but the redist folder cannot be
 * confused with the 32-bit copies in SysWOW64 by a future edit.
 */
function candidateDirs() {
  const sysRoot = process.env.SystemRoot || 'C:\\Windows';
  const dirs = [];
  const vcRoot = path.join(process.env.ProgramFiles || 'C:\\Program Files',
    'Microsoft Visual Studio');
  if (fs.existsSync(vcRoot)) {
    // .../VC/Redist/MSVC/<version>/x64/Microsoft.VC143.CRT
    const stack = [vcRoot];
    while (stack.length) {
      const dir = stack.pop();
      let entries = [];
      try { entries = fs.readdirSync(dir, { withFileTypes: true }); } catch { continue; }
      for (const e of entries) {
        if (!e.isDirectory()) continue;
        const full = path.join(dir, e.name);
        if (/Microsoft\.VC\d+\.CRT$/i.test(full) && /[\\/]x64[\\/]/i.test(full)) dirs.push(full);
        else if (stack.length < 400) stack.push(full);
      }
    }
  }
  dirs.push(path.join(sysRoot, 'System32'));   // x64 DLLs on an x64 Windows
  return dirs;
}

const VC_REDIST_URL = 'https://aka.ms/vs/17/release/vc_redist.x64.exe';

function copyDllsFromMap(sources) {
  let copied = 0;
  for (const dll of NEEDED) {
    const dest = path.join(TARGET, dll);
    const from = sources[dll.toLowerCase()];
    if (!from) continue;
    if (fs.existsSync(dest) && fs.readFileSync(dest).equals(fs.readFileSync(from))) {
      console.log(`  ${dll} already current`);
      continue;
    }
    fs.copyFileSync(from, dest);
    console.log(`  ${dll} <- ${from}`);
    copied++;
  }
  return copied;
}

function findDllPaths(root, out = {}) {
  let entries = [];
  try { entries = fs.readdirSync(root, { withFileTypes: true }); } catch { return out; }
  for (const e of entries) {
    const full = path.join(root, e.name);
    if (e.isDirectory()) findDllPaths(full, out);
    else {
      const key = e.name.toLowerCase();
      if (NEEDED.some((dll) => dll.toLowerCase() === key) && !out[key]) out[key] = full;
    }
  }
  return out;
}

function sevenZip(args) {
  const sevenZipBin = require('7zip-bin').path7za;
  const r = spawnSync(sevenZipBin, args, { encoding: 'utf8' });
  if (r.status !== 0) {
    throw new Error((r.stderr || r.stdout || '7za failed').trim());
  }
}

function extractFromMicrosoftRedist() {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'posnic-vc-'));
  const exe = path.join(tmp, 'vc_redist.x64.exe');
  console.log('  downloading Microsoft VC++ 2015-2022 redistributable (x64)...');
  const curl = spawnSync('curl', ['-fsSL', '--retry', '3', '-o', exe, VC_REDIST_URL], { encoding: 'utf8' });
  if (curl.status !== 0) {
    throw new Error(
      'could not download the redistributable (curl failed). On Windows, install the ' +
      'VC++ redistributable and run this script again; on Linux/macOS, copy the three ' +
      'DLLs from a Windows System32 folder into mongodb/bin/.'
    );
  }
  const extractRoot = path.join(tmp, 'extract');
  fs.mkdirSync(extractRoot, { recursive: true });
  sevenZip(['x', '-y', `-o${extractRoot}`, exe]);
  // The self-extractor leaves .cab payloads; unpack until the CRT DLLs appear.
  for (let pass = 0; pass < 6; pass++) {
    const found = findDllPaths(extractRoot);
    if (NEEDED.every((dll) => found[dll.toLowerCase()])) return found;
    let unpacked = false;
    const stack = [extractRoot];
    while (stack.length) {
      const dir = stack.pop();
      let entries = [];
      try { entries = fs.readdirSync(dir, { withFileTypes: true }); } catch { continue; }
      for (const e of entries) {
        const full = path.join(dir, e.name);
        if (e.isDirectory()) { stack.push(full); continue; }
        if (!/\.cab$/i.test(e.name)) continue;
        const out = path.join(dir, `${e.name}.unpacked`);
        if (fs.existsSync(out)) continue;
        fs.mkdirSync(out, { recursive: true });
        sevenZip(['x', '-y', `-o${out}`, full]);
        unpacked = true;
      }
    }
    if (!unpacked) break;
  }
  const found = findDllPaths(extractRoot);
  const missing = NEEDED.filter((dll) => !found[dll.toLowerCase()]);
  if (missing.length) {
    throw new Error(`redistributable unpacked but still missing: ${missing.join(', ')}`);
  }
  return found;
}

function stillMissing() {
  return NEEDED.filter((dll) => !fs.existsSync(path.join(TARGET, dll)));
}

function failBundle(missing) {
  console.error(`\n  could not place: ${missing.join(', ')} beside mongod.exe`);
  console.error('  Install the Microsoft Visual C++ 2015-2022 Redistributable (x64) on a');
  console.error('  Windows build machine and run: npm run prepare:vc-runtime');
  console.error('  Or copy the three DLLs from C:\\Windows\\System32 into mongodb/bin/.');
  process.exit(1);
}

function main() {
  if (!fs.existsSync(path.join(TARGET, 'mongod.exe'))) {
    console.log(`  no mongod.exe in ${path.relative(ROOT, TARGET)}; nothing to do`);
    return;
  }

  if (!stillMissing().length) {
    console.log(`  Visual C++ runtime already beside mongod.exe (${NEEDED.length} files)`);
    return;
  }

  if (process.platform === 'win32') {
    const dirs = candidateDirs();
    const sources = {};
    for (const dll of NEEDED) {
      const from = dirs.map((d) => path.join(d, dll)).find((p) => fs.existsSync(p));
      if (from) sources[dll.toLowerCase()] = from;
    }
    copyDllsFromMap(sources);
    const missing = stillMissing();
    if (missing.length) failBundle(missing);
    console.log(`\n  Visual C++ runtime bundled beside mongod.exe (${NEEDED.length} files)`);
    return;
  }

  /*
   * Windows installers are often built on Linux or macOS. prepare:bundle used
   * to no-op here, electron-builder copied only mongod.exe, and every clean
   * Windows till died with 0xC0000135.
   */
  console.log('  not Windows — fetching the CRT DLLs for the Windows package...');
  try {
    copyDllsFromMap(extractFromMicrosoftRedist());
  } catch (err) {
    console.error(`\n  ${err.message}`);
    failBundle(stillMissing());
  }
  const missing = stillMissing();
  if (missing.length) failBundle(missing);
  console.log(`\n  Visual C++ runtime bundled beside mongod.exe (${NEEDED.length} files)`);
}

main();
