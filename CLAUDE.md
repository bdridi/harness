# digest

The skill is `.claude/skills/digest/` (`SKILL.md`, `catalogue.md`), in English.

- **Changing the skill**: read `research/anchors.md` first, then the section of the report it points to. A rule that comes
  from the research carries its anchor term in bold in `SKILL.md` and has its row in `anchors.md`; change both together.
- **Using the skill** (`/digest`): never open `research/`. The skill must be enough on its own.
- **Trying it**: `essais/lancer.sh` asks the questions of `essais/questions.txt` to `/digest` and prints every answer (a
  task name or question numbers as arguments to run a few). Add new questions at the end: the numbers must not move.
- **Browsing the forms**: `./galerie.py`, for people only; the agent never reads it. A new form needs its example in
  `catalogue.md`, its name in the table of `SKILL.md` and its thumbnail in `galerie.py`.
- **Keep it simple**: text files, run by hand. No drawing engine, no server, before the person asks for it.
- **Work in progress**: `.work/suite.md`, not in git, when it exists.
