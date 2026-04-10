# ToDo MVP

A full-stack task management app built with ASP.NET Core Web API and React.

## Tech Stack

- **Backend:** ASP.NET Core Web API (.NET 10), EF Core + SQLite, FluentValidation, Swagger
- **Frontend:** React 19 with TypeScript, Vite, TanStack Query v5, React Hook Form, Tailwind CSS v4
- **Tests:** xUnit (backend), Vitest + React Testing Library (frontend)

## Running the App

### Backend

```bash
cd ToDo.API
dotnet run
# API: http://localhost:5145
# Swagger: http://localhost:5145/swagger
```

Migrations are applied automatically on startup — no manual setup required. A `todos.db` file will be created in `ToDo.API/`.

### Frontend

```bash
cd todo-client
npm install
npm run dev
# http://localhost:5173
```

### Backend Tests

```bash
cd ToDo.Tests
dotnet test
```

### Frontend Tests

```bash
cd todo-client
npx vitest run
```

---

## Architecture & Design Decisions

**Service layer pattern**
Controllers are intentionally thin — they validate input, call the service, and return an HTTP result. All business logic lives in `TodoService`, which makes it testable without the web stack (the xUnit tests never spin up a controller).

**DTOs over entities**
EF entities are never returned from the API. Every response maps through `TodoResponseDto`, which keeps the API contract stable even if the data model changes.

**SQLite with EF migrations**
Chosen over EF in-memory so the database persists across restarts and the schema is reproducible. Running `dotnet run` auto-applies migrations and creates `todos.db` — reviewers don't need to run any setup commands manually.

**FluentValidation + global error middleware**
Validation lives in dedicated validator classes rather than in controllers. The global middleware catches `ValidationException`, `KeyNotFoundException`, and unhandled exceptions, and always returns the same `{ status, message, errors[] }` shape so the frontend has one predictable error contract.

---

## Trade-offs & Assumptions

- **No authentication.** Tasks are not scoped to a user. Adding auth (e.g. ASP.NET Identity + JWT) would be the first production step.
- **No pagination.** The list fetches all tasks. For a real app this becomes a query param (`?page=1&pageSize=25`).
- **Due dates are date-only on the frontend.** The picker sends a date string; the API stores it as UTC midnight. This is fine for a task manager but would need rethinking for time-sensitive scheduling.
- **Soft delete not implemented.** Deletes are permanent. A `DeletedAt` column would allow undo/recovery.

---

## What I'd Add Next

- **User accounts & auth** — JWT-based authentication so tasks are per-user
- **Pagination & search** — query params on `GET /api/todos` for scale
- **Sorting** — by due date, creation date, or title
- **Drag-to-reorder** — manual ordering with a `SortOrder` column
- **Recurring tasks** — a `RecurrenceRule` field and a background job to regenerate tasks
- **CI pipeline** — GitHub Actions running `dotnet test` and `vitest run` on every push
