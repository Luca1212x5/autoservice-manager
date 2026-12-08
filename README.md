# AutoService Manager
A simple web application to manage car repairs and service interventions for mechanics and car owners.

## Data model
| Field | Type | Notes |
| --- | --- | --- |
| Intervention | text | required, max 100 chars (e.g., Oil change VW Golf) |
| Completed | boolean | toggled from the list, default false |
| Service Type | fixed values | Mechanics, Electrical, Bodywork |
| Vehicle Category | relation | BMW M-Performance, Seria 3 / 4 / 5, SUV & xDrive |
| Mechanic | relation | the owner of the item (from week 11) |

## Sample data used across all stages:
1. Oil change VW Golf, active, Mechanics
2. Replace battery Ford Focus, done, Electrical
3. Paint front bumper BMW, active, Bodywork

## How to run
    cp .env.example .env
    cp backend/.env.example backend/.env
    docker compose up -d
    cd backend && npm install && npm run dev    # terminal 1, port 3001
    cd frontend && npm install && npm run dev   # terminal 2, port 5173

Then open `http://localhost:5173` in your browser.

## Status
- [x] Stage 1: static mockup
- [x] Stage 2: data logic in JavaScript
- [x] Stage 3: Vite and React project
- [x] Stage 4: components rendered from data
- [x] Stage 5: local state and events
- [x] Stage 6: data from a mock API
- [x] Stage 7: form and validation
- [x] Stage 8: routing and detail page
- [x] Stage 9: own backend with Express
- [x] Stage 10: MariaDB and full CRUD

---

## Stage 1: Static mockup

**Description:**
Initial HTML and CSS mockup of the application layout, featuring a dark theme, responsive grid/flexbox design, and form inputs.

**AI Usage:**
- **Tool:** Gemini
- **Used for:** Understanding project steps, structuring the data model, and code validation for HTML/CSS.
- **AI Log:** See [`ai-log/etapa-01.md`](ai-log/etapa-01.md)

### Stage 1 Checklist
| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S1-R1 | README: description, fields, sample data, how to run | https://github.com/Luca1212x5/autoservice-manager/blob/0ec7338989c686b8219a7b1645d767a7f3f7927e/README.md?plain=1#L4-L16 | read |
| S1-R2 | AI usage section | https://github.com/Luca1212x5/autoservice-manager/blob/0ec7338989c686b8219a7b1645d767a7f3f7927e/README.md?plain=1#L18-L26 | read |
| S1-R3 | AI log for stage 1 | https://github.com/Luca1212x5/autoservice-manager/blob/0ec7338989c686b8219a7b1645d767a7f3f7927e/ai-log/etapa-01.md | read |
| S1-R4 | header, form (text + select), 3 cards with own data | https://github.com/Luca1212x5/autoservice-manager/blob/0ec7338989c686b8219a7b1645d767a7f3f7927e/index.html#L10-L54 | open the page |
| S1-R5 | finished card looks different | https://github.com/Luca1212x5/autoservice-manager/blob/0ec7338989c686b8219a7b1645d767a7f3f7927e/style.css#L23-L25 | look at the card |
| S1-R6 | 2 columns on desktop, 1 under 700px | https://github.com/Luca1212x5/autoservice-manager/blob/0ec7338989c686b8219a7b1645d767a7f3f7927e/style.css#L29-L31 | resize < 700px |
| S1-R7 | visible focus, readable dark theme | https://github.com/Luca1212x5/autoservice-manager/blob/0ec7338989c686b8219a7b1645d767a7f3f7927e/style.css#L25-L35 | Tab; dark mode |
| S1-R8 | commit "Stage 1" pushed | https://github.com/Luca1212x5/autoservice-manager/commit/0ec7338989c686b8219a7b1645d767a7f3f7927e | commit history |

---

## Stage 2: Data logic

**Description:**
Plain JavaScript, no DOM. `interventii.js` holds the array and the functions that read and change it. Results are printed in the browser console (F12).

**AI Usage:**
- **Tool:** Gemini
- **Used for:** Understanding immutability, array methods (`map`, `filter`, `reduce`) to calculate unique IDs, and debugging HTML script loading issues.
- **AI Log:** See [`ai-log/etapa-02.md`](ai-log/etapa-02.md)

