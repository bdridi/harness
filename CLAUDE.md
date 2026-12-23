# digest

The skill is `.claude/skills/digest/` (`SKILL.md`, `catalogue.md`), in English.

A sibling skill, run by hand too:

- **`design-walkthrough`**: walks through a solution before it is coded. Its board started from someone else's skill, see its
  `ORIGIN.md`. After a change to `board/`, run `node --test` in it and look at the page in a browser.

- **Changing the skill**: read `research/anchors.md` first, then the section of the report it points to. A rule that comes
  from the research carries its anchor term in bold in `SKILL.md` and has its row in `anchors.md`; change both together.
- **Using the skill** (`/digest`): never open `research/`. The skill must be enough on its own.
- **Trying it**: `eval/run.sh en` or `eval/run.sh fr` asks the questions to `/digest` and prints every answer (task names
  or question numbers after the language to run a few). `eval/questions.en.txt` and `eval/questions.fr.txt` hold the same
  questions under the same numbers: change both together, and add new ones at the end. `eval/results/` is not in git.
- **Adding a form**: its example in `catalogue.md`, its name in the table of `SKILL.md`, a question in both eval files.
- **Keep it simple**: text files, run by hand. No drawing engine, no server, before the person asks for it.
- **Work in progress**: `.work/suite.md`, not in git, when it exists.
