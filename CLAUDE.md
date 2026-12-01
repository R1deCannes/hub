# Hub

Hub is the employee portal of Nova Conseil, a fictional consulting firm: sign in once (SSO),
find the SaaS apps, ask for access, take vacations, and let admins manage it all.
It is the shared product of a 3-hour dojo: 9 people, 1 repo, 1 feature each.

## The AI setup of this repo

Everything an agent needs is in the repo, so a fresh clone works the same in the terminal,
the desktop app and claude.ai/code. Nothing to install besides Node.js, git and `gh`.

| Path | What it gives the agent |
|---|---|
| `CLAUDE.md` | these rules |
| `CONTEXT.md`, `docs/adr/` | the words and the decisions of Hub |
| `docs/ui.md` | the UI rules, the page patterns and the "done" checklist for every screen |
| `docs/agents/` | how to use GitHub Issues and the triage labels |
| `.claude/skills/` | the method: `/grill-with-docs` → `/to-spec` → `/prototype` → `/to-tickets` → `/implement-spec` (see its README) |
| `.claude/commands/dojo-start.md` | `/dojo-start <issue>`: reads your issue, makes your branch, starts the interview |
| `.claude/commands/dojo-wrapup.md` | `/dojo-wrapup`: at 21:35, writes your prompts into your PR for the AI jury |
| `.claude/commands/dojo-jury.md` | `/dojo-jury`: facilitator only, at 21:50, gives the trophies from GitHub |
| `.claude/settings.json` | the safe commands run without a prompt; a push to `main` and edits to frozen files are refused |

The facilitator changes a frozen file outside a participant session (ADR-0002).

## Commands

```sh
npm install          # also generates the Prisma client
npm run db:reset     # rebuild prisma/dev.db and load the fictional seed
npm run dev          # http://localhost:3000
npm run check        # typecheck + lint + tests: run it before every push
npm run share        # free temporary public URL (Cloudflare quick tunnel)
```

## Rules for every session in this repo

- **Stay in your feature folder.** A feature owns `src/features/<feature>/` and nothing else.
  Everything outside is FROZEN: `prisma/schema.prisma`, `prisma/seed.ts`, `src/app/`, `src/lib/`,
  `src/components/`, `src/middleware.ts`. Need a change there? Stop and ask the facilitator (ADR-0002).
- **Keep the slot names and props.** Shared pages import `AccountMenu`, `AppDetails`,
  `RequestAccess`, `MyAppsWidget`, `LeaveSummary`, `WhoIsOff` and each feature's default `Page`.
  Replace the body, not the signature.
- **The seam is `src/features/<feature>/index.ts`.** Put the server logic there as plain async
  functions that take the actor explicitly (`{ id, role }`) and, when time matters, `today`.
  Never read cookies or `new Date()` inside the seam. Pages and server actions call
  `getCurrentUser()` from `@/lib/session` and pass it in.
  Test the seam in `src/features/<feature>/<feature>.test.ts` with the helpers in `src/test/db.ts`
  (`resetDb`, `employee`, `otherEmployee`, `manager`, `admin`, `DOJO_DAY`).
- **Shared rules live in `src/lib/`:** roles (`isAdmin`, `isManager`, `requireAdmin`),
  catalog words (`CATEGORIES`), leave rules (`LEAVE_KINDS`, `toDay`, `countWorkingDays`, `covers`).
  Use them. Do not write a second version.
- **Words:** use the terms of `CONTEXT.md` in code, UI and tickets.
- **UI:** follow `docs/ui.md` on every screen, prototypes included: its 10 rules, the pattern of
  your kind of page, and its "done" checklist. Tailwind and the shadcn/ui components in
  `src/components/ui/` only. Add a new shadcn component with `npx shadcn@latest add <name>` only if
  your feature needs it, and say so in the PR.
- **Data is fictional.** The seed people carry the first names of the dojo participants (first name +
  initial) and nothing else that is real. Never add a real surname, email, client or secret in code, seed or issue.
- **Git:** one feature = one branch = one pull request into `main`. Never push to `main`.
  Run `npm run check` before you push. Rebase on `main` before merge.
- **Done** means `npm run check` is green AND each "Done if" was seen working in the running app,
  with the dev user picker: as an employee (Alice), a manager (Maria) and an admin (Jamil).

## Agent skills

### Issue tracker

Issues, specs and tickets live in this repo's GitHub Issues, through the `gh` CLI. See `docs/agents/issue-tracker.md`.

### Triage labels

The five default labels (`needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`). See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: `CONTEXT.md` and `docs/adr/` at the root. See `docs/agents/domain.md`.
