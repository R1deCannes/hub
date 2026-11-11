# 0004 — SSO against a fictional identity provider inside the app

Status: accepted (facilitator, before the dojo)

## Decision

Feature 1 builds the SSO flow against **Nova ID**, a fictional identity provider that lives at
`/sso/authorize` in the same app: it plays the company directory, and it signs a person in
without a password. The flow has the shape of OpenID Connect (authorization code):
`/login` → `/sso/authorize?state=…` → `/sso/callback?code=…&state=…` → session cookie, signed
with `SESSION_SECRET` → `/logout`.

## Why

A real provider (Microsoft Entra ID, Google, GitHub) needs a web console to register the app, a
client secret per person, and a public callback URL. The dojo is terminal-only and 3 hours long.
The fictional provider keeps the same moving parts (state, one-time code, signed session, route
guard), so the product decisions stay real.

## Consequences

- Swapping Nova ID for a real provider after the dojo changes `src/features/sso/` only.
- `.env` holds a dojo-only `SESSION_SECRET`. A real deploy must set a real one.
