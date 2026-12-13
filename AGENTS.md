# AGENTS.md

## Project snapshot
Single-package React 19 + TypeScript (strict) + Vite PWA for an Indonesian grade-IV IPAS lesson about village vs. city life. There is no backend, cloud database, auth, or analytics. Read `README.md` for the product overview; `docs/MODUL_AJAR.md` is the learning-content source of truth.

## Commands
- Install / develop: `npm install`, `npm run dev`
- Full verification before finishing: `npm run lint && npm run typecheck && npm run test && npm run build`
- E2E: `npm run test:e2e` (first time: `npx playwright install chromium`)
- One unit test: `npx vitest run tests/unit/scoring.test.ts`
- One E2E test: `npx playwright test tests/e2e/offline.spec.ts`
- Regenerate PWA icons after changing brand art: `npm run icons`

`npm run build` is `tsc -b && vite build`, not just Vite. `npm run typecheck` uses project references: `tsconfig.app.json` covers `src` plus unit/component/DB tests; `tsconfig.node.json` covers configs and `tests/e2e`. Vitest only collects `tests/unit`, `tests/components`, `tests/db`; Playwright owns `tests/e2e`.

## Architecture
- `src/app/router.tsx` is the route map: `HashRouter` with lazy-loaded pages; `AppShell` wraps every route except `/`.
- `src/app/ProfileProvider.tsx` + `profile-context.ts` own the active local profile shared by all pages.
- `src/db/database.ts` is the only Dexie database (`LearningAppDatabase`, currently schema v4). Components must never access IndexedDB/Dexie directly; use `src/db/repositories/*`.
- The retired LKPD store appears only in the v1-v3 migration chain and legacy backup parsing. Do not rebuild LKPD UI or persist new worksheet data.
- `src/db/backup.ts` handles versioned JSON export/import with Zod validation and a 5 MB cap. When changing a stored record shape, update the Zod schemas, bump `BACKUP_SCHEMA_VERSION` for incompatible changes, and extend the backup tests.
- `src/content/*` is static bundled lesson data. Never persist lesson text, questions, or answer keys as user records in IndexedDB.
- `src/lib/scoring.ts` owns scoring and rounding. Keep raw essay points; the final total rounds half-up and is capped at 100.
- Path alias: `@/` → `src/`.
- Vite `base` is `/HilwaM/` only in production builds (dev is `/`). Playwright previews the production build at `http://localhost:4173/HilwaM/`.

## Hard constraints
- **100% local-first.** Never add Supabase, Firebase, Appwrite, a backend, cloud sync, or analytics. `docs/ARCHITECTURE.md`, `SPEC.md`, and `WORKFLOW.md` still contain stale Supabase sections; the final decision and shipped code are local-only.
- Preserve every question, option, key, rubric, and instruction from `docs/MODUL_AJAR.md` when editing `src/content`.
- Keep student data minimal and never send it off-device.
- UI copy is Indonesian: child-friendly for grade IV but professional for teachers.
- Use the design tokens in `src/styles/tokens.css`, existing UI components, and `AppIcon` (Lucide, bundled). No emoji as UI icons and no runtime icon CDNs.
- Interactive targets ≥44 px, keyboard reachable, visible focus, and no horizontal overflow at 360/768/1024/1440 px.

## Tests
- `tests/setup.ts` loads jest-dom, `fake-indexeddb`, and browser shims.
- DB tests create uniquely named `LearningAppDatabase` instances and delete them in `afterEach`; never share a test database.
- `tests/db/migration.test.ts` verifies v1 → v2 with legacy rows. For any schema change, bump the Dexie version, add a migration, and extend this test.
- Responsive E2E checks all four target widths. Offline E2E depends on the built service worker, so run it through the Playwright preview server, not the dev server.

## Generated files
Do not edit `dist/`, `dev-dist/`, `test-results/`, or `playwright-report/`; they are build/test output.

## Git and deployment
- Repository/remote: `https://github.com/Althentic-dev/HilwaM` only.
- Work in the project root. Commit per logical batch (not per file), open a PR with linked issues, review it, then merge.
- Every commit ends with a blank line followed by: `Co-authored-by: OpenCode <noreply@opencode.ai>`
- Create a release tag after every 5 merged PRs.
- `main` auto-deploys through `.github/workflows/deploy.yml` to GitHub Pages (Source: GitHub Actions). Keep the `/HilwaM/` base path and `HashRouter`; a BrowserRouter will break deep links on Pages.
