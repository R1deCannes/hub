# 0005 — The live app runs on Railway, with SQLite on a persistent volume

Status: accepted (facilitator, 1 December 2026). Replaces the hosting part of ADR-0003.

## Decision

`main` deploys to Railway on every merge. The Next.js app runs as one service, and its SQLite
database is a file on a Railway volume (`DATABASE_URL=file:/data/hub.db`). The production start
pushes the frozen schema and loads the fictional seed only when the database is empty.

## Why

Hub must be a real app that people use, not a laptop demo. Railway runs the app as it is: the
same SQLite schema, no driver change, no build adapter. The volume keeps the data across deploys.
Most participants work in Claude Code in the browser, where `localhost` does not exist, so the
live URL is where they see their feature work.

## No CI

The repo runs no GitHub Actions. Each participant runs `npm run check` in their Claude session
before the merge, and `main` only takes changes through a pull request. Railway deploys `main` on
every push, so a merge is a release.

## Considered

- Cloudflare Workers + D1: a free tier and a URL per PR, but Prisma needs the D1 adapter and the
  build needs the OpenNext adapter. Too much change to land safely before the dojo.
- Vercel + Postgres: moves the frozen schema to another database.
- The Cloudflare quick tunnel (ADR-0003): stays as the fallback when Railway is down.

## Cost

Railway has no permanent free plan: a trial credit, then a small monthly bill. See
https://railway.com/pricing.
