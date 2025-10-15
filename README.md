# Primetrade Posts App (React + Express + MongoDB)

This repository contains a full-stack assignment implementing JWT auth and a posts CRUD dashboard.

- Frontend: React (CRA), plain CSS, React Router.
- Backend: Node.js, Express, MongoDB (Mongoose), JWT, bcrypt, CORS, dotenv.

## Structure
- `frontend/` React app (component-per-folder, `index.js` + `index.css`).
- `backend/` Express API with auth, profile, and posts CRUD.

## Prerequisites
- Node.js 18+
- MongoDB running locally (default: `mongodb://localhost:27017/primetrade_posts`).

## Setup
1. Backend
   - Copy `backend/.env.example` to `backend/.env` and adjust if needed.
   - Install deps: `npm install` in `backend/`.
   - Run dev: `npm run dev` (default port 5000).

2. Frontend
   - Copy `frontend/.env.example` to `frontend/.env` (defaults to `http://localhost:5000`).
   - Install deps: `npm install` in `frontend/`.
   - Run dev: `npm start` (default port 3000).

## API
See `backend/README.md` for endpoint list. Import `backend/Postman_collection.json` to Postman for ready-made requests. Add a `token` collection variable to use protected endpoints.

## Features
- Auth: Register/Login (JWT), Logout.
- Protected routes (Dashboard requires login).
- Profile: view/update name.
- Posts: create, list, search, edit, delete; tags as comma-separated.
- Responsive UI (mobile & desktop) with modern plain CSS using px, flexbox, and media queries.

## Security & Best Practices
- Password hashing with bcrypt.
- JWT auth middleware.
- Centralized error handling.
- CORS restricted to frontend origin via `CLIENT_ORIGIN`.

## Production Scaling Notes
- Reverse proxy & TLS: Serve via Nginx/Cloudflare, HTTPS everywhere.
- Config: Use environment variables per environment; do not commit secrets.
- Security hardening: Add `helmet`, input validation (`celebrate`/`joi`), rate limiting, audit logs.
- Token strategy: Short-lived access tokens + refresh tokens in httpOnly, Secure cookies.
- Database: Add indexes on `posts.user`, `posts.createdAt`, and text indexes for search; consider pagination with cursors.
- Observability: Structured logs, metrics, tracing; health checks and readiness probes.
- Deploy: Containerize (Docker), CI/CD, run multiple replicas behind a load balancer; use managed MongoDB.
- Frontend: Build static assets and serve via CDN; set proper cache headers.
