## Destination

Hub V1, live at 22:00 on 24 November 2026: one product on `main`, every consultant's feature
merged and working, deployed together on a temporary public URL that the whole room opens.

## Notes

- Fictional company (Nova Conseil), fictional people. Claude Code and GitHub only, from the terminal.
- Every session reads `CLAUDE.md`, `CONTEXT.md` and `docs/adr/` first.
- The flow, in order: knowledge base `/grill-with-docs` → PRD `/to-spec` → design `/prototype`
  (optional) → implementation plan `/to-tickets` → implementation `/implement-spec` (or `/implement`)
  → review `/code-review`.

## Decisions so far

- Stack, and a dojo login until SSO lands — ADR-0001.
- Frozen schema, one folder per feature — ADR-0002.
- Temporary free hosting with a Cloudflare quick tunnel — ADR-0003.
- SSO against a fictional identity provider inside the app — ADR-0004.
- Vocabulary (access, seat, leave, holiday, balance…) — CONTEXT.md.

## Fog

- Can a manager see the pending leave of another team (features 7 and 8)?
- Does revoking an access on a full app approve the oldest waiting request (features 5 and 4)?
