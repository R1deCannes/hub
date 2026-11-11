# 0002 — The schema and the shared files are frozen; each feature owns one folder

Status: accepted (facilitator, before the dojo)

## Decision

- `prisma/schema.prisma` holds every table that the 8 features need, and it does not change
  during the dojo.
- Each feature owns exactly `src/features/<feature>/`. Shared pages already import the
  feature's page or slot component, which shows "coming soon" until the feature replaces it.
- Everything else (`src/app/`, `src/lib/`, `src/components/`) is frozen.

## Why

8 branches merge into `main` in less than one hour. A shared file is where 8 branches collide.
With one folder each, the pull requests do not touch the same lines, and the merge order does
not matter.

## Consequences

- A feature that needs a new column asks the facilitator, who changes the schema on `main`
  and writes ADR-0004 or later. Everybody then rebases.
