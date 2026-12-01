# UI guidelines

Every screen of Hub follows these rules, so nine features built by nine people look like one product.
Read them before `/prototype` and before you build a page. `CLAUDE.md` points every agent here.

Hub is an internal employee portal, in the spirit of the IT portals on the market: calm, dense,
fast to scan. People come to do one thing (open an app, ask for access, take a day off) and leave.

## The 10 rules

1. **Almost textless.** Short labels, numbers, icons. No paragraphs. A page title is 1 to 3 words
   ("My apps", "Access requests"). A button is a verb ("Request", "Approve", "Cancel").
2. **Mobile first.** Works at 375 px wide with one thumb, then scales to a laptop. No sideways
   scroll. Tap targets at least 44 px high on touch screens.
3. **shadcn/ui only.** Use the components in `src/components/ui/` and Tailwind classes. Missing one?
   `npx shadcn@latest add <name>`, and say so in the pull request. Never hand-build a button,
   an input, a select or a table.
4. **Theme tokens, never a hex.** `bg-background`, `bg-card`, `text-foreground`,
   `text-muted-foreground`, `bg-primary`, `bg-secondary`, `bg-muted`, `border`, `text-destructive`.
   A raw colour (`#…`, `bg-blue-500`) is allowed only for data, for example a category colour.
5. **One look.**
   - Cards: `rounded-xl border bg-card p-4`.
   - Page title: `text-2xl font-semibold tracking-tight`. Section title: `font-medium`.
   - Spacing: `space-y-6` between sections, `gap-3` or `gap-4` inside a grid.
   - Lists of things to scan are a `Table` on a laptop and cards on a phone.
6. **Status is always a Badge, with the same tone everywhere.**

   | Status | Badge |
   |---|---|
   | pending | `variant="outline"` |
   | approved | `variant="default"` |
   | rejected | `variant="destructive"` |
   | cancelled, revoked | `variant="secondary"` |

7. **Every screen has its three states.**
   - **Empty:** one icon, one short line, one action ("No request yet" + "Browse apps").
   - **Loading:** the page shape, not a spinner in the middle of nothing.
   - **Error:** what went wrong in plain words, and what to do next.
8. **Every action gives feedback.** A form submits through a server action, the button shows its
   pending state and is disabled while it runs, and the page shows the result right away.
   A destructive action (revoke, reject, cancel) asks for a confirmation.
9. **Icons from lucide-react, one per meaning.** The same icon always means the same thing:
   `AppWindow` an app, `KeyRound` access, `CalendarDays` a vacation, `Users` the team,
   `ShieldCheck` admin, `Clock` pending.
10. **Words from `CONTEXT.md`.** The UI says App, Access, Access request, Leave, Balance, Holiday,
    Off, exactly as the glossary does. Dates read "Mon 24 Nov", amounts of leave read "3 days".

## Patterns per kind of page

| Page | Pattern |
|---|---|
| Catalog (feature 2) | A search input and category chips on top, then a grid of app cards: initial tile, name, category, one action. |
| Launchpad (feature 3) | Large app tiles, 2 per row on a phone, 4 to 6 on a laptop. One tap opens the app. |
| Requests (features 4, 5) | A table with person, app, date, status Badge and the actions on the right. Filters as tabs: Pending, Done. |
| Vacations (features 6, 8) | The balance as big numbers first ("12 days left"), then the form, then the history table. |
| Calendar (feature 7) | One row per person, one column per day, off days filled. Today marked. Weekends and holidays muted. |
| Dashboard (feature 9) | 3 or 4 figures in cards on top (number + label), then one table of what needs action. |
| Sign-in (feature 1) | One centred card, the Nova ID name, one button. Nothing else on the page. |

## Before you call a screen done

- [ ] Looks right at 375 px and at 1280 px.
- [ ] Only components from `src/components/ui/`, only theme tokens.
- [ ] Empty, loading and error states exist.
- [ ] Every button works, and every action shows its result.
- [ ] Every status is a Badge with the tone in rule 6.
- [ ] Every word matches `CONTEXT.md`.
- [ ] Checked as Alice (employee), Maria (manager) and Jamil (admin).
