# TicTacToe

A full-stack, real-time multiplayer TicTacToe web app with JWT authentication, matchmaking rooms, player stats, match history, and a leaderboard.

Built with **React 19 + Vite** on the frontend and **FastAPI + SQLAlchemy + Alembic + WebSockets** backed by **PostgreSQL** on the backend.

## Features

- **Authentication:** Signup and login with `bcrypt` password hashing and HS256 JWT bearer tokens (30-minute expiry).
- **Dashboard:**
  - Personal stats (`wins`, `losses`, `win_rate`)
  - Recent match history (latest 20 finished matches)
  - Global leaderboard (top 10 players by wins)
  - Active waiting rooms list (latest 20) with **search by room code**
- **Matchmaking Flow:** Create a room, wait in the lobby (with live timer and 2-second status polling), cancel search while waiting, or join another player's open room.
- **Real-Time Arena:** Live gameplay over WebSockets with server-side move/turn validation, winning-line detection, forfeit handling on disconnect, and a result modal with one-click **Play Again**.
- **Database Integrity:** Row-level locking (`SELECT ... FOR UPDATE`) guards room joining, cancellation, and saving final match results.

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **Frontend** | React 19, React Router 7, Vite 8, ESLint |
| **Backend** | FastAPI, Uvicorn, WebSockets, SQLAlchemy, Alembic, Pydantic |
| **Auth & Security** | `python-jose[cryptography]` (HS256 JWT), `passlib` + `bcrypt==4.0.1` |
| **Database** | PostgreSQL (`psycopg2-binary`) |
| **Deployment** | Supabase (PostgreSQL), Render (Backend), Vercel (Frontend) |

## Match Flow

```mermaid
flowchart LR
    A["Login / Signup"] --> B["Dashboard (/user)"]
    B -->|"Create Room"| C["Lobby (/lobby/:matchId)"]
    B -->|"Join Room"| D["Arena (/arena/:matchId)"]
    C -->|"Player 2 joins (2s poll)"| D
    C -->|"Cancel Search"| B
    D -->|"Win / Draw / Forfeit"| E["Result Modal"]
    E -->|"Play Again"| C
    E -->|"Close"| B
```

## Project Structure

```text
TicTacToe/
├── backend/
│   ├── Routers/
│   │   ├── dependency/
│   │   │   ├── db_dependency.py     # SQLAlchemy session dependency
│   │   │   ├── gameManager.py       # TicTacToe engine & win/draw logic
│   │   │   ├── security.py          # Password hashing, JWT & auth guards
│   │   │   └── webSocketManager.py  # In-memory room & socket manager
│   │   ├── auth.py                  # /auth routes
│   │   ├── game.py                  # /game HTTP & WebSocket routes
│   │   └── user.py                  # /u dashboard & room search routes
│   ├── alembic/
│   │   ├── env.py
│   │   └── versions/                # Schema migrations
│   ├── database.py                  # Engine & SessionLocal setup
│   ├── main.py                      # FastAPI app, routers & CORS
│   ├── models.py                    # User & Match SQLAlchemy models
│   └── requirements.txt
└── frontend/
    ├── src/
    │   ├── Pages/                   # Login, Signup, Dashboard, Lobby, Arena, Error
    │   ├── utils/
    │   │   ├── ArenaComponent/      # ArenaNav, GameBoard, PlayerCard, ResultModal
    │   │   └── dashboardComponent/  # Header, MyProgress, History, ActiveRooms, LeaderBoard
    │   ├── assets/                  # SVG icons & background pattern
    │   ├── api.js                   # Backend URL, route loaders/actions & createRoom
    │   ├── api2.js                  # localStorage token helpers
    │   └── App.jsx                  # React Router configuration
    ├── package.json
    ├── vercel.json                  # SPA rewrite rules for Vercel
    └── vite.config.js
```

## Prerequisites

- **Python** 3.10+
- **Node.js** 18+ and **npm**
- **PostgreSQL** (local instance or hosted provider such as Supabase)

## Local Setup

### 1. Backend

```bash
cd backend
python -m venv .venv
```

Activate the virtual environment:
- **Windows (PowerShell):**
  ```powershell
  .\.venv\Scripts\Activate.ps1
  ```
- **macOS / Linux:**
  ```bash
  source .venv/bin/activate
  ```

Install dependencies:

```bash
pip install -r requirements.txt
```

Create `backend/.env`:

```env
DATABASE_URL_LINK=postgresql+psycopg2://<user>:<password>@<host>:<port>/<database>
SECRET_KEY=<your-strong-random-secret>
# Optional: extra allowed CORS origin in addition to localhost:5173 and localhost:5174
FRONTEND_URL=http://localhost:5173
```

> Generate a secure secret with:
> `python -c "import secrets; print(secrets.token_hex(32))"`

> **Note:** Use the `postgresql+psycopg2://` scheme (not plain `postgresql://`) when running with SQLAlchemy 2.1+, since this project installs `psycopg2-binary`.

Run database migrations:

```bash
alembic upgrade head
```

Start the backend server:

```bash
uvicorn main:app --reload
```

Backend runs at `http://127.0.0.1:8000` (interactive docs at `http://127.0.0.1:8000/docs`).

### 2. Frontend

Open a second terminal:

```bash
cd frontend
npm install
```

Create `frontend/.env.development`:

