# Development guide (Ghazal fork)

This repository’s **canonical upstream developer guide** is [DEVELOPMENT.md](../DEVELOPMENT.md). This page adds **Ghazal-specific pointers** without duplicating full setup instructions.

## Quick start (unchanged from Posnic)

```bash
npm install
cd api && npm install && cd ..
npm run prepare:frontend   # when working on UI assets
npm start                  # Electron + local API + MongoDB
```

Requirements: **Node ≥ 22.12**, Git.

## Documentation index for Ghazal work

| Topic | Document |
|-------|----------|
| System shape | [architecture/SYSTEM_OVERVIEW.md](../architecture/SYSTEM_OVERVIEW.md) |
| Frontend | [architecture/FRONTEND_ARCHITECTURE.md](../architecture/FRONTEND_ARCHITECTURE.md) |
| API | [architecture/BACKEND_ARCHITECTURE.md](../architecture/BACKEND_ARCHITECTURE.md) |
| MongoDB | [architecture/DATABASE_ARCHITECTURE.md](../architecture/DATABASE_ARCHITECTURE.md) |
| i18n | [localization/LOCALIZATION_OVERVIEW.md](../localization/LOCALIZATION_OVERVIEW.md) |
| RTL | [localization/RTL_IMPLEMENTATION_GUIDE.md](../localization/RTL_IMPLEMENTATION_GUIDE.md) |
| Toman | [localization/TOMAN_CURRENCY_DESIGN.md](../localization/TOMAN_CURRENCY_DESIGN.md) |
| Jalali | [localization/JALALI_CALENDAR_DESIGN.md](../localization/JALALI_CALENDAR_DESIGN.md) |
| Roadmap | [planning/LOCALIZATION_ROADMAP.md](../planning/LOCALIZATION_ROADMAP.md) |

## Agent / contributor rules

Read root [AGENTS.md](../../AGENTS.md) before code changes — universal search, sync review, optional features defaults, attribution policy.

## Ghazal change discipline

1. **No silent money scale changes** — read TOMAN_CURRENCY_DESIGN before touching currency.
2. **i18n:** update `languages/fa.json` and run translation checks; do not commit English-filled keys to inflate coverage.
3. **RTL:** prefer logical CSS for new rules; extend `rtl.css` when mirroring Bootstrap utilities.
4. **Sync:** any new persisted field → `api/src/sync/collections.json` review.
5. **Branding:** separate user-visible identity from `appId`/database identifiers unless migration planned.

## Local verification before push

Per AGENTS.md — prefer local runs:

```bash
cd api && npm test
npm test                    # root desktop + repo tests
npm run check:attribution   # before PR
npm run check               # scripts/check-locally.js aggregate when applicable
```

Report commands run and failures in PR handoff.

## See also

- [CONTRIBUTOR_QUICKSTART.md](../CONTRIBUTOR_QUICKSTART.md)
- [BUILD_INSTRUCTIONS.md](../BUILD_INSTRUCTIONS.md)
- [TESTING_STRATEGY.md](TESTING_STRATEGY.md)