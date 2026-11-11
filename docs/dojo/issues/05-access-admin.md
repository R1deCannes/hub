# Feature 5 — Manage access

**Level:** intermediate · **Folder:** `src/features/access-admin/` · **Shows on:** `/admin/access`

## Friction
Seats are paid but nobody knows who uses them. Leavers keep their access for months.

## V1 for the dojo
An admin decides the pending requests and sees, per app, who has access, and revokes it.

## Done if
- [ ] Only an admin opens the page; anyone else gets "Not allowed".
- [ ] The queue lists pending requests, oldest first: who, which app, reason, waiting days.
- [ ] Approve grants the access; reject needs a note. Both record who decided and when.
- [ ] Approve is blocked on a full app, with the message "No free seat".
- [ ] A table per app shows the holders and the seats used / total; "Revoke" sets the revoke date.

## Out of scope
Seat purchase, auto-expiry, notifications.

## Start here
`/grill-with-docs` on this issue.
