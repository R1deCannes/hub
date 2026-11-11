# Facilitator guide

## Before (about 15 minutes, once the GitHub usernames are in — deadline 23 November)

1. `gh auth login`, then from this folder:
   `scripts/dojo-setup.sh <owner>/hub <github-user-1> … <github-user-8>`
   It creates the repo, the labels, the wayfinder map, the 9 feature issues,
   invites the consultants and protects `main`.
2. Assign one feature per person, by level:
   `gh issue edit <n> --repo <owner>/hub --add-assignee <github-user>`
   Beginner: 2, 3 (and 9). Intermediate: 4, 5, 6, 7, 8. Advanced: 1 (SSO).
3. Send `docs/dojo/PARTICIPANTS.md` with the invitation. Ask each person: "Have you
   ever used a terminal?" If most say no, use the solo variant (below).
4. Optional dry run: one feature with the same prompts, on a clock.

## Run of show — Tuesday 24 November 2026, 19:00–22:00

| Time | What you do |
|---|---|
| 19:00 | The pitch deck (10 slides). Open the map issue on screen. |
| 19:15 | Everybody starts `/grill-with-docs` on their issue. Walk the room. |
| 19:35 | `/to-spec`. Check that each spec names its seam and its tests. |
| 19:50 | `/prototype` for the UI-heavy features (2, 3, 7, 9); the others go on. |
| 20:00 | `/to-tickets`. Every person has tickets on GitHub at 20:10. |
| 20:10 | `/implement-spec`. Help the stuck ones. Watch for edits outside a feature folder. |
| 21:15 | Everybody runs the app and checks "Done if" as employee, manager and admin. |
| 21:25 | `/code-review main`, fixes. |
| 21:35 | Merges: first green, first merged. You own `main`. SSO merges last: it turns the guard on. |
| 21:45 | Merge freeze. Deploy together (below). |
| 21:50 | Demos, 1 minute each, on the public URL. Close: "What becomes a skill or a CLAUDE.md rule tomorrow?" |

## Deploy together (21:45, on the projector)

1. `gh pr list --repo <owner>/hub --state merged` — read the list aloud.
2. `gh run list --repo <owner>/hub --branch main --limit 1` — main is green.
3. `git pull && npm install && npm run db:reset && npm run check`
4. `npm run build && npm start` in one terminal, `npm run share` in another.
5. Post the `trycloudflare.com` link in the room chat. Everybody opens it on their phone,
   signs in with Nova ID and uses the feature of the person on their left.

## Plan B

| If | Then |
|---|---|
| Usage limit | `/implement` instead of `/implement-spec`, or pair. |
| Install broken on site | Pair on a working laptop. |
| A feature too big at 20:45 | Drop the last ticket. |
| A shared file changed | Revert it in the PR. A real need: you change the schema on `main` + an ADR, all rebase. |
| SSO not done at 21:35 | Do not merge it: the dev user picker stays, the demo still works. |
| Agent off scope | Esc, then point it back at the ticket. |
| Group very junior | Solo variant: each person forks the repo and owns it. No merge step. |

## Reset for the next session

`git push -f origin skeleton:main`, close the issues, re-run the setup on a new repo name.
