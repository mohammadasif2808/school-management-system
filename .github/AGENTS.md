# AGENTS.md — Onboarding & operational checklist for AI agents

This file is a compact onboarding guide for automated agents (Copilot/CLAUDE/etc.) working on this repository.

**Repository note:** Two projects: `school_project` (legacy Laravel) and `new_school_project` (React). The primary task is to reimplement the Laravel front-end in `new_school_project` using reactJs. Focus on frontend-only work, use `frontend/src/mocks/mockApi.ts` for mocked APIs, and do not modify or rely on the Laravel backend. Mocks may be replaced later by a Java Spring Boot backend.

## Quick onboarding (copy-paste)
1. Clone the repo and open workspace root.
2. Backend: start Laravel dev server
   - php artisan serve
   - (if needed) php artisan migrate --seed
   - Load seeders per module: php artisan module:seed --module=ClassesAndSections
3. Frontend: reimplement Laravel front-end in `new_school_project` using mock API for rapid UI work
   - cd frontend
   - npm install
   - set env: VITE_USE_MOCK=true (or create .env with VITE_USE_MOCK=true)
   - npm run dev (Vite)
   - Use `frontend/src/mocks/mockApi.ts` for mocked responses; do not change or rely on the Laravel backend.
4. Fast checks
   - Frontend type-check: npx tsc --noEmit
   - Run backend tests: vendor/bin/phpunit or php artisan test

## Where to make changes
- API surface (server): `Modules/<Domain>/Http/Controllers/*` + `Services/*` and `routes/web.php`.
- Database schema: `Modules/<Domain>/database/migrations/*.php` — add migrations for new fields.
- Frontend pages: `frontend/src/pages/*`, UI components at `frontend/src/components/ui/*`.
- Frontend API mocks: `frontend/src/mocks/mockApi.ts` (single file for quick local dev).
- Routes: `frontend/src/router.tsx` and menu entries in `frontend/src/components/MainLayout.tsx`.

## Important conventions & examples
- Blade views are the canonical UI (use `Modules/*/resources/views/*` to mirror exact column order and labels).
- Mock API responses follow `{ data: ... }` and are used directly by `frontend/src/services/*`.
- When adding a new resource:
  - Add backend controller + service + routes
  - Add migration and run `php artisan migrate`
  - Add frontend service call in `frontend/src/services/<resource>.ts`
  - Add mock endpoints to `frontend/src/mocks/mockApi.ts` following the `get/post/put/delete` patterns
  - Add UI page/component and a route in `frontend/src/router.tsx`

## Safety & tests
- Always run `npx tsc --noEmit` before opening a PR for UI work.
- Keep the UI changes small and include screenshots in the PR description for visual review.

## When in doubt
- Search for patterns in `Modules/*/resources/views/*` to match behavior.
- Prefer adding a small service method (`Services/*`) instead of embedding logic in controllers.
- Ask for an explicit screenshot comparison request when the user asks for "pixel-perfect" matching.

---
If you'd like this shortened further into a one-page quickstart or expanded with example commands for Git/GH workflows, tell me which format you prefer.