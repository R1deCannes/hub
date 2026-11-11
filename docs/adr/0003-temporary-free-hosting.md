# 0003 — Temporary free hosting: Cloudflare quick tunnel

Status: accepted (facilitator, before the dojo)

## Decision

The demo runs `main` on the facilitator's laptop and shares it with `npm run share`.
That command starts a Cloudflare quick tunnel: a free public `https://*.trycloudflare.com`
URL, no account, no card, no web console. The URL dies when the command stops.

A consultant can do the same with their own branch, to show their work before the merge.

## Why

The dojo uses Claude Code and GitHub only, from the terminal. Every hosted option needs an
account or a web console, and SQLite needs a writable disk, which serverless hosts do not give.

## After the dojo

To keep Hub online for some days: a free Render web service with SQLite on its temporary
disk (the seed reloads on each deploy, which suits a demo), or Vercel with a free Neon
Postgres database for a long-lived version.
