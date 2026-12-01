# Hub

The employee portal of Nova Conseil (a fictional consulting firm): single sign-on, the SaaS
catalog, access requests and access management, vacations, the team calendar, and an admin dashboard.

Hub is the shared product of the **eXalt dojo "Build a product with AI, end to end"**:
3 hours, 9 product consultants, 1 repo, 1 independent feature each, from the problem to a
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

## Live

**https://exalthub.up.railway.app**

`main` deploys to [Railway](https://railway.com) on every merge: the Next.js app and its SQLite
database on a persistent volume (ADR-0005). Production start: `npm run start:prod` pushes the
schema, loads the fictional seed only into an empty database, then starts the app.

Set it up once (about 15 minutes, from the Railway website):

1. [railway.com](https://railway.com) → sign in with GitHub → **New Project → Deploy from GitHub repo** → this repo.
2. On the service: **Add a volume** mounted at `/data` ([volumes](https://docs.railway.com/guides/volumes)).
3. **Variables:** `DATABASE_URL=file:/data/hub.db` and `SESSION_SECRET=<a long random value>`.
4. **Settings → Networking → Generate Domain**: the public URL of Hub.

`railway.json` holds the build and start commands ([config as code](https://docs.railway.com/reference/config-as-code)).
To restart from the fictional seed: delete `/data/hub.db` from the volume and redeploy.

Until feature 1 (SSO) lands, the header picks a user: employee, manager or admin.
