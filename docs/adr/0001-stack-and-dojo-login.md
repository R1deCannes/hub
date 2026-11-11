# 0001 — Stack, and a dojo login until SSO lands

Status: accepted (facilitator, before the dojo)

## Decision

- Next.js App Router, TypeScript, Tailwind CSS, shadcn/ui.
- Prisma with SQLite (`prisma/dev.db`): no database server to install.
- Vitest for tests, at the seam of each feature.
- Until feature 1 (SSO) is merged, a **dev user picker** in the header chooses one of the
  6 seeded people and stores the id in a cookie. Roles are real (employee, manager, admin).
- `src/lib/session.ts` asks feature 1 first (`sessionUserId()`): a user id, `null` (nobody
  signed in: go to `/login`) or `undefined` (SSO not built: use the picker).

## Why

8 people must run the app on their laptop in less than 10 minutes, with no account other than
Claude and GitHub. The 7 other features must work and be testable while SSO is still a
placeholder, so no feature waits for another.
