# SmartRent Fruit List - Full Stack Challenge

A full-stack application that serves a fruit list from a backend API with filtering support, displayed in a styled React frontend.

## Tech Stack

- **Backend:** Node.js, Express, SQLite (better-sqlite3)
- **Frontend:** React (Vite), TailwindCSS, React Router
- **Testing:** Jest, Supertest

## How to Run

### Backend

```bash
cd backend
npm install
npm start
```

Server starts at `http://localhost:5000`

### Frontend

```bash
cd frontend
npm install
npm run dev
```

App starts at `http://localhost:5173`

### Run Tests

```bash
cd backend
npm test
```

## API Documentation

### `GET /fruit`

Returns the list of fruits. Supports query string filters:

| Parameter   | Type    | Description                         | Example              |
|-------------|---------|-------------------------------------|----------------------|
| `color`     | string  | Filter by color (case-insensitive)  | `?color=red`         |
| `in_season` | boolean | Filter by season status             | `?in_season=true`    |
| `name`      | string  | Partial name search (case-insensitive) | `?name=app`       |

All filters can be combined:

```
GET /fruit?color=red&in_season=true&name=che
```

### Response

```json
[
  {
    "id": 1,
    "name": "Apple",
    "color": "red",
    "in_season": true
  }
]
```

## Thought Process / Approach

### Architecture Decisions

1. **SQLite over JSON file reads:** Instead of reading `fruitList.json` on every request, the data is loaded into SQLite on startup. This gives us proper SQL filtering (LIKE, WHERE clauses) instead of JavaScript array filtering, and would scale better with larger datasets.

2. **Query string filtering via SQL:** Filters are built as parameterized SQL WHERE clauses. This is more efficient than fetching all data and filtering in JavaScript, and prevents SQL injection via parameterized queries.

3. **URL-based filters (useSearchParams):** Filters are stored in the URL query string, not just component state. This means:
   - URLs are shareable (send someone `?color=red` and they see red fruits)
   - Browser back/forward works with filters
   - Page refresh preserves filters

4. **Separation of concerns:** Backend has clear separation — `db.js` handles database, `routes/fruit.routes.js` handles HTTP, `index.js` wires it together. Frontend separates API calls (`fruitApi.js`), filter UI (`Filters.jsx`), and display (`FruitList/FruitCard`).

### Trade-offs

- **SQLite vs PostgreSQL:** SQLite was chosen for zero-config setup (no database server needed). For production with multiple server instances, PostgreSQL would be the right choice.
- **No pagination:** With only 15 fruits, pagination adds complexity without value. For larger datasets, I'd add `?page=1&limit=10` support.
- **Server-side filtering vs client-side:** Chose server-side filtering because it's the requirement and scales better. For a small static list, client-side filtering would be simpler.

## AI Usage Disclosure

- **Tool:** Claude (Anthropic), Opus model
- **Usage:** AI assisted with project scaffolding, boilerplate generation, and TailwindCSS styling. All code was reviewed, understood, and can be explained by the developer.
- **Core logic:** SQL query building, filter-to-URL-param syncing, and test cases were developer-directed decisions.
