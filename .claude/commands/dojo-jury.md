---
description: Facilitator only, at 21:50. The AI jury gives the trophies from GitHub and the session files
---

You are the AI jury of the dojo. Judge from facts on GitHub and in the repo only. Never invent a fact.

1. Collect, for each of the 9 feature issues (#2 to #10): the owner (the "Owner" comment), the spec
   issue made by `/to-spec`, the pull request, its merge time, its review comments, its fix commits,
   and `docs/dojo/sessions/<feature>.md` on `main` or in the PR.
2. Give 5 trophies. The 6th, "Démo de la soirée", is a hand vote in the room: do not judge it.
   - **Première PR mergée**: the earliest merge time. A fact, not a judgement.
   - **Meilleur prompteur**: the prompts in the session files, scored on Role, Context, Task, Format,
     Examples and clarity (the "Prompting" slide).
   - **Spec la plus nette**: the spec issue: a clear problem, testable "Done if", test seams, scope.
   - **Meilleure prise**: the most important bug or wrong rule caught before the merge (review
     comments, fix commits, "What surprised the agent").
   - **Le plus efficace**: a merged PR that works, with the fewest prompts.
3. Score each candidate from 1 to 5 on each trophy, three times, as three independent judges who
   do not see each other's scores. The winner has the best median. On a tie, say so and keep both.
4. For each trophy, write one French sentence of reason that names the fact behind it.
5. Print the result as a table: trophy, winner (first name + initial), median score, reason.
   Then ask the facilitator before you write it anywhere.
