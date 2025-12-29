# Copilot instructions for new_school_project

## Quick summary (why this repo is structured this way)
- This repository contains two projects: `school_project` (legacy Laravel app) and `new_school_project` (React front-end).
- The primary task is to reimplement the Laravel front-end in `new_school_project`. Focus only on frontend — do not use or modify the Laravel backend.
- Use mocked APIs (`frontend/src/mocks/mockApi.ts`) to populate the UI during development; later these mocks may be replaced by a real backend (e.g., Java Spring Boot).
- The frontend is a Vite + React + TypeScript + Tailwind app, using small, reusable components. 

## Key places to look first ✅
- Backend views (source of truth for original UIs): `Modules/*/resources/views/*` (e.g., `Modules/ClassesAndSections/resources/views/subjects/index.blade.php`). Use these to match columns/fields.
- Frontend entry/layout: `frontend/src/components/MainLayout.tsx` (sidebar/menu), and `frontend/src/router.tsx` (routes).
- Frontend pages & data: `frontend/src/pages/*` (e.g., `academic/Subjects.tsx`, `academic/Classrooms.tsx`) and service wrappers in `frontend/src/services/*`.
- Local mock API: `frontend/src/mocks/mockApi.ts` — single place to add fake endpoints and shape responses for local dev.
- Shared UI primitives: `frontend/src/components/ui/*` (Table, Modal, Input, Button) — follow their props/usage.

## Developer workflows & commands 🔧
- Type-check frontend: `cd frontend && npx tsc --noEmit` (fast sanity check).
- Run frontend dev server: `cd frontend && npm run dev` (uses Vite). Ensure `VITE_USE_MOCK=true` to use the in-browser mock API.
- Focus on frontend only: use `frontend/src/mocks/mockApi.ts` for mocked APIs and do not rely on or modify the Laravel backend; mocks may be replaced later by a Java Spring Boot backend.
- Visual QA: screenshots are saved to `frontend/public/screenshots/` (automated capture scripts used during prior work). 

## Project-specific conventions & patterns 💡
- Frontend services are thin wrappers around `api` (views expect endpoints like `/subjects`, `/classrooms`, `/timetable/...`). Use `frontend/src/services/*` to fetch/post and `mockApi.ts` to stub.
- UI composition: pages use `Table` + `Modal` + `Input` from `components/ui`. Keep pages small and delegate repeated UI to these primitives.
- Mock shape: `mockApi.ts` returns `{ data: ... }` for endpoints. Subjects objects include fields like: `id, name, code, type, is_minor_subject, sort_order, staff: [{id,name}, ...]`.
- Frontend routing: add new views under `src/pages` and wire routes in `src/router.tsx` (use nested `Route` entries under the layout path)
- Sidebar updates: add menu links in `MainLayout.tsx` (preserve collapsed/expanded behavior and accessibility attributes used there).

## Integration points & external dependencies 🔗
- Frontend env vars: `VITE_USE_MOCK` (true|false) and `VITE_API_BASE_URL` to switch to a real API.


## Debugging tips & gotchas ⚠️
- If TS errors appear after UI edits, run `npx tsc --noEmit` to see exact failures — the codebase favors strict checks.
- ESLint may fail in CI locally if `.eslintrc`/config is missing — check `frontend/package.json` scripts before running `npm run lint`.
- When emulating server behavior locally, update `frontend/src/mocks/mockApi.ts` (it is the single place the frontend reads when `VITE_USE_MOCK=true`). Add POST/PUT/DELETE handlers consistent with the backend shapes.
- For visual parity, use backend blades under `Modules/*/resources/views/*` as canonical layout and copy exact column ordering and labels.

## Examples (concrete snippets to follow)
- Mock API: to add a new endpoint, append handlers in `frontend/src/mocks/mockApi.ts` following existing patterns (return `{ data: ... }`, support search/filters in component code).


## Quick PR checklist ✅
- Run `npx tsc --noEmit` in `frontend/` and fix any TypeScript errors.
- Update `frontend/src/mocks/mockApi.ts` when adding endpoints used by new UI.
- Include before/after screenshots for any UI change in `frontend/public/screenshots/`.
- Ensure table column ordering/labels match backend blade views under `Modules/*/resources/views` when mimicking server UIs.

 ❤️