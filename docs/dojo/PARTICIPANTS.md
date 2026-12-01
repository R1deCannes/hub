# Participant guide

You build one feature of Hub in 3 hours. You type only in Claude Code.
Claude Code runs git, GitHub, the tests and the app for you.

**Before the session:** send your GitHub username to Jamil, so the facilitator can invite you.

## Before the dojo

You need a paid Claude plan with Claude Code, and a free GitHub account. Accept the GitHub
invitation to the repo. Then pick one way to work:

**In the browser (nothing to install).** Open [claude.ai/code](https://claude.ai/code), connect
your GitHub account, and select the `hub` repo. The skills come with the repo. You cannot open
`localhost` from the browser: you check your feature on the live Railway URL once it is merged,
or ask Claude to run the tests and describe what the page shows.
[How it works](https://code.claude.com/docs/en/claude-code-on-the-web).

**On your laptop (Claude Desktop or the terminal).** You need Node.js 20+ and git.

```sh
# 1. Claude Code, then log in with your Claude account
curl -fsSL https://claude.ai/install.sh | bash
claude

# 2. GitHub CLI (macOS: brew install gh), then log in
gh auth login

# 3. The product (accept the GitHub invitation first)
gh repo clone <owner>/hub && cd hub
npm install && npm run db:reset && npm run dev
```

Check: http://localhost:3000 says "Hello Alice". If not, message the facilitator.

## Who builds what (drawn at random)

| Feature | Issue | Name | Owner | GitHub |
|---|---|---|---|---|
| 1 | #2 | Single sign-on with Nova ID | Axel L. | `axelarese` |
| 2 | #3 | SaaS catalog | Aliénor G. | `AlienorGies` |
| 3 | #4 | My apps launchpad | Sergio P. | `adripru77-wq` |
| 4 | #5 | Access requests | Erwan C. | `R1deCannes` |
| 5 | #6 | Manage access | Beatriz P. | `BeaPucheWork` |
| 6 | #7 | My vacations | Victoria C. | `vcpdvl` |
| 7 | #8 | Team calendar | Alice B. | `balice698` |
| 8 | #9 | Vacations admin | Agathe Z. | `Agathe-eXalt` |
| 9 | #10 | Admin dashboard | Maria A. | `maria-thm` |

Start with `/dojo-start <issue>`, for example `/dojo-start 2`.

## During the dojo — what you type

Start once: a new session on the `hub` repo (browser), or `cd hub && claude` (laptop). Your feature is GitHub issue `#N`.

| Time | Step | You type in Claude Code |
|---|---|---|
| 19:30 | Knowledge base | `/dojo-start N` (N = your issue). It makes your branch and starts `/grill-with-docs`. Answer each question. |
| 19:50 | PRD | `/to-spec` — say yes to the test seams, or move them. |
| 20:00 | Design (optional) | `/prototype` then `Show me 3 UI variants for my feature.` |
| 20:05 | Implementation plan | `/to-tickets` — read each ticket title aloud. Too big? Ask it to cut again. |
| 20:15 | Implementation | `/implement-spec #<spec>` — answer its questions. Do not edit files yourself. |
| 21:15 | Test | `Start the app.` Check every "Done if" as Alice (employee), Maria (manager), Jamil (admin). |
| 21:25 | Review | `/code-review main` then `Fix what the review found.` |
| 21:35 | Merge | `Rebase on main, run npm run check, push, and squash-merge my PR.` Then `/dojo-wrapup`: your prompts go to your PR for the AI jury. |
| 21:40 | Deploy | Together, on the facilitator's screen. Open the public link on your phone. |
| 21:45 | Demo | 1 minute each, on the live app. The room votes for the best demo by hand. |
| 21:55 | Trophies and feedback | The AI jury gives 5 trophies from GitHub and your session files. Then the feedback on the dojo page. |

Low on Claude quota? `/implement #<spec>` instead of `/implement-spec`: one agent, one ticket at a time.

## Rules

1. Fictional data only. No client name, no real email, no secret in a prompt.
2. Only your folder: `src/features/<your feature>/`. Claude knows it from `CLAUDE.md`.
3. One branch, one pull request. Never a push to `main`.
4. Not sure? Plan mode (Shift+Tab): Claude shows the plan before it touches a file.
5. Done means you saw it work in the app, not that Claude said so.
6. The clock wins. Late? Drop the last ticket and demo what works.
