---
description: Start your dojo feature from its GitHub issue number
argument-hint: <issue number>
---

You start a dojo feature for the person at the keyboard. Their feature is GitHub issue #$ARGUMENTS.

1. Read the issue with `gh issue view $ARGUMENTS`. If the issue does not exist, stop and ask for the number.
2. In 5 lines at most, tell the person: the friction, the V1, the "Done if" checks, and the feature folder
   (`src/features/<feature>/`) that they own. Everything outside that folder is frozen (see `CLAUDE.md`).
3. Create the branch: `git switch main && git pull && git switch -c feat/<feature>`.
4. Run the interview: use the `grilling` skill and the `domain-modeling` skill together, on this issue.
   This is what `/grill-with-docs` does. Ask one round of questions at a time, each with your recommended answer.
5. When the person confirms a shared understanding, tell them the next step: type `/to-spec`.
