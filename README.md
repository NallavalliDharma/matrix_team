# Team Matrix

A simple **contact manager** web app — add contacts (name, email, phone), store them in MySQL, and search the list.

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | HTML, CSS, JavaScript, React (Vite) |
| Backend | FastAPI (Python) |
| Database | MySQL 8 |

## Features

- Add new contacts (name, email, phone)
- Edit and delete contacts
- Search contacts by name, email, or phone
- Data persisted in MySQL

## Quick Start

### 1. Start MySQL

```bash
docker compose up -d
```

### 2. Backend

```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
copy .env.example .env
uvicorn app.main:app --reload --port 8000
```

### 3. Frontend

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/contacts?search=` | List/search contacts |
| POST | `/api/contacts` | Add contact |
| PUT | `/api/contacts/{id}` | Update contact |
| DELETE | `/api/contacts/{id}` | Delete contact |

## Deliverables

See the `docs/` folder for team architecture, roles, and GitHub/Jira collaboration details.
