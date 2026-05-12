# JWT Authentication API — Backend

A production-ready **FastAPI** service that demonstrates JWT-based authentication.

## Features

| Feature | Detail |
|---|---|
| Login endpoint | `POST /auth/login` — returns an access token and a refresh token |
| Refresh endpoint | `POST /auth/refresh` — exchanges a refresh token for a new access token |
| Protected endpoint | `GET /auth/me` — returns the authenticated user's info |
| Health probe | `GET /health` |
| Access-token TTL | **300 seconds** (5 minutes) |
| Refresh-token TTL | **86 400 seconds** (24 hours) |
| Signing algorithm | HS256 |

---

## Prerequisites

| Tool | Version |
|---|---|
| Python | ≥ 3.11 |
| [Poetry](https://python-poetry.org/) | ≥ 1.8 |
| Docker + Docker Compose | any recent version |

---

## Running locally with Poetry

```bash
# 1. Enter the backend directory
cd backend

# 2. Install dependencies
poetry install

# 3. Start the development server
poetry run uvicorn app.main:app --reload --port 8000
```

The API is now available at <http://localhost:8000>.  
Interactive docs are at <http://localhost:8000/docs>.

---

## Running with Docker Compose

```bash
# From the backend/ directory
docker compose up --build
```

The service will start on port **8000**.

To stop:

```bash
docker compose down
```

---

## API Usage

### 1. Login

```bash
curl -X POST http://localhost:8000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username": "admin", "password": "admin123"}'
```

**Response (200 OK)**

```json
{
  "access_token": "<jwt>",
  "refresh_token": "<jwt>",
  "token_type": "bearer",
  "expires_in": 300
}
```

### 2. Refresh the access token

```bash
curl -X POST http://localhost:8000/auth/refresh \
  -H "Content-Type: application/json" \
  -d '{"refresh_token": "<your_refresh_token>"}'
```

**Response (200 OK)**

```json
{
  "access_token": "<new_jwt>",
  "token_type": "bearer",
  "expires_in": 300
}
```

### 3. Access a protected endpoint

```bash
curl http://localhost:8000/auth/me \
  -H "Authorization: Bearer <your_access_token>"
```

**Response (200 OK)**

```json
{
  "username": "admin",
  "token_type": "access"
}
```

---

## Running tests

```bash
poetry run pytest -v
```

---

## Environment variables

All settings can be overridden via environment variables (or a `.env` file placed in the `backend/` directory).

| Variable | Default | Description |
|---|---|---|
| `SECRET_KEY` | `supersecretkey_change_in_production` | HMAC signing key — **change in production** |
| `ALGORITHM` | `HS256` | JWT signing algorithm |
| `ACCESS_TOKEN_EXPIRE_SECONDS` | `300` | Access token lifetime (seconds) |
| `REFRESH_TOKEN_EXPIRE_SECONDS` | `86400` | Refresh token lifetime (seconds) |
| `DEMO_USERNAME` | `admin` | Demo user login |
| `DEMO_PASSWORD` | `admin123` | Demo user password |

> **Security note**: Always override `SECRET_KEY` with a strong random value before deploying to production.

---

## Project structure

```
backend/
├── app/
│   ├── __init__.py
│   ├── main.py          # FastAPI application factory
│   ├── config.py        # Settings (pydantic-settings)
│   ├── models.py        # Request / response Pydantic models
│   ├── security.py      # JWT helpers, password hashing
│   └── routes/
│       ├── __init__.py
│       └── auth.py      # /auth router
├── tests/
│   └── test_auth.py
├── Dockerfile
├── docker-compose.yml
├── pyproject.toml       # Poetry project & dependencies
└── README.md
```
