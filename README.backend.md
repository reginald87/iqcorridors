Backend (Django)

Quick start (local):

1. Create virtualenv and install:

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r backend/requirements.txt
```

2. Run migrations and start:

```powershell
cd backend
python manage.py migrate
python manage.py runserver
```

Docker:

```powershell
docker build -t iqcorridor-backend -f backend/Dockerfile .
docker run -p 8000:8000 iqcorridor-backend
```
