# Recreate Prompt

This file documents the original prompt used to generate this project.
See the full spec in the conversation that created this repository.

## Quick Summary

- **Backend:** ASP.NET Core Web API, EF Core + SQLite, FluentValidation, Swashbuckle
- **Frontend:** React 18+ / TypeScript / Vite, TanStack Query v5, React Hook Form, Tailwind CSS v4
- **Tests:** xUnit + EF InMemory (backend), Vitest + RTL + happy-dom (frontend)
- **Architecture:** Thin controllers, all business logic in `TodoService`, single modal instance, per-item mutation state, enums as strings
