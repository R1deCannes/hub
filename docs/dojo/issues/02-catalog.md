# Feature 2 — SaaS catalog

**Level:** beginner · **Folder:** `src/features/catalog/` · **Shows on:** `/apps` and the `AppDetails` slot on `/apps/[id]`

## Friction
Nobody knows which tools the company pays for, so people buy a second one on a card.

## V1 for the dojo
A page lists every app of the catalog as cards. The app page shows who owns it and how many seats are free.

## Done if
- [ ] `/apps` shows every app: name, category, one-line description, a "Self-service" or "Approval" badge.
- [ ] I filter by category and search by name.
- [ ] Each card opens `/apps/[id]`.
- [ ] The `AppDetails` slot shows the owner, the seats used / total (or "unlimited"), and a link to the tool.
- [ ] A full app says "Full".

## Out of scope
Adding or editing apps, costs, logos.

## Start here
`/grill-with-docs` on this issue.
