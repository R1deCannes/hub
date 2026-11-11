# Participant guide

You build one feature of Hub in 3 hours. You type only in Claude Code.
Claude Code runs git, GitHub, the tests and the app for you.

**Before 24 November:** send your GitHub username to Jamil, so the facilitator can invite you.

## Before the dojo (20 minutes, at home)

You need a paid Claude plan (Pro minimum, Max is better), a free GitHub account,
and a laptop with Node.js 20+ and git (macOS, Linux, or Windows with WSL).

```sh
# 1. Claude Code, then log in with your Claude account
curl -fsSL https://claude.ai/install.sh | bash
claude

# 2. GitHub CLI (macOS: brew install gh), then log in
gh auth login

# 3. The engineering skills — choose Claude Code when asked
npx skills add mattpocock/skills

# 4. The product (accept the GitHub invitation first)
gh repo clone <owner>/hub && cd hub
npm install && npm run db:reset && npm run dev
```

Check: http://localhost:3000 says "Hello Alice". If not, message the facilitator.

## During the dojo — what you type

Start once: `cd hub && claude`. Your feature is GitHub issue `#N`.

| Time | Step | You type in Claude Code |
|---|---|---|
| 19:15 | Knowledge base | `/grill-with-docs` then `Grill me on issue #N.` Answer each question. |
| 19:35 | PRD | `/to-spec` — say yes to the test seams, or move them. |
| 19:50 | Design (optional) | `/prototype` then `Show me 3 UI variants for my feature.` |
| 20:00 | Implementation plan | `/to-tickets` — read each ticket title aloud. Too big? Ask it to cut again. |
| 20:10 | Implementation | `/implement-spec #<spec>` — answer its questions. Do not edit files yourself. |
| 21:15 | Test | `Start the app.` Check every "Done if" as Alice (employee), Diane (manager), Emile (admin). |
| 21:25 | Review | `/code-review main` then `Fix what the review found.` |
| 21:35 | Merge | `Rebase on main, run npm run check, push, wait for CI, and squash-merge my PR.` |
| 21:45 | Deploy and demo | Together, on the facilitator's screen. Open the public link on your phone. |

Low on Claude quota? `/implement #<spec>` instead of `/implement-spec`: one agent, one ticket at a time.

## Rules

1. Fictional data only. No client name, no real email, no secret in a prompt.
2. Only your folder: `src/features/<your feature>/`. Claude knows it from `CLAUDE.md`.
3. One branch, one pull request. Never a push to `main`.
4. Not sure? Plan mode (Shift+Tab): Claude shows the plan before it touches a file.
5. Done means you saw it work in the app, not that Claude said so.
6. The clock wins. Late? Drop the last ticket and demo what works.