```env
VITE_L_BACKEND_URL=http://127.0.0.1:8000
```

*(Avoid a trailing slash so API and WebSocket URLs join cleanly.)*

Start the development server:

```bash
npm run dev
```

Frontend runs at `http://localhost:5173`.

### Frontend Scripts

Run from `frontend/`:

- `npm run dev` — start Vite development server
- `npm run build` — build production bundle into `dist/`
- `npm run preview` — preview the production build locally
- `npm run lint` — run ESLint

## Frontend Routes

| Path | Description | Auth |
| --- | --- | --- |
| `/` | Login page | Public |
| `/signup` | Registration page | Public |
| `/user` | Dashboard (stats, rooms, history, leaderboard) | Protected |
| `/lobby/:matchId` | Waiting room while searching for Player 2 | Protected |
| `/arena/:matchId` | Live WebSocket game board | Protected |

## API Reference

### Health

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `GET` | `/` | None | Health check (`{"message": "Hello"}`) |

### Auth (`/auth`)

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `POST` | `/auth/create_user` | None | Register a new user (`username` 3–20 chars, `email` 5–30 chars, `password` 5+ chars) |
| `POST` | `/auth/token` | None | OAuth2 password form login; returns `{ access_token, token_type }` |
| `GET` | `/auth/verify_token` | Bearer | Validate token and return `{ id, username, role }` |

### User & Dashboard (`/u`)

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `GET` | `/u/dashboard_data` | Bearer | Fetch player stats, user info, leaderboard (top 10), waiting rooms (latest 20), and match history (latest 20) |
| `GET` | `/u/get_match/{match_id}` | Bearer | Search for a waiting room by ID (`match_id > 0`) |

### Game (`/game`)

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `POST` | `/game/create_game` | Bearer | Create a new match in `waiting` state (`201 Created`) |
| `POST` | `/game/join_game/{match_id}` | Bearer | Join an open room as Player 2 and move match to `in_progress` |
| `DELETE` | `/game/matches/{match_id}/cancel` | Bearer | Cancel and delete a `waiting` match (host only) |
| `GET` | `/game/matches/{match_id}` | Bearer | Fetch match status and participant info (participants only) |
| `WS` | `/game/ws/{match_id}?token=<jwt>` | Query JWT | Real-time gameplay socket (participants only, while `in_progress`) |

### WebSocket Message Format

- **Player marks:** Player 1 (`player1_id`) plays **`X`** and moves first; Player 2 (`player2_id`) plays **`O`**.
- **Client → Server (make a move):**
  ```json
  { "index": 4 }
  ```
  Valid range: integer `0` to `8` (left-to-right, top-to-bottom).
- **Server → Client (state broadcast):**
  ```json
  {
    "board": ["X", null, null, null, "O", null, null, null, null],
    "current_turn": "X",
    "winner": null,
    "winning_line": []
  }
  ```
  `winner` is `null`, `"X"`, `"O"`, or `"Draw"`.
- **Server → Client (validation error):**
  ```json
  { "type": "error", "detail": "..." }
  ```

## Deployment

### 1. Database (Supabase PostgreSQL)
1. Create a Supabase project and copy the **Session pooler** connection string.
2. Replace the password placeholder (remove `[` and `]`), use the `postgresql+psycopg2://` prefix, and ensure `?sslmode=require` is appended.
3. Run migrations from `backend/` against Supabase:
   ```powershell
   $env:DATABASE_URL_LINK="postgresql+psycopg2://<user>:<password>@<host>:5432/postgres?sslmode=require"
   .\.venv\Scripts\alembic.exe upgrade head
   Remove-Item Env:DATABASE_URL_LINK
   ```

### 2. Backend (Render Web Service)
- **Root Directory:** `backend`
- **Build Command:** `pip install -r requirements.txt`
- **Start Command:** `uvicorn main:app --host 0.0.0.0 --port $PORT --workers 1`
- **Health Check Path:** `/`
- **Environment Variables:**
  - `DATABASE_URL_LINK` — Supabase Session pooler URL (`postgresql+psycopg2://...?sslmode=require`)
  - `SECRET_KEY` — fresh random production secret
  - `FRONTEND_URL` — deployed Vercel URL with no trailing slash (used for CORS in `backend/main.py`)

### 3. Frontend (Vercel)
- **Root Directory:** `frontend`
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Environment Variable** *(set before building)*:
  - `VITE_L_BACKEND_URL` — deployed Render HTTPS URL with no trailing slash
- `frontend/vercel.json` is already configured to rewrite SPA routes to `/index.html`.

## Architecture Notes

- **Single worker required (`--workers 1`):** Active game boards and WebSocket connections live in process memory (`ConnectionManager.active_connections`). Scaling horizontally to multiple workers requires a shared pub/sub store such as Redis.
- **Disconnects forfeit the match:** If a player disconnects from an in-progress WebSocket before a winner is decided, the match is recorded as `forfeited` and the remaining player is awarded the win.
- **CORS:** `backend/main.py` allows `http://localhost:5173`, `http://localhost:5174`, and (when set) the `FRONTEND_URL` origin with trailing slashes stripped.
- **Authentication storage:** JWTs are stored in browser `localStorage` and passed via the `token` query parameter when opening WebSocket connections (since the browser WebSocket API does not support custom `Authorization` headers).
