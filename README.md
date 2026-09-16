# TicTacToe

Full-stack TicTacToe project with:
- **Frontend:** React + Vite
- **Backend:** FastAPI + SQLAlchemy + Alembic

## Project Structure

```text
TicTacToe/
├── frontend/   # React client
└── backend/    # FastAPI API
```

## Prerequisites

- Python 3.10+
- Node.js 18+
- npm
- PostgreSQL (or another DB supported by your SQLAlchemy URL)

## Backend Setup

1. Go to backend:
   ```bash
   cd backend
   ```
2. Create and activate a virtual environment:
   ```bash
   python -m venv .venv
   source .venv/bin/activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Create a `.env` file in `backend/`:
   ```env
   DATABASE_URL_LINK=postgresql://<user>:<password>@<host>:<port>/<database>
   SECRET_KEY=<your-secret-key>
   ```
5. Run migrations:
   ```bash
   alembic upgrade head
   ```
6. Start backend server:
   ```bash
   fastapi dev main.py
   ```

Backend runs at `http://127.0.0.1:8000`.

## Frontend Setup

1. Open a new terminal and go to frontend:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start frontend:
   ```bash
   npm run dev
   ```

Frontend runs at `http://127.0.0.1:5173`.

## Available Frontend Scripts

From `frontend/`:
- `npm run dev` – start development server
- `npm run build` – production build
- `npm run preview` – preview production build
- `npm run lint` – run ESLint

## API Highlights

- `POST /auth/create_user` – register user
- `POST /auth/token` – login and receive JWT
- `POST /game/create_game` – create a match
- `POST /game/join_game/{match_id}` – join existing match
