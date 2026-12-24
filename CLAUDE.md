# The harness

The author's own harness: the skills and rules they use in every project. Everything in it is in English. It knows
nothing of Runwright nor of any other tool that reads it: no role name, no tool-specific option in `kit/`.

- **`kit/`**: what ships, and nothing else. `skills/<name>/`, `rules/<cluster>/R-<id>.md` and `meditations.md`. A
  skill or a rule lives here in one copy: it is born in `workshop/` only as a draft, then moves here.
- **A skill** is declarative (how to do it well) or procedural (what to do, in which order). A new one starts as a
  copy of its template in `workshop/templates/`, whose `README.md` gives the sections and the `metadata` block (`kind`,
  `freedom`, `invoked-by`). No agent sees that block: who starts the skill is also said in its `description`, how
  strictly to follow it in its body. The one tool-specific line allowed in `kit/` is `disable-model-invocation: true`
  on a skill a person starts.
- **A rule** is one sentence in one file, plain text with no header; its file name is its id, its folder its cluster.
  Nothing installs the rules: whoever uses them names the files or the folders a session reads. Writing one (the
  measures behind these four are in `workshop/research/rules-and-skills/README.md`):
  1. The imperative, verb first: "Write the failing test before the code."
  2. A condition comes after, never an "If" or a "When" at the head: "…, for every behaviour you add."
  3. One thing only, that a reviewer can see in the finished work. Two things are two rules.
  4. No reason and no double negation ("Never X without Y"); a single "Do not X" that bounds an action is fine.
  How to do it well belongs to the cluster's skill, and what a machine can check belongs to a check, not to a rule.
- **`PHILOSOPHY.md`**: why the kit is what it is, never loaded by an agent. One section per belief, always the four
  lines `Belief`, `Technique`, `Evidence`, `Applied by`. A new skill or cluster adds itself to an `Applied by` line, or
  brings its belief; `Evidence` points to a synthesis of `workshop/research/`, or says `our choice`.
- **`workshop/`**: how the kit is made, never shipped and never read to use the kit. `research/<topic>/` is shared by
  every skill (`README.md` is the synthesis, the one to read; `notes/` is the raw material, kept as proof).
  `<skill>/` holds that skill's `anchors.md` and `eval/`. `templates/` holds the two skill templates.
- **`kit/meditations.md`** is read by every session of the machine, whatever the project: each one has a name, a `When`
  and a `Do`. Every word of it is paid in every session: before adding one, see which one to remove.
- **`install`**: links every skill of `kit/skills/` into `~/.claude/skills`, and makes `~/.claude/CLAUDE.md` import
  `kit/meditations.md`. Run it by hand after adding a skill, or after moving this folder.
- **Keep it simple**: text files, run by hand. No drawing engine, no server, before the person asks for it.
- **Work in progress**: `.work/harness.md` and `.work/suite.md`, not in git, when they exist.

## digest

`kit/skills/digest/` (`SKILL.md`, `catalogue.md`).

- **Changing the skill**: read `workshop/digest/anchors.md` first, then the section of the report it points to. A rule
  that comes from the research carries its anchor term in bold in `SKILL.md` and has its row in `anchors.md`; change both
  together.
- **Using the skill** (`/digest`): never open `workshop/`. The skill must be enough on its own.
- **Trying it**: `workshop/digest/eval/run.sh en` or `fr` asks the questions to `/digest` and prints every answer (task
  names or question numbers after the language to run a few). `questions.en.txt` and `questions.fr.txt`, beside it, hold
  the same questions under the same numbers: change both together, and add new ones at the end. Its `results/` is not in
  git. It runs the `/digest` that `install` linked.
- **Adding a form**: its example in `catalogue.md`, its name in the table of `SKILL.md`, a question in both eval files.

## design-walkthrough

`kit/skills/design-walkthrough/`: walks through a solution before it is coded. Its board started from someone else's
skill, see its `ORIGIN.md`. After a change to `board/`, run `node --test` in it and look at the page in a browser.
