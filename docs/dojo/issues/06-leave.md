# Feature 6 — My vacations

**Level:** intermediate · **Folder:** `src/features/leave/` · **Shows on:** `/leave` and the `LeaveSummary` slot on the home page

## Friction
People ask HR their balance by email, and fill a spreadsheet to take a day off.

## V1 for the dojo
I see my balance, I ask for leave in two dates, and I follow its status.

## Done if
- [ ] The home slot shows my balance for the year and my next approved leave.
- [ ] `/leave` has a form: kind, first day, last day, note. It shows the leave days before I send it.
- [ ] Leave days skip weekends and holidays (`countWorkingDays`).
- [ ] A leave that overlaps one of my pending or approved leaves is refused; so is a paid leave above my balance.
- [ ] My leave history shows kind, dates, days and status; I cancel a pending leave, or an approved one that has not started.

## Out of scope
Approving (feature 8), half days, carry-over to next year.

## Start here
`/grill-with-docs` on this issue.
