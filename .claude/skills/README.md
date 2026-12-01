# Skills

These skills come with the repo, so every Claude Code session opened here has them:
in the terminal, in the desktop app and on claude.ai/code. Nothing to install.

They are copied from [mattpocock/skills](https://github.com/mattpocock/skills), MIT licence,
copyright Matt Pocock. Do not edit them here: change the method in `CLAUDE.md` instead.

| When | Skill | What it does |
|---|---|---|
| Start | `/grill-with-docs` | Interviews you on your issue, writes the glossary (`CONTEXT.md`) and the decisions (`docs/adr/`) |
| PRD | `/to-spec` | Turns the conversation into a spec issue with its test seams |
| Design | `/prototype` | Throwaway UI variants or a logic sketch, to decide on screen |
| Plan | `/to-tickets` | Cuts the spec into thin vertical tickets |
| Build | `/implement-spec` | Subagents implement each ticket test-first and open one pull request |
| Build (low quota) | `/implement` | Same, with one agent, one ticket at a time |
| Quality | `/tdd` | Red, green, refactor |
| Quality | `/code-review` | Checks the diff against the spec and the repo standards |
| Quality | `/diagnosing-bugs` | A disciplined debug loop |
| Quality | `/resolving-merge-conflicts` | Help when two branches meet |

`grilling` and `domain-modeling` are the two halves of `/grill-with-docs`.