### Stage 2 Checklist
| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S2-R1 | JS file linked, logs on page load | https://github.com/Luca1212x5/autoservice-manager/blob/8d58d3cbd2833e9ef7c6b2cbea08c59d31bbadf7/index.html?plain=1#L62-L63 | open page, F12 |
| S2-R2 | 3+ items with id, name, state, tag | https://github.com/Luca1212x5/autoservice-manager/blob/8d58d3cbd2833e9ef7c6b2cbea08c59d31bbadf7/interventii.js#L4-L8 | read |
| S2-R3 | list, count, search, add, toggle, delete | https://github.com/Luca1212x5/autoservice-manager/blob/8d58d3cbd2833e9ef7c6b2cbea08c59d31bbadf7/interventii.js#L10-L42 | console output |
| S2-R4 | add rejects empty name and invalid tag | https://github.com/Luca1212x5/autoservice-manager/blob/8d58d3cbd2833e9ef7c6b2cbea08c59d31bbadf7/interventii.js#L35-L42 | last 2 console lines |
| S2-R5 | original array unchanged after add | https://github.com/Luca1212x5/autoservice-manager/blob/8d58d3cbd2833e9ef7c6b2cbea08c59d31bbadf7/interventii.js#L68-L70 | console line |
| S2-R6 | README Stage 2 section + AI log | https://github.com/Luca1212x5/autoservice-manager/blob/main/ai-log/etapa-02.md | read |
| S2-R7 | commit "Stage 2" pushed | https://github.com/Luca1212x5/autoservice-manager/commit/8d58d3cbd2833e9ef7c6b2cbea08c59d31bbadf7 | commit history |

---

## Stage 3: Vite and React project
The app now lives in frontend/, built with Vite. The data from stage 2 moved into the main component; the list is still printed raw.

### Stage 3 Checklist

| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S3-R1 | npm run dev starts without errors | https://github.com/Luca1212x5/autoservice-manager/blob/9c167bd207a814d9a8d3ced2360723df9f81a95c/frontend/package.json#L7 | npm install, npm run dev |
| S3-R2 | app name and counter computed from data | https://github.com/Luca1212x5/autoservice-manager/blob/9c167bd207a814d9a8d3ced2360723df9f81a95c/frontend/src/App.jsx#L10-L18 | edit data, save |
| S3-R3 | data from README, not from the example | https://github.com/Luca1212x5/autoservice-manager/blob/9c167bd207a814d9a8d3ced2360723df9f81a95c/frontend/src/App.jsx#L3-L8 | compare with README |
| S3-R4 | stage 1 styles reused | https://github.com/Luca1212x5/autoservice-manager/blob/9c167bd207a814d9a8d3ced2360723df9f81a95c/frontend/src/App.css#L1-L5 | look at the page |
| S3-R5 | node_modules ignored, build passes | https://github.com/Luca1212x5/autoservice-manager/blob/9c167bd207a814d9a8d3ced2360723df9f81a95c/frontend/.gitignore#L3 | npm run build |
| S3-R6 | README Stage 3 section + AI log | https://github.com/Luca1212x5/autoservice-manager/blob/9c167bd207a814d9a8d3ced2360723df9f81a95c/ai-log/etapa-03.md | read |
| S3-R7 | commit "Stage 3" pushed | https://github.com/Luca1212x5/autoservice-manager/commit/9c167bd207a814d9a8d3ced2360723df9f81a95c | commit history |

---

## Stage 4: Components
The list is rendered from the data, through two components:
- `InterventieList` receives the whole array and renders one card per item.
- `InterventieCard` receives a single item through props and displays it.

### Stage 4 Checklist

| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S4-R1 | 2+ components in src/components/ | https://github.com/Luca1212x5/autoservice-manager/tree/9c167bd207a814d9a8d3ced2360723df9f81a95c/frontend/src/components | open folder |
| S4-R2 | card receives data through props | https://github.com/Luca1212x5/autoservice-manager/blob/9c167bd207a814d9a8d3ced2360723df9f81a95c/frontend/src/components/InterventieCard.jsx#L10 | read |
| S4-R3 | map + key={id}, no console warnings | https://github.com/Luca1212x5/autoservice-manager/blob/9c167bd207a814d9a8d3ced2360723df9f81a95c/frontend/src/components/InterventieList.jsx#L12-L14 | F12, Console |
| S4-R4 | message for empty list | https://github.com/Luca1212x5/autoservice-manager/blob/9c167bd207a814d9a8d3ced2360723df9f81a95c/frontend/src/components/InterventieList.jsx#L5-L7 | set array to [] |
| S4-R5 | state changes the card look | https://github.com/Luca1212x5/autoservice-manager/blob/9c167bd207a814d9a8d3ced2360723df9f81a95c/frontend/src/components/InterventieCard.jsx#L12 | toggle a done flag |
| S4-R6 | README Stage 4 section + AI log | https://github.com/Luca1212x5/autoservice-manager/blob/9c167bd207a814d9a8d3ced2360723df9f81a95c/ai-log/etapa-04.md | read |
| S4-R7 | commit "Stage 4" pushed | https://github.com/Luca1212x5/autoservice-manager/commit/9c167bd207a814d9a8d3ced2360723df9f81a95c | commit history |

---

## Stage 5: local state and events
The list lives in React state. Checking and deleting work from the page, and the counters in the header follow automatically. A button in the header switches between light and dark mode. Changes are lost on refresh, which is what stage 6 and stage 10 fix.

### Stage 5 Checklist

| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S5-R1 | list kept in useState, in App | https://github.com/Luca1212x5/autoservice-manager/blob/576fb2a9959248e0ad2c6be56635ab23d58d6a2f/frontend/src/App.jsx#L15 | read |
| S5-R2 | toggling changes state and card look | https://github.com/Luca1212x5/autoservice-manager/blob/576fb2a9959248e0ad2c6be56635ab23d58d6a2f/frontend/src/components/InterventieCard.jsx#L10-L14 | click a checkbox |
| S5-R3 | delete removes the item | https://github.com/Luca1212x5/autoservice-manager/blob/576fb2a9959248e0ad2c6be56635ab23d58d6a2f/frontend/src/App.jsx#L24-L26 | click Delete |
| S5-R4 | header counter derived, not in state | https://github.com/Luca1212x5/autoservice-manager/blob/576fb2a9959248e0ad2c6be56635ab23d58d6a2f/frontend/src/App.jsx#L34 | toggle, watch header |
| S5-R5 | immutable updates (no push, splice, assignment) | https://github.com/Luca1212x5/autoservice-manager/blob/576fb2a9959248e0ad2c6be56635ab23d58d6a2f/frontend/src/App.jsx#L18-L26 | read |
| S5-R6 | light/dark toggle: state + data-theme on html | https://github.com/Luca1212x5/autoservice-manager/blob/576fb2a9959248e0ad2c6be56635ab23d58d6a2f/frontend/src/App.jsx#L28-L32 | click the button, both system themes |
| S5-R7 | no console warnings; README + AI log | https://github.com/Luca1212x5/autoservice-manager/blob/576fb2a9959248e0ad2c6be56635ab23d58d6a2f/ai-log/etapa-05.md | F12, Console |
| S5-R8 | commit "Stage 5" pushed | https://github.com/Luca1212x5/autoservice-manager/commit/576fb2a9959248e0ad2c6be56635ab23d58d6a2f | commit history |

---

## Stage 6: data from a mock API

**Description:**
The application's data is now served by a mock REST API using `json-server`. The React app fetches this data on load using `useEffect` and `fetch`. It handles and displays three states: loading, success (rendering the list), and error (network failure).

**AI Usage:**
- **Tool:** Gemini
- **Used for:** Structuring `db.json`, setting up the `api.js` fetch logic with `.env` variables, modifying React `useEffect` for async data loading, handling race conditions with the cleanup function, and adding loading/error UI styling.
- **AI Log:** See [`ai-log/etapa-06.md`](ai-log/etapa-06.md)

### Stage 6 Checklist

| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S6-R1 | npm run api starts, route shows JSON | https://github.com/Luca1212x5/autoservice-manager/blob/03e9c77b80ff117a641ed27c0f30e6b4ded21417/frontend/package.json#L7 | open localhost:3001/interventii |
| S6-R2 | data no longer in React code | https://github.com/Luca1212x5/autoservice-manager/blob/03e9c77b80ff117a641ed27c0f30e6b4ded21417/frontend/db.json | read |
| S6-R3 | loading message while waiting | https://github.com/Luca1212x5/autoservice-manager/blob/03e9c77b80ff117a641ed27c0f30e6b4ded21417/frontend/src/App.jsx#L268-L269 | --delay 4000 |
| S6-R4 | error message when API is down | https://github.com/Luca1212x5/autoservice-manager/blob/03e9c77b80ff117a641ed27c0f30e6b4ded21417/frontend/src/App.jsx#L271-L275 | stop npm run api, refresh |
| S6-R5 | fetch only in api.js, URL from env | https://github.com/Luca1212x5/autoservice-manager/blob/03e9c77b80ff117a641ed27c0f30e6b4ded21417/frontend/src/api.js#L3-L9 | search for fetch |
| S6-R6 | README Stage 6 section + AI log | https://github.com/Luca1212x5/autoservice-manager/blob/15c2e7384fa5439cfd0efca95921359dfda6ec3f/ai-log/etapa-06.md?plain=1 | read |
| S6-R7 | commit "Stage 6" pushed | https://github.com/Luca1212x5/autoservice-manager/commit/03e9c77b80ff117a641ed27c0f30e6b4ded21417 | commit history |

---

## Stage 7: form and validation

**Description:**
Interventions can be added directly from the page using a controlled form (`TaskForm`). The form validates user input (non-empty text, max 100 chars), displays inline error messages, and prevents double submissions. All CRUD operations (create via `POST`, toggle via `PATCH`, delete via `DELETE`) are synchronized with the mock API before updating the UI state, ensuring changes persist across page refreshes. Includes `tw.json` and `data-testid` attributes for automated grading.

**AI Usage:**
- **Tool:** Gemini
- **Used for:** Refactoring `api.js` with a shared `request` helper for full CRUD operations, creating the controlled `TaskForm.jsx` component with validation, integrating the inline form into the existing multi-slide layout, and configuring `tw.json` and `data-testid` attributes for automated verification.
- **AI Log:** See [`ai-log/etapa-07.md`](ai-log/etapa-07.md)

### Stage 7 Checklist

| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S7-R1 | controlled form: value + onChange on every field | https://github.com/Luca1212x5/autoservice-manager/blob/72c86f9215f48ba9890e165b9f51602d071dc89f/frontend/src/components/TaskForm.jsx#L47-L69 | read |
| S7-R2 | empty title shows an error, nothing is sent | https://github.com/Luca1212x5/autoservice-manager/blob/72c86f9215f48ba9890e165b9f51602d071dc89f/frontend/src/components/TaskForm.jsx#L17-L22 | submit empty, watch Network |
| S7-R3 | added item shows in the list and survives refresh | https://github.com/Luca1212x5/autoservice-manager/blob/72c86f9215f48ba9890e165b9f51602d071dc89f/frontend/src/App.jsx#L112-L115 | add, refresh |
| S7-R4 | toggle and delete survive refresh | https://github.com/Luca1212x5/autoservice-manager/blob/72c86f9215f48ba9890e165b9f51602d071dc89f/frontend/src/App.jsx#L118-L136 | toggle/delete, refresh |
| S7-R5 | button disabled while sending, form cleared only on success | https://github.com/Luca1212x5/autoservice-manager/blob/72c86f9215f48ba9890e165b9f51602d071dc89f/frontend/src/components/TaskForm.jsx#L33-L42 | --delay 3000; stop API and submit |
| S7-R6 | tw.json and the data-testid attributes from table 7.3 | https://github.com/Luca1212x5/autoservice-manager/blob/72c86f9215f48ba9890e165b9f51602d071dc89f/tw.json | querySelectorAll in the console |
| S7-R7 | README Stage 7 section + AI log | https://github.com/Luca1212x5/autoservice-manager/blob/72c86f9215f48ba9890e165b9f51602d071dc89f/ai-log/etapa-07.md?plain=1 | read |
| S7-R8 | commit "Stage 7" pushed | https://github.com/Luca1212x5/autoservice-manager/commit/72c86f9215f48ba9890e165b9f51602d071dc89f | commit history |

---

## Stage 8: routing and detail page

