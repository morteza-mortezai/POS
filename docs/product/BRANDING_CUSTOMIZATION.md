# Branding customization (Posnic mechanisms → Ghazal)

**Ghazal implementation:** user-facing rebranding is documented in [../branding/GHAZAL_BRANDING_AUDIT.md](../branding/GHAZAL_BRANDING_AUDIT.md). Technical identifiers below remain largely unchanged.

## What “Posnic” means in the codebase

| Identifier            | Typical value                | Safe to change for Ghazal?                                                      |
| --------------------- | ---------------------------- | ------------------------------------------------------------------------------- |
| `package.json` `name` | `posnic`                     | **Caution** — Linux `.deb` artifact uses `name`; affects package managers       |
| `build.productName`   | `Posnic`                     | **Yes** for display (Ghazal)                                                    |
| `build.appId`         | `com.posnic.app`             | **Risky** — OS updates, code signing identity, side-by-side install with Posnic |
| `desktopName`         | `com.posnic.app.desktop`     | **Risky** — Linux desktop integration                                           |
| URL protocol          | `posnic://`                  | **Risky** — website deep links, OS handlers                                     |
| MongoDB database      | `PosnicPro`                  | **Risky** — existing data paths                                                 |
| User data folder      | `posnic` (default)           | **Risky** — moves data unless `POSNIC_USER_DATA` migration                      |
| `PosnicPro` JS global | API surface for modules      | **Do not rename** without exhaustive refactor                                   |
| npm scope / paths     | `posnic.*` localStorage keys | **Risky** — breaks stored client state                                          |

**Recommendation:** Ghazal should rebrand **user-visible strings and artwork first** (`productName`, logos, login), and treat **appId / protocol / DB name** as a deliberate migration project if isolation from Posnic installs is required.

## Branding pipeline (current Posnic)

### Build-time seed

- Directory: `builds/brand-seed/` (`brand.json`, PNG logos)
- Packaged to `resources/brand-seed/` in installer
- `seedBrandFromBuild()` in `src/main.js` copies to user data **only if** cloud brand not authoritative

### Runtime cloud refresh

- `refreshBrand()` fetches branding for Posnic Cloud tenants
- Ghazal commercial builds may **disable or repoint** cloud endpoints — **NEEDS product decision**

### Cleared on public build

- `npm run clear:brand-seed` before `prebuild` (see root `package.json`)

## Visual assets map

| Asset                  | Path                                                                                        |
| ---------------------- | ------------------------------------------------------------------------------------------- |
| App icon               | `builds/app.ico`, `builds/512-posnic.png`, `builds/icon-256.png`                            |
| Installer NSIS         | `builds/installerSidebar.bmp`, `builds/installerHeader.bmp`, `builds/installer-license.txt` |
| Splash / loading       | `src/loading.html`, `src/splash.js`                                                         |
| Login (web)            | Frontend login module HTML — search `lang_` + Posnic strings                                |
| Electron window titles | `src/main.js`, assorted `src/*.html` titles                                                 |
| README / docs          | `README.md`, `docs/*` — AGPL attribution remains                                            |

## Installer strings

`package.json` `build.nsis.shortcutName`: `Posnic`  
Linux `maintainer`: `info@posnic.com`  
Publish config points to `github.com/Posnic/POS` — Ghazal forks need **separate** publish metadata.

## What can stay unchanged short term

- Internal namespace `PosnicPro` (code)
- Database name `PosnicPro` (compatibility)
- `com.posnic.app` if Ghazal replaces Posnic on machine (in-place product evolution)

## Ghazal checklist (implementation phase)

1. Replace PNG/ICO set; rebuild installer art (`npm run art` — verify script scope).
2. Update `productName`, NSIS shortcut, Linux metainfo (`builds/linux/com.posnic.app.metainfo.xml`).
3. Login / about / splash copy; keep third-party notices intact.
4. Decide appId/protocol strategy.
5. Verify `electron-updater` channel points to Ghazal release host.
6. Run `npm run check:attribution` before PRs (human credits only).

## Trademark note

“Posnic” is upstream branding. Ghazal must **not** imply official Posnic affiliation in customer-facing materials. **Legal review required** for registered marks and AGPL network use obligations — not covered here.

## Related documents

- [GHAZAL_PRODUCT_VISION.md](GHAZAL_PRODUCT_VISION.md)
- [../architecture/SYSTEM_OVERVIEW.md](../architecture/SYSTEM_OVERVIEW.md)
