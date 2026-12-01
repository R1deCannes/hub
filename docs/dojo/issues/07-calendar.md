# Feature 7 — Team calendar

**Level:** intermediate · **Folder:** `src/features/calendar/` · **Shows on:** `/calendar` and the `WhoIsOff` slot on the home page

## Friction
A meeting is planned, then half of the team is on leave that week.

## V1 for the dojo
A month view of who is off, with the holidays, so a manager plans around it.

## Done if
- [ ] The home slot lists the people off on the given day, with their team; "Everybody is in" if none.
- [ ] `/calendar` shows one month: a row per person, a column per day, weekends and holidays greyed.
- [ ] An approved leave paints its days; a pending one shows lighter, for managers and admins only.
- [ ] I move to the previous and next month, and filter by team.
- [ ] On 24 November 2026 the seed shows Erwan off.

## Out of scope
Export to Google Calendar, meeting rooms.

## Start here
`/grill-with-docs` on this issue.
