# FlowOps Frontend

A React + Vite single-page application for the FlowOps platform, providing authentication and a protected dashboard.

## Prerequisites

- Node.js 18+
- npm 9+
- The FlowOps backend running on `http://localhost:8000`

## Installation

```bash
cd frontend
npm install
```

## Environment Variables

Create a `.env` file (already included) or set the following variable:

| Variable        | Default                   | Description              |
|-----------------|---------------------------|--------------------------|
| `VITE_API_URL`  | `http://localhost:8000`   | Base URL of the backend  |

## Running the App

### Development

```bash
npm run dev
```

The app will be available at `http://localhost:5173`.

### Production Build

```bash
npm run build
npm run preview
```

## Usage

### Pages

| Route      | Description                                      |
|------------|--------------------------------------------------|
| `/login`   | Login page — enter credentials to authenticate  |
| `/welcome` | Protected dashboard — shown after successful login |

### Default Credentials

- **Username:** `admin`
- **Password:** `admin123`

### Authentication Flow

1. Visit `/login` and enter your credentials.
2. On success, you are redirected to `/welcome`.
3. The JWT access token, refresh token, and username are stored in `sessionStorage`.
4. Click **Sign out** in the header to log out and return to `/login`.
5. Visiting `/welcome` without a token redirects you to `/login` automatically.
