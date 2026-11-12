# Hub

The employee portal of Nova Conseil (a fictional consulting firm): single sign-on, the SaaS
catalog, access requests and access management, vacations, the team calendar, and an admin dashboard.

Hub is the shared product of the **eXalt dojo "Build a product with AI, end to end"**:
3 hours, 8 product consultants, 1 repo, 1 independent feature each, from the problem to a
live product, only in Claude Code. The method steps run as the
[mattpocock/skills](https://github.com/mattpocock/skills) skills.

- Participants: [docs/dojo/PARTICIPANTS.md](docs/dojo/PARTICIPANTS.md)
- Facilitator: [docs/dojo/FACILITATOR.md](docs/dojo/FACILITATOR.md)
- The 9 features: [docs/dojo/issues/](docs/dojo/issues/)

## Run it

```sh
npm install
npm run db:reset   # fictional seed: 6 people, 10 apps, 7 leaves, 3 holidays
npm run dev        # http://localhost:3000
npm run check      # typecheck + lint + tests
npm run share      # temporary public URL, free, no account
```

Until feature 1 (SSO) lands, the header picks a user: employee, manager or admin.
