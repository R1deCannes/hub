# Facilitator guide

## Before (about 15 minutes, once the GitHub usernames are in — deadline 23 November)

1. `gh auth login`, then from this folder:
   `scripts/dojo-setup.sh <owner>/hub <github-user-1> … <github-user-8>`
   It creates the repo, the labels, the wayfinder map, the 9 feature issues,
   invites the consultants and protects `main`.
2. One feature per person, drawn at random (see the comment "Owner" on each issue):
   `gh issue edit <n> --repo <owner>/hub --add-assignee <github-user>` once they accept the invitation.
3. Send `docs/dojo/PARTICIPANTS.md` with the invitation. Ask each person: "Have you
   ever used a terminal?" If most say no, use the solo variant (below).
4. Optional dry run: one feature with the same prompts, on a clock.

## Run of show — Tuesday 1 December 2026, 19:00–22:00

| Time | What you do |
|---|---|
| 19:00 | Welcome, the objective and what they leave with. Ice-breaker, live: "Tomorrow you get a very smart intern. What do you hand them?" 30 s each, out loud. Note the answers for the close. |
| 19:10 | The pitch: why, the method, the language quiz, the anatomy of a prompt, Hub and its features, rules and tools, trophies. |
| 19:25 | "Are you ready?": the 5 checks. Invite whoever is missing: `gh api -X PUT repos/<owner>/hub/collaborators/<user>`. |
| 19:30 | Everybody types `/dojo-start <issue>`: branch + `/grill-with-docs` on their issue. Walk the room. |
| 19:50 | `/to-spec`. Check that each spec names its seam and its tests. Note the sharpest spec. |
| 20:00 | `/prototype` for the UI-heavy features (2, 3, 7, 9); the others go on. |
| 20:05 | `/to-tickets`. Every person has tickets on GitHub at 20:15. |
| 20:15 | `/implement-spec`. Help the stuck ones. Watch for edits outside a feature folder. |
| 21:15 | Everybody runs the app and checks "Done if" as employee, manager and admin. |
| 21:25 | `/code-review main`, fixes. |
| 21:35 | Merges: `npm run check` green in the session, then merge; first merged wins. You own `main`. SSO merges last: it turns the guard on. |
| 21:35 | Everybody runs `/dojo-wrapup`: their prompts go to their PR. |
| 21:40 | Merge freeze. Deploy together (below). |
| 21:45 | Demos, 1 minute each, on the live app. Hand vote: "Démo de la soirée". |
| 21:50 | You run `/dojo-jury`: 5 trophies from GitHub and the session files, with reasons. |
| 21:55 | Post the dojo page link. Everybody joins. Reveal the jury's trophies, then feedback. Close: "What becomes a CLAUDE.md rule tomorrow?" |

## Deploy together (21:45, on the projector)

1. `gh pr list --repo <owner>/hub --state merged` — read the list aloud.
2. No CI: each person ran `npm run check` in their session before the merge. Ask them.
3. Railway deploys `main` by itself after each merge. Open the service's **Deployments** tab:
   the last deployment is green and its commit is the last merge.
4. Post the Railway URL in the room chat. Everybody opens it on their phone,
   signs in with Nova ID and uses the feature of the person on their left.
5. Railway down? Fallback: `git pull && npm install && npm run db:reset && npm run build && npm start`,
   then `npm run share` in a second terminal and post the `trycloudflare.com` link.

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
