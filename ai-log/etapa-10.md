# Stage 10: AI log

## Tools
- Gemini

## Conversations
- [https://share.gemini.google/bDry5vMCF1hm]

## Key requests

### 1. Setting Up MariaDB in Docker & Relational Database Schema (`docker-compose.yml`, `database/schema.sql`)
- **Asked:** How to run MariaDB 11.4 in a Docker container with persistent volume storage, healthchecks, and an initial SQL schema adapted to the AutoService Manager domain (`users`, `categorii`, and `interventii` with foreign keys, `ENUM`, and `BOOLEAN`), while keeping credentials in `.env` files excluded from Git.
- **Got:** Complete configuration for `docker-compose.yml`, root and backend `.env.example` / `.env` templates, and `database/schema.sql` with `SET NAMES utf8mb4`, `ON DELETE CASCADE` on `user_id`, `ON DELETE SET NULL` on `categorie_id`, and seed data for vehicle categories (`BMW M-Performance`, `Seria 3 / 4 / 5`, `SUV & xDrive`) and the 7 initial automotive interventions.
- **Changed or rejected:** Stopped two older MariaDB containers (`mariadb-tw` and `database_mariadb`) that were occupying ports `3306` and `3307`, fixed a YAML list indentation issue in `docker-compose.yml`, and added `.env` to the root `.gitignore` so credentials stay off GitHub.

### 2. Connecting Express to MariaDB (`db.js`, `routes/interventii.js`, `routes/categorii.js`)
- **Asked:** How to replace the in-memory array in `backend/` with a `mysql2/promise` connection pool, verify database connectivity on startup, implement parameterized SQL queries (`?`) to prevent SQL injection, and join the `categorii` table so every intervention includes its category name.
- **Got:** `backend/src/db.js`, updated `backend/src/server.js` (`SELECT 1` startup check), `backend/src/routes/categorii.js` (`GET /categorii`), updated `backend/src/validation.js` (`categorie_id` validation), and rewritten `backend/src/routes/interventii.js` using `LEFT JOIN categorii` and `Boolean(row.completed)` mapping, plus handling `ER_NO_REFERENCED_ROW_2` as HTTP `400` in `app.js`.
- **Changed or rejected:** Rewrote `backend/.env` without a UTF-8 BOM (using `127.0.0.1` as `DB_HOST`) after PowerShell `Set-Content -Encoding UTF8` initially prevented `dotenv` from parsing the first variable cleanly.

### 3. Reusable Form & Full CRUD on the Detail Page (`TaskForm.jsx`, `InterventieDetaliuPage.jsx`)
- **Asked:** How to reuse `TaskForm.jsx` for both creating and editing interventions (including category selection and completion status) and add edit/delete functionality to `InterventieDetaliuPage.jsx` while keeping the existing AutoService Manager layout intact.
- **Got:** Added `fetchCategorii()` in `frontend/src/api.js`, refactored `TaskForm.jsx` to accept `initial`, `categorii`, `onSubmit`, `submitLabel`, `resetDupaSalvare`, and `arataStatus`, displayed category badges on `InterventieCard.jsx`, fetched interventions and categories in parallel via `Promise.all` in `InterventiiPage.jsx`, and updated `InterventieDetaliuPage.jsx` with inline edit mode (`PATCH`) and delete confirmation (`DELETE`).
- **Changed or rejected:** Updated `tw.json` with `"categories": "categorii"` and `"sample": { "serviceType": "Mechanics", "categorie_id": 1 }` to match the new relational schema.

## What I learned / what did not work
I learned how Docker Compose initializes a database from `/docker-entrypoint-initdb.d` only when the persistent volume (`db_data`) is empty, requiring `docker compose down -v` whenever `schema.sql` is modified. On the backend, using parameterized queries (`?`) ensures user inputs containing SQL statements are treated strictly as literal strings rather than executable commands, while `LEFT JOIN` preserves interventions without an assigned category (`categorie_id = NULL`). Finally, I encountered a Windows-specific issue where PowerShell's `Set-Content -Encoding UTF8` prepended a BOM character to `.env`, which broke database connection parameters until the file was rewritten in plain UTF-8.