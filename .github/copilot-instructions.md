# Copilot instructions for new_school_project

## Quick summary (why this repo is structured this way)
- Monorepo split: a Laravel backend (modular under `Modules/`) and a React + TypeScript frontend (`frontend/`). Modules group features by domain (e.g., `ClassesAndSections`, `Timetable`, `QuestionBank`) and include `Controllers`, `Services`, `routes`, `resources/views` and migrations.
- Frontend is a Vite + React + TypeScript + Tailwind app. UI uses small, reusable components in `src/components/ui` and page components under `src/pages`.

## Key places to look first ✅
- Backend domain logic: `Modules/*/Services/*` (e.g., `Modules/ClassesAndSections/Services/SubjectService.php`) — contains business rules, useful for shaping API expectations.
- Backend views (source of truth for original UIs): `Modules/*/resources/views/*` (e.g., `Modules/ClassesAndSections/resources/views/subjects/index.blade.php`). Use these to match columns/fields.
- Frontend entry/layout: `frontend/src/components/MainLayout.tsx` (sidebar/menu), and `frontend/src/router.tsx` (routes).
- Frontend pages & data: `frontend/src/pages/*` (e.g., `academic/Subjects.tsx`, `academic/Classrooms.tsx`) and service wrappers in `frontend/src/services/*`.
- Local mock API: `frontend/src/mocks/mockApi.ts` — single place to add fake endpoints and shape responses for local dev.
- Shared UI primitives: `frontend/src/components/ui/*` (Table, Modal, Input, Button) — follow their props/usage.

## Developer workflows & commands 🔧
- Type-check frontend: `cd frontend && npx tsc --noEmit` (fast sanity check).
- Run frontend dev server: `cd frontend && npm run dev` (uses Vite). Ensure `VITE_USE_MOCK=true` to use the in-browser mock API.
- Run backend server: `php artisan serve` (or start via your usual environment). Use `php artisan migrate --seed` and module seeders (`php artisan module:seed --module=ClassesAndSections` if needed).
- PHP tests: run `vendor/bin/phpunit` or `php artisan test` in project root (project includes `phpunit.xml`).
- Visual QA: screenshots are saved to `frontend/public/screenshots/` (automated capture scripts used during prior work).

## Project-specific conventions & patterns 💡
- Modular backend: treat each `Modules/<Name>` as a self-contained domain; controllers delegate to `Services/*` for logic; prefer calling services in new controllers.
- Frontend services are thin wrappers around `api` (views expect endpoints like `/subjects`, `/classrooms`, `/timetable/...`). Use `frontend/src/services/*` to fetch/post and `mockApi.ts` to stub.
- UI composition: pages use `Table` + `Modal` + `Input` from `components/ui`. Keep pages small and delegate repeated UI to these primitives.
- Mock shape: `mockApi.ts` returns `{ data: ... }` for endpoints. Subjects objects include fields like: `id, name, code, type, is_minor_subject, sort_order, staff: [{id,name}, ...]`.
- Frontend routing: add new views under `src/pages` and wire routes in `src/router.tsx` (use nested `Route` entries under the layout path)
- Sidebar updates: add menu links in `MainLayout.tsx` (preserve collapsed/expanded behavior and accessibility attributes used there).

## Integration points & external dependencies 🔗
- Frontend env vars: `VITE_USE_MOCK` (true|false) and `VITE_API_BASE_URL` to switch to a real API.
- Backend modules integrate via named routes (e.g., `Route::resource('subjects', SubjectController::class)` in `Modules/ClassesAndSections/routes/web.php`). Follow route names and resource conventions when implementing front-end fetches.
- Some features depend on seeding (teachers, classes, subjects). If data looks empty locally, run the module seeders.

## Debugging tips & gotchas ⚠️
- If TS errors appear after UI edits, run `npx tsc --noEmit` to see exact failures — the codebase favors strict checks.
- ESLint may fail in CI locally if `.eslintrc`/config is missing — check `frontend/package.json` scripts before running `npm run lint`.
- When emulating server behavior locally, update `frontend/src/mocks/mockApi.ts` (it is the single place the frontend reads when `VITE_USE_MOCK=true`). Add POST/PUT/DELETE handlers consistent with the backend shapes.
- For visual parity, use backend blades under `Modules/*/resources/views/*` as canonical layout and copy exact column ordering and labels.

## Examples (concrete snippets to follow)
- Add a subjects column mapping in the frontend table to match backend blade:
  - Backend view: `Modules/ClassesAndSections/resources/views/subjects/index.blade.php` uses columns: `Sort Order, Name, Code, Type, Is Minor, Teachers, Action`.
  - Frontend: update `frontend/src/pages/academic/Subjects.tsx` columns to include `sort_order`, `code`, `type`, `is_minor_subject`, and render `staff` as chips.
- Mock API: to add a new endpoint, append handlers in `frontend/src/mocks/mockApi.ts` following existing patterns (return `{ data: ... }`, support search/filters in component code).

## Pull request guidance for AI agents ✅
- Keep changes small and focused: single feature or bug per PR.
- Include both backend & frontend updates if the change crosses the API boundary (e.g., adding a `code` field to Subject requires migration, controller/service update, and frontend service + UI change). Note migration files live in `Modules/.../database/migrations`.
- Add or update unit tests on the backend when changing service logic; for frontend, ensure `npx tsc --noEmit` passes and include manual visual QA screenshots in the PR description when UI changes are made.

## Quick PR checklist ✅
- Run `npx tsc --noEmit` in `frontend/` and fix any TypeScript errors.
- If backend changes: run migrations locally (`php artisan migrate`) and add a module seeder when necessary (`php artisan module:seed --module=Name`).
- Add or update backend unit tests (PHPUnit) and run `php artisan test`.
- Update `frontend/src/mocks/mockApi.ts` when adding endpoints used by new UI.
- Include before/after screenshots for any UI change in `frontend/public/screenshots/`.
- Ensure table column ordering/labels match backend blade views under `Modules/*/resources/views` when mimicking server UIs.

---
If anything here is unclear or you'd like me to add checklist items for PRs or CI steps, tell me which sections to expand and I will iterate. ❤️