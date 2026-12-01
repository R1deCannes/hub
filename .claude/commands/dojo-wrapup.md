---
description: End of the dojo, write your session (your prompts) into your pull request for the AI jury
---

You close the dojo session of the person at the keyboard. The AI jury reads this file at 21:50
to give the trophies (best prompter, sharpest spec, best catch, most efficient).

1. Find the feature of this session: the branch name (`feat/<feature>`) and its GitHub issue number.
2. Write `docs/dojo/sessions/<feature>.md` with exactly these sections:
   - `# <feature> · <first name of the person>` (ask the first name if you do not know it).
   - `## Numbers`: number of prompts the person typed, the issue, the spec issue, the PR, and
     whether the PR is merged.
   - `## Prompts`: every message the person typed in this session, word for word, numbered, in order.
     Keep slash commands as typed. Do not rewrite, shorten or improve them.
   - `## What surprised the agent`: 1 to 3 lines, the moments where you got it wrong and why.
3. Before you write, remove anything that looks like a secret or personal data: a key, a token,
   a password, a real email, a phone number. Replace it with `[removed]`.
4. Show the file to the person and ask: "OK to publish it in your pull request? The repo is public."
   Only on a yes: commit it on the current branch and push. Never push to `main`.