**Description:**
Three main pages behind React Router: the list and service catalog (`/`), a detail page at `/interventii/:id`, and an about/services showcase page (`/despre`), plus a 404 fallback page (`*`). Component styles moved to CSS Modules (`*.module.css`), leaving only shared variables and utility classes in `index.css`.

**AI Usage:**
- **Tool:** Gemini
- **Used for:** Setting up React Router (`BrowserRouter`, `Layout` with `NavLink` and `Outlet`), migrating global CSS into component-scoped CSS Modules, implementing `fetchInterventie(id)` and the detail/404 pages, and adding Stage 8 `data-testid` attributes.
- **AI Log:** See [`ai-log/etapa-08.md`](ai-log/etapa-08.md)

### Stage 8 Checklist

| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S8-R1 | header navigation changes page without reload | https://github.com/Luca1212x5/autoservice-manager/blob/50c8210251bf404aaa330fc4db505b33b622ab50/frontend/src/components/Layout.jsx#L47-L54 | click links, watch Network |
| S8-R2 | click on an item opens its detail page | https://github.com/Luca1212x5/autoservice-manager/blob/50c8210251bf404aaa330fc4db505b33b622ab50/frontend/src/components/InterventieCard.jsx#L19-L25 | click a title |
| S8-R3 | refresh on the detail URL works; missing id shows an error | https://github.com/Luca1212x5/autoservice-manager/blob/50c8210251bf404aaa330fc4db505b33b622ab50/frontend/src/pages/InterventieDetaliuPage.jsx#L13-L55 | refresh /interventii/1, open /interventii/999 |
| S8-R4 | unknown URL shows the app 404 page | https://github.com/Luca1212x5/autoservice-manager/blob/50c8210251bf404aaa330fc4db505b33b622ab50/frontend/src/App.jsx#L14 | open /ceva |
| S8-R5 | each component has its .module.css; index.css only shared styles | https://github.com/Luca1212x5/autoservice-manager/tree/50c8210251bf404aaa330fc4db505b33b622ab50/frontend/src/components | read |
| S8-R6 | data-testid attributes from tables 7.3 and 8.2; detail route /<resource>/:id | https://github.com/Luca1212x5/autoservice-manager/blob/50c8210251bf404aaa330fc4db505b33b622ab50/frontend/src/pages/InterventieDetaliuPage.jsx#L59-L65 | querySelector in the console |
| S8-R7 | README Stage 8 section + AI log | https://github.com/Luca1212x5/autoservice-manager/blob/50c8210251bf404aaa330fc4db505b33b622ab50/ai-log/etapa-08.md?plain=1 | read |
| S8-R8 | commit "Stage 8" pushed | https://github.com/Luca1212x5/autoservice-manager/commit/50c8210251bf404aaa330fc4db505b33b622ab50 | commit history |

---

## Stage 9: own backend with Express

**Description:**
`json-server` is gone. The API is now a custom Node.js + Express server in `backend/`, featuring full REST routes (`/interventii`), server-side validation with a field whitelist, proper HTTP status codes (`200`, `201`, `204`, `400`, `404`), centralized error handling, and CORS configuration. Data is kept in memory and resets on server restart (to be migrated to MariaDB in Stage 10).

**AI Usage:**
- **Tool:** Gemini
- **Used for:** Building the Express backend structure (`app.js`, `server.js`, `routes/interventii.js`, `validation.js`), configuring CORS and server-side validation, updating `frontend/src/api.js` to read `body.error`, and removing `json-server` and `db.json`.
- **AI Log:** See [`ai-log/etapa-09.md`](ai-log/etapa-09.md)

### Stage 9 Checklist

| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S9-R1 | npm run dev in backend/ starts the API on 3001 | https://github.com/Luca1212x5/autoservice-manager/blob/a3668823e6cb792580f64f5fb970195dd183348b/backend/src/server.js#L1-L7 | run it, open /health |
| S9-R2 | all five routes answer with the right codes | https://github.com/Luca1212x5/autoservice-manager/blob/a3668823e6cb792580f64f5fb970195dd183348b/backend/src/routes/interventii.js#L69-L115 | curl commands from README |
| S9-R3 | invalid data returns 400 with a clear message | https://github.com/Luca1212x5/autoservice-manager/blob/a3668823e6cb792580f64f5fb970195dd183348b/backend/src/validation.js#L5-L38 | POST with empty title |
| S9-R4 | React app works with json-server removed | https://github.com/Luca1212x5/autoservice-manager/blob/a3668823e6cb792580f64f5fb970195dd183348b/frontend/src/api.js#L12-L16 | stop everything but backend |
| S9-R5 | no CORS errors in the browser console | https://github.com/Luca1212x5/autoservice-manager/blob/a3668823e6cb792580f64f5fb970195dd183348b/backend/src/app.js#L7 | open console |
| S9-R6 | README Stage 9 section + AI log | https://github.com/Luca1212x5/autoservice-manager/blob/a3668823e6cb792580f64f5fb970195dd183348b/ai-log/etapa-09.md?plain=1 | read |
| S9-R7 | commit "Stage 9" pushed | https://github.com/Luca1212x5/autoservice-manager/commit/a3668823e6cb792580f64f5fb970195dd183348b | commit history |

---

## Stage 10: MariaDB and full CRUD

**Description:**
MariaDB runs in Docker (`mariadb:11.4`). Data lives in three relational tables (`users`, `categorii`, `interventii`), with primary and foreign keys (`ON DELETE CASCADE`, `ON DELETE SET NULL`), parameterized SQL queries (`?`), and a `LEFT JOIN` that brings the vehicle category name with every intervention. Editing (`PATCH`) and deleting (`DELETE`) are supported directly on the detail page via a reusable form (`TaskForm`).

    cp .env.example .env
    cp backend/.env.example backend/.env
    docker compose up -d

**AI Usage:**
- **Tool:** Gemini
- **Used for:** Configuring `docker-compose.yml` and the relational schema in `database/schema.sql`, setting up the `mysql2/promise` connection pool (`db.js`), rewriting backend routes with parameterized SQL and `LEFT JOIN`, adding `GET /categorii`, and refactoring `TaskForm.jsx` and `InterventieDetaliuPage.jsx` for full CRUD.
- **AI Log:** See [`ai-log/etapa-10.md`](ai-log/etapa-10.md)

### Stage 10 Checklist

| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S10-R1 | three tables with primary and foreign keys | https://github.com/Luca1212x5/autoservice-manager/blob/de5204fbce5659a0ff74a9815ad6edf43b17dfb2/database/schema.sql#L14-L41 | read |
| S10-R2 | data survives server and container restart | https://github.com/Luca1212x5/autoservice-manager/blob/de5204fbce5659a0ff74a9815ad6edf43b17dfb2/docker-compose.yml#L18-L29 | restart, refresh |
| S10-R3 | list shows the category name via JOIN | https://github.com/Luca1212x5/autoservice-manager/blob/de5204fbce5659a0ff74a9815ad6edf43b17dfb2/backend/src/routes/interventii.js#L10-L15 | open the list |
| S10-R4 | add, edit, toggle, delete from the UI | https://github.com/Luca1212x5/autoservice-manager/blob/de5204fbce5659a0ff74a9815ad6edf43b17dfb2/frontend/src/pages/InterventieDetaliuPage.jsx#L43-L148 | try each |
| S10-R5 | no SQL built from client values | https://github.com/Luca1212x5/autoservice-manager/blob/de5204fbce5659a0ff74a9815ad6edf43b17dfb2/backend/src/routes/interventii.js#L45-L106 | search for `${` in queries |
| S10-R6 | .env not on GitHub, app user is not root | https://github.com/Luca1212x5/autoservice-manager/blob/de5204fbce5659a0ff74a9815ad6edf43b17dfb2/.gitignore | repo file list |
| S10-R7 | compose up starts the DB, down -v resets it | https://github.com/Luca1212x5/autoservice-manager/blob/de5204fbce5659a0ff74a9815ad6edf43b17dfb2/docker-compose.yml#L1-L29 | run both |
| S10-R8 | README Stage 10 section + AI log | https://github.com/Luca1212x5/autoservice-manager/blob/de5204fbce5659a0ff74a9815ad6edf43b17dfb2/ai-log/etapa-10.md?plain=1 | read |
| S10-R9 | commit "Stage 10" pushed | https://github.com/Luca1212x5/autoservice-manager/commit/de5204fbce5659a0ff74a9815ad6edf43b17dfb2 | commit history |