# Team Architecture

## Overview

Team Matrix is a **contact management web app** with a three-tier architecture.

```
┌─────────────────────────────────────────────┐
│           React Frontend (Port 5173)         │
│   Add form | Searchable contact list         │
└────────────────────┬────────────────────────┘
                     │ REST API (JSON)
┌────────────────────▼────────────────────────┐
│          FastAPI Backend (Port 8000)          │
│   /api/contacts — CRUD + search               │
└────────────────────┬────────────────────────┘
                     │ SQL
┌────────────────────▼────────────────────────┐
│            MySQL 8 (Port 3306)               │
│              contacts table                  │
└─────────────────────────────────────────────┘
```

## Database Table

**contacts**

| Column | Type | Description |
|--------|------|-------------|
| id | INT | Primary key |
| name | VARCHAR(120) | Contact name |
| email | VARCHAR(180) | Email address |
| phone | VARCHAR(30) | Phone number |
| created_at | DATETIME | Created timestamp |

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/contacts?search=` | List/search contacts |
| POST | `/api/contacts` | Add contact |
| PUT | `/api/contacts/{id}` | Update contact |
| DELETE | `/api/contacts/{id}` | Delete contact |
| GET | `/api/health` | Health check |

## Agile Team Structure

See `ROLES.md` for Product Owner, Scrum Master, Dev Team, and Tester responsibilities.
