# Feature 1 — Single sign-on with Nova ID

**Level:** advanced · **Folder:** `src/features/sso/` · **Shows on:** `/login`, `/sso/authorize`, `/sso/callback`, `/logout`, the header account corner, every page (route guard)

## Friction
Every tool has its own password. People reuse them, and nobody knows who still has a way in.

## V1 for the dojo
A person signs in once through Nova ID (the fictional company directory, ADR-0004) and lands on Hub.
Every page asks for a session. Sign-out ends it.

## Done if
- [ ] Signed out, any page sends me to `/login`, with one button: "Sign in with Nova ID".
- [ ] Nova ID lists the directory people; I pick one and come back to Hub signed in as that person.
- [ ] The code from Nova ID works once and expires after 60 seconds; a wrong `state` is refused.
- [ ] The session cookie is signed; a hand-edited cookie is refused.
- [ ] The header shows my name, my role and "Sign out"; the dev user picker is gone.
- [ ] Each sign-in writes a sign-in event.

## Out of scope
Passwords, MFA, a real provider, roles from the directory.

## Start here
`/grill-with-docs` on this issue.
