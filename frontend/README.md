# School Frontend

This is the React + TypeScript frontend for the School project.

## Quick start

1. cd frontend
2. npm install
3. npm run dev

## Stack
- React + Vite
- TypeScript
- Tailwind CSS
- React Router
- axios for API calls

## Next steps
- Implement module pages by converting Laravel views stored under `Modules/`
- Add authentication flow (login, token storage)
- Add tests and CI

## Mock Mode (for frontend-only development)
This frontend can run without a backend using a built-in mock API. To enable mock mode, set the environment variable `VITE_USE_MOCK=true` (it's set by default in `.env`).

- Mock credentials (use these on the `Login` page):
  - Email: `admin@example.com`
  - Password: `password`

The mock API implements basic endpoints for `/auth/login`, `/auth/me`, `/students`, `/staff` and `/dashboard/summary`. When you're ready to connect to your Spring Boot API, set `VITE_USE_MOCK=false` and configure `VITE_API_BASE_URL` to point to your backend.
