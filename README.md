# SmartShop

SmartShop is a full-stack e-commerce starter kit with a Go backend and a React + Vite frontend.

## What’s included

- Go backend with Fiber, GORM, PostgreSQL, Redis, and Stripe integration.
- React frontend scaffolded with Vite, TypeScript, Tailwind CSS, and REST API helpers.
- Docker Compose development environment.

## Run locally

1. Create `.env` files if needed.
2. Start containers:
   ```bash
docker compose up --build
```
3. Backend: http://localhost:8080
4. Frontend: http://localhost:3000

## Backend

- `backend/cmd/main.go`
- `backend/internal/`
  - `config/`
  - `controllers/`
  - `models/`
  - `routes/`
  - `services/`
  - `middleware/`
  - `utils/`

## Frontend

- `frontend/src/`
  - `components/`
  - `pages/`
  - `services/`
  - `context/`

## Notes

- Replace Stripe keys before using production payments.
- PostgreSQL and Redis are included via Docker.
