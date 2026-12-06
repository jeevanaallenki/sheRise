# SheRise – Empowering Women, Enabling Futures

Junior-year college project: a women empowerment and welfare platform.

## Technology Stack

| Layer | Tools |
| --- | --- |
| Frontend | React.js, Vite, JavaScript, Axios, React Router, Lucide React |
| Backend | Python, FastAPI, Uvicorn, Pydantic |
| Database | PostgreSQL, SQLAlchemy, Alembic |
| Docs / Tools | Swagger UI, ReDoc, DBeaver |

## Folder Structure

```text
SheRise/
├── frontend/          # React + Vite app
├── backend/           # FastAPI app, Alembic, requirements
├── docs/              # Project documentation
├── venv/              # Python virtual environment (local)
├── .gitignore
└── README.md
```

## Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Frontend runs at: http://localhost:5173

Other scripts:

```bash
npm run build
npm run preview
npm run lint
```

`VITE_API_URL` in `frontend/.env` should point to the FastAPI API base:

```env
VITE_API_URL=http://localhost:8000/api
```

## Backend Setup

From the project root:

```bash
# Activate the existing virtual environment (Windows)
venv\Scripts\activate

# Dependencies are already listed in backend/requirements.txt
pip install -r backend/requirements.txt

cd backend
copy .env.example .env
```

Edit `backend/.env` and set your real PostgreSQL password in `DATABASE_URL`.

Start the API:

```bash
cd backend
..\venv\Scripts\uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

- API root: http://127.0.0.1:8000/
- Swagger UI: http://127.0.0.1:8000/docs
- ReDoc: http://127.0.0.1:8000/redoc
- Health: http://127.0.0.1:8000/api/health
- DB health: http://127.0.0.1:8000/api/health/db

## PostgreSQL Setup

1. Install and start local PostgreSQL (default port `5432`).
2. Create a database named `sherise_db` (DBeaver or `psql`).
3. Copy `backend/.env.example` to `backend/.env`.
4. Replace `YOUR_PASSWORD` with your PostgreSQL password:

```env
APP_NAME=SheRise
APP_VERSION=1.0.0
APP_ENV=development
DATABASE_URL=postgresql+psycopg2://postgres:YOUR_PASSWORD@localhost:5432/sherise_db
CORS_ORIGINS=http://localhost:5173,http://127.0.0.1:5173
```

### Create `sherise_db` in DBeaver

1. Connect to your local PostgreSQL server.
2. Right-click **Databases** → **Create New Database**.
3. Name it `sherise_db`.
4. Save and refresh the connection.
5. Update `backend/.env` with the correct password.
6. Restart FastAPI and check `/api/health/db`.

Do not delete or modify unrelated databases.

## Alembic Commands

Run these from the `backend` directory with the virtual environment active:

```bash
cd backend

# Create a new migration after adding models
..\venv\Scripts\alembic revision --autogenerate -m "describe_change"

# Apply migrations
..\venv\Scripts\alembic upgrade head

# Show current revision
..\venv\Scripts\alembic current

# Show history
..\venv\Scripts\alembic history
```

Alembic reads `DATABASE_URL` from `backend/.env` through `app.core.config`. Credentials are not hardcoded in `alembic.ini`.

## Application Running Commands

Terminal 1 – backend:

```bash
cd backend
..\venv\Scripts\uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

Terminal 2 – frontend:

```bash
cd frontend
npm run dev
```

Open http://localhost:5173 to view the temporary initialization status page.
