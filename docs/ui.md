# UI guidelines

Every screen of Hub follows these rules, so nine features built by nine people look like one product.
Read them before `/prototype` and before you build a page. `CLAUDE.md` points every agent here.

Hub is an internal employee portal, in the spirit of the IT portals on the market: calm, dense,
fast to scan. People come to do one thing (open an app, ask for access, take a day off) and leave.

## The brand: eXalt, modern and coloured

The theme lives in `src/app/globals.css` and every shadcn component already reads it. A screen
that only uses the tokens below is on brand without any extra work.

| Token (Tailwind) | Colour | Use it for | Never for |
|---|---|---|---|
| `bg-primary`, `text-primary` | violet `#5652FF` | actions, links, the selected tab, focus | decoration |
| `bg-ink`, `text-ink` | ink `#2E2F9A` | hero bands, the key figure card, dark panels | body text on white |
| `bg-pink`, `text-pink` | pink `#FF2E9A` | one highlight per screen: a "new" mark, the thing that needs you | buttons |
| `bg-sun`, `text-sun` | yellow `#FFD93F` | rewards and milestones: "12 days left", an approval | text on white (too light) |
| `bg-secondary` | soft violet | chips, soft fills, the selected row | |
| `text-success`, `text-warning`, `text-destructive` | green, amber, red | states only | decoration |

- **Violet acts, ink anchors, pink highlights, sun rewards.** Never two of them on one button.
- **Type:** Poppins (already loaded). Page titles `text-3xl font-bold tracking-tight`, figures
  `text-4xl font-bold tabular-nums`, labels `text-sm text-muted-foreground`.
- **Look:** `rounded-2xl` cards with `border bg-card`, generous padding (`p-5` or `p-6`), primary
  actions as pill buttons (`className="rounded-full"`), one coloured hero or figure card per page
  (`bg-ink text-white` or `bg-secondary`), white everywhere else. Calm and dense, like the IT
  portals on the market. Patterns only, never copy another product.
- **Colour comes from data and state, not from decoration.** A page with no state to show stays
  white with one violet action.

## The 10 rules

1. **Almost textless.** Short labels, numbers, icons. No paragraphs. A page title is 1 to 3 words
   ("My apps", "Access requests"). A button is a verb ("Request", "Approve", "Cancel").
2. **Mobile first.** Works at 375 px wide with one thumb, then scales to a laptop. No sideways
   scroll. Tap targets at least 44 px high on touch screens.
3. **shadcn/ui only.** Use the components in `src/components/ui/` and Tailwind classes. Missing one?
   `npx shadcn@latest add <name>`, and say so in the pull request. Never hand-build a button,
   an input, a select or a table.
4. **Theme tokens, never a hex.** The tokens of "The brand" above, plus `bg-background`, `bg-card`,
   `text-foreground`, `text-muted-foreground`, `bg-muted`, `border`. A raw colour (`#…`,
   `bg-blue-500`) is allowed only for data, for example a category colour.
5. **One look.**
   - Cards: `rounded-2xl border bg-card p-5`.
   - Page title: `text-3xl font-bold tracking-tight`. Section title: `text-lg font-semibold`.
   - Spacing: `space-y-6` between sections, `gap-4` inside a grid.
   - Lists of things to scan are a `Table` on a laptop and cards on a phone.
6. **Status is always a Badge, with the same coloured tone everywhere.**

   | Status | Badge |
   |---|---|
   | pending | `<Badge className="bg-warning/15 text-warning">` |
   | approved, granted | `<Badge className="bg-success/15 text-success">` |
   | rejected | `<Badge variant="destructive">` |
   | cancelled, revoked | `<Badge variant="secondary">` |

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
- [ ] On brand: violet actions, one coloured hero or figure card, status badges in their colour.
- [ ] Empty, loading and error states exist.
- [ ] Every button works, and every action shows its result.
- [ ] Every status is a Badge with the tone in rule 6.
- [ ] Every word matches `CONTEXT.md`.
- [ ] Checked as Alice (employee), Maria (manager) and Jamil (admin).
