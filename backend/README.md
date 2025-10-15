# Backend API

Base URL: http://localhost:5000

## Auth
- POST /api/auth/register
- POST /api/auth/login

## Profile
- GET /api/profile (Bearer token)
- PUT /api/profile { name } (Bearer token)

## Posts
- GET /api/posts?q=&page=&limit= (Bearer token)
- POST /api/posts { title, content, tags[] } (Bearer token)
- GET /api/posts/:id (Bearer token)
- PUT /api/posts/:id { title, content, tags[] } (Bearer token)
- DELETE /api/posts/:id (Bearer token)

Environment variables in `.env` (see `.env.example`).
