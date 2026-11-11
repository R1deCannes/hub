# Feature 4 — Access requests

**Level:** intermediate · **Folder:** `src/features/access-requests/` · **Shows on:** the `RequestAccess` slot on `/apps/[id]` and `/requests`

## Friction
Access is asked on Slack, in DMs, and gets lost. Nobody knows if it was seen.

## V1 for the dojo
From an app page, I ask for access with a reason, and I follow my requests on one page.

## Done if
- [ ] On an app where I have no access, the slot shows a form: reason (required), "Request access".
- [ ] With an active access, the slot says "You have access"; with a pending request, "Request pending".
- [ ] I cannot have two pending requests for the same app.
- [ ] A self-service app (no approval) grants the access at once.
- [ ] `/requests` lists my requests with status, date and the decision note; I cancel a pending one.

## Out of scope
Deciding requests (feature 5), notifications, comments.

## Start here
`/grill-with-docs` on this issue.
