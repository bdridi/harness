# digest

The skill is `.claude/skills/digest/` (`SKILL.md`, `catalogue.md`), in English.

- **Changing the skill**: read `research/anchors.md` first, then the section of the report it points to. A rule that comes
  from the research carries its anchor term in bold in `SKILL.md` and has its row in `anchors.md`; change both together.
- **Using the skill** (`/digest`): never open `research/`. The skill must be enough on its own.
- **Trying it**: `eval/run.sh en` or `eval/run.sh fr` asks the questions to `/digest` and prints every answer (task names
  or question numbers after the language to run a few). `eval/questions.en.txt` and `eval/questions.fr.txt` hold the same
  questions under the same numbers: change both together, and add new ones at the end. `eval/results/` is not in git.
- **Browsing the forms**: `./galerie.py`, for people only; the agent never reads it. A new form needs its example in
  `catalogue.md`, its name in the table of `SKILL.md` and its thumbnail in `galerie.py`.
- **Keep it simple**: text files, run by hand. No drawing engine, no server, before the person asks for it.
- **Work in progress**: `.work/suite.md`, not in git, when it exists.
