# IQCorridors

IQCorridors is a web application for education and immigration services. It includes a Next.js frontend and a Django backend API.

# Tech Stack

- Frontend: Next.js 16, React 19, TypeScript, Tailwind CSS
- Backend: Django, Django Ninja, Django REST Framework, Simple JWT
- Database: SQLite (default for local development)

# Project Structure

```text
IQCorridors/
|-- backend/                 Django project and API
|   |-- api/                 App (models, routes, migrations)
|   |-- iq_corridor_backend/ Settings, URLs, WSGI/ASGI
|   |-- manage.py
|   |-- requirements.txt
|   `-- seed_data.py
|-- iq-corridor/             Next.js frontend
|   |-- src/
|   |-- public/
|   `-- package.json
|-- docker-compose.yml
|-- .env.example
`-- README.backend.md
```

# Prerequisites

- Node.js 20+ and npm
- Python 3.11+
- pip
- Docker and Docker Compose (optional)

# Local Setup

# 1. Clone the repository

```bash
git clone <your-repo-url>
cd IQCorridors
```

# 2. Backend setup

# Windows (PowerShell)

```powershell
cd backend
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

# macOS/Linux

```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

Backend URLs:

- App/API: `http://127.0.0.1:8000`
- API base: `http://127.0.0.1:8000/api/`
- Admin: `http://127.0.0.1:8000/admin/`

# 3. Frontend setup

Open a new terminal:

```bash
cd iq-corridor
npm install
npm run dev
```

Frontend URL: `http://localhost:3000`

# Environment Variables

# Backend

The backend loads environment variables from a `.env` file in `backend/`.

Example:

```env
SECRET_KEY=replace-me
DEBUG=True
ALLOWED_HOSTS=localhost,127.0.0.1

EMAIL_BACKEND=django.core.mail.backends.console.EmailBackend
DEFAULT_FROM_EMAIL=IQ Corridor <noreply@iqcorridor.com>

TWILIO_ACCOUNT_SID=
TWILIO_AUTH_TOKEN=
TWILIO_PHONE_NUMBER=
```

For local development, the default SQLite database works without extra database configuration. CORS is configured for `http://localhost:3000` and `http://127.0.0.1:3000`.

# Frontend

Create `iq-corridor/.env.local` if your frontend configuration requires it:

```env
NEXT_PUBLIC_API_BASE_URL=http://127.0.0.1:8000/api
```

# Common Commands

# Backend

Run from `backend/` with the virtual environment activated:

```bash
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
python manage.py collectstatic
```

Seed sample data:

```bash
python seed_data.py
python seed_state.py
```

# Frontend

Run from `iq-corridor/`:

```bash
npm run dev
npm run build
npm run start
npm run lint
```

# Docker (Local Development)

1. Create a `.env` file in the project root (you can copy `.env.example`).
2. Start the services:

```bash
docker compose up --build
```

Services:

- Frontend: `http://localhost:3000`
- Backend: `http://localhost:8000`

# Admin Panel

Create an admin user:

```bash
cd backend
python manage.py createsuperuser
```

Then sign in at `http://127.0.0.1:8000/admin/`.

# Troubleshooting

- If the frontend cannot reach the backend, confirm the backend is running on `127.0.0.1:8000` and the frontend on `localhost:3000`.
- If you see CORS errors, confirm the frontend URL is allowed in Django settings.
- If migrations fail, run `python manage.py migrate` from `backend/` with the virtual environment activated.
- If a port is already in use, run the app on a different port (for example `python manage.py runserver 8001` or `npm run dev -- -p 3001`).
