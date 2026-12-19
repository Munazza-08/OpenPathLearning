# OpenPath Frontend

React + Vite frontend for **OpenPath** (*Learn • Share • Grow*), designed around the 33 planned Spring Boot REST APIs and three user roles (`LEARNER`, `CONTRIBUTOR`, `REVIEWER`).

## Quick Start (Portable ZIP Setup)

1. Install dependencies:
   ```bash
   npm install
   ```
2. Configure backend URL in `.env` (defaults to `http://localhost:8080`):
   ```env
   VITE_API_BASE_URL=http://localhost:8080
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Build for production:
   ```bash
   npm run build
   ```

## Role Access & Registration Rules
- **Learner (`LEARNER`)**: Self-registration enabled at `/register`.
- **Contributor (`CONTRIBUTOR`)**: Accounts are created by Reviewers via `/reviewer/contributors` (`POST /api/reviewer/contributors`).
- **Reviewer (`REVIEWER`)**: Provisioned via backend process.

## Service Layer (`src/services/`)
All 33 endpoints are centralized in `src/utils/constants.js` (`API_ENDPOINTS`) and wrapped in:
- `api.js` (Axios instance with `Authorization: Bearer <token>` and `401` expiry handling)
- `authService.js` (4 auth endpoints)
- `resourceService.js` (4 common approved resource endpoints)
- `learnerService.js` (6 learner dashboard, bookmark, and history endpoints)
- `contributorService.js` (6 contributor dashboard & multipart CRUD endpoints)
- `reviewerService.js` (9 reviewer moderation, history, & contributor management endpoints)
- `notificationService.js` (3 notification endpoints)
- `profileService.js` (1 profile endpoint)
