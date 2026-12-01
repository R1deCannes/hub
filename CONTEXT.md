# Hub — glossary

Nova Conseil is a fictional consulting firm. Hub is its employee portal.

## People

- **Employee** — a person of Nova Conseil. Belongs to one **team**, has at most one **manager**.
- **Manager** — an employee who decides the **leave** of their **reports**.
- **Admin** — runs Hub: the **catalog**, every **access**, the **holidays** and every **leave**.
- **Actor** — the person who does an action. Every rule is checked against the actor's role.

## Sign-in

- **Identity provider (Nova ID)** — the company directory that proves who a person is.
  Hub never stores a password. In the dojo, Nova ID is fictional and lives inside the app.
- **Single sign-on (SSO)** — one sign-in at Nova ID opens Hub.
- **Auth code** — a one-time code that Nova ID gives to Hub after a sign-in. It expires fast and
  works once.
- **Session** — Hub's proof that a person signed in. It ends at **sign-out**.
- **Sign-in event** — the record of one sign-in, for the audit.

## Apps and access

- **App** — one SaaS tool in the **catalog** (for example Figma). It has a **category**, an
  **owner** and maybe a **seat** limit.
- **Catalog** — every app that Nova Conseil pays for.
- **Seat** — one place on a paid app. A full app has no free seat.
- **Access** — a person can use an app. **Granted** by an admin, **revoked** later. A revoked
  access stays visible in the history. An access is **active** until it is revoked.
- **Access request** — a person asks for an access for themselves, with a **reason**. It is **pending**, then
  **approved**, **rejected** (with a note) or **cancelled** by the person while it is pending.
  A person has at most one pending access request per app, and none while they hold an active
  access to it. Only the requester sees their own access requests; deciding them is an admin's job.
  _Avoid_: "ticket", "demand".
- **Self-service app** — an app that needs no approval: an access request on it is approved at once,
  and the requester grants the access to themselves. A full self-service app is no exception: the
  request stays pending.

## Vacations

- **Leave** — days off asked by an employee: a **kind** (paid, RTT, unpaid, sick), a first day
  and a last day, both included. _Avoid_: "absence", "holiday" (that word means something else).
- **Working day** — a day that is not a weekend and not a **holiday**.
- **Leave days** — the number of working days in a leave.
- **Holiday** — a day nobody works: a public holiday or an **office closure**. Added by an admin.
- **Allowance** — the paid leave days an employee gets per year (25 by default).
- **Balance** — allowance minus the paid leave days approved in that year.
- **Leave status** — **pending**, then **approved** or **rejected** by the manager or an admin,
  or **cancelled** by the employee before it starts.
- **Off** — a person is off on a day when an approved leave covers it.

## Relationships

- An **access request** that is **approved** creates one **access**.
- A full app blocks an approval until an access is revoked. It does not block an access request.
- A revoked access, a rejected or a cancelled access request does not stop a new access request.
- A **holiday** added later does not change the leave days of an approved leave.
