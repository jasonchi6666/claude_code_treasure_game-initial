# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm install            # Install dependencies
npm run dev            # Start Vite dev server on port 3000 (auto-opens browser)
npm run build          # Build to /build directory
npm run server         # Start Express API server on port 3001
npm run server:dev     # Start API server with file-watching (auto-restart)
```

No test framework, linter, or type-check script is configured.

Both servers must run simultaneously for the full app to work: `npm run dev` (frontend) + `npm run server:dev` (backend).

## Architecture

**Frontend:** Single-page React app (TypeScript + Vite + SWC). Entry: `src/main.tsx` → `src/App.tsx`.

**Backend:** Express.js REST API (`server/index.js`) on port 3001, using SQLite (`server/game.db`) via `better-sqlite3`.

### App flow

1. `App.tsx` checks `useAuth` — if no session, renders `<AuthPage>` (login/register/guest).
2. On auth success, switches to game view and calls `initializeGame()`.
3. Game: 3 boxes, one randomly has treasure. Click to flip-reveal with Framer Motion animation + audio.
4. Treasure = +$100, Skeleton = -$50. Game ends when treasure found or all boxes opened.
5. On game end, if logged-in user: calls `saveScore()` via `src/lib/api.ts` → `POST /api/scores`.

### State (`src/App.tsx`)

- `boxes[]` — `{ id, isOpen, hasTreasure }`
- `score` + `scoreRef` — `scoreRef` used inside `setBoxes` callback to avoid stale closure
- `gameEnded`, `isSavingScore`
- `currentView: 'auth' | 'game'`

### Auth (`src/hooks/useAuth.ts`)

JWT-based. Token + user stored in `localStorage`. `useAuth` exposes `login`, `register`, `loginAsGuest`, `logout`. Guest mode plays the game without persisting scores.

### API (`src/lib/api.ts`)

Base URL: `http://localhost:3001/api`. Three endpoints called from the frontend:
- `POST /auth/register` — `{ username, password }` → `{ token, user }`
- `POST /auth/login` — `{ username, password }` → `{ token, user }`
- `POST /scores` — `{ score }` with `Authorization: Bearer <token>`

### Backend (`server/`)

- `index.js` — Express app setup, CORS, mounts routes
- `database.js` — SQLite initialization, creates `users` and `scores` tables
- `routes/auth.js` — register/login with bcryptjs password hashing, JWT signing
- `routes/scores.js` — saves score for authenticated user
- `middleware/authMiddleware.js` — JWT verification middleware

### Key libraries

- `motion` (Framer Motion) — 3D box flip (`rotateY`), hover/click scale effects
- `@radix-ui/*` — accessible UI primitives in `src/components/ui/` (shadcn-style)
- Tailwind CSS v4 — `src/index.css` is pre-compiled output (do not edit); theme variables in `src/styles/globals.css`

### Assets

- Images: `src/assets/` (treasure_closed.png, treasure_opened.png, treasure_opened_skeleton.png, key.png)
- Audio: `src/audios/` (chest_open.mp3, chest_open_with_evil_laugh.mp3)

**Path alias:** `@` → `src/` (configured in `vite.config.ts`). Build output: `/build`.
