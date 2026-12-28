# dominoes: where the work stands

A draft, not in `kit/` and not installed. Written on 2026-12-28.

## The idea

A model already knows "second-order thinking": naming it changes little. Left alone, it tends to stop at the first
consequence of a decision, to list consequences instead of chaining them, and to side with the option already
preferred. The draft is a procedure against those three habits: for each option, what it forces, then what that forces,
two steps and no more, every step marked `read` or `assumed`, and only the chains that separate the options are kept.

It is meant for two uses: a person in an interactive session (`/dominoes`), and an architect role that challenges a
solution before it validates it.

The starting point is a chapter of a popular book (Peter Hollins, *Mental Models*, "Visualize all the dominoes"). The
book's other models are left out on purpose: one model, kept simple, measured before anything is added.

## What exists

| What | Where | State |
|---|---|---|
| The skill | `SKILL.md`, beside this file | first draft, never run on a case |
| The research | `../research/second-order-effects/` | synthesis and raw excerpts, read from abstracts only |
| The cases of the trial | the author's `.work/dominoes/cases.md`, not in git | thirteen candidates found, six proposed, none validated |
| The trial's script | `eval/`, to come | not written |

The cases are past decisions of private projects, read in their decision records and git history. They stay out of
this repository, which is public; only the script and the method live here.

## What the research says

No study found tests this procedure on an agent that challenges a design decision. The synthesis backs the shape of the
draft by transposition (people miss most indirect effects; models get worse as a causal chain grows; a detailed
scenario convinces more than it should), and it also holds a section of what argues against the skill: the scaffold
may add nothing, and a plain "challenge this" may already do the job. The trial is the only direct measure.

## How it will be measured

Replay past decisions whose aftermath is known, with and without the skill.

1. **A case** is the repository at the commit just before the decision, the decision with its alternatives, and a key:
   the one to three dominoes that really fell afterwards, with the commits that prove it.
2. **Six cases**: four decisions that cost something later, and two controls that held. On a control the right answer
   is "no chain separates the options"; a reason invented to refuse it is a false blocker. Without controls, a skill
   that announces a disaster everywhere would get a perfect score.
3. **Two arms**, same model, same request ("challenge this solution before you validate it"): without the skill, and
   with it. Three runs per arm and per case.
4. **Scoring**, by the author, blind to the arm:

   | Measure | Question |
   |---|---|
   | Recall | Did it find the domino of the key? In how many runs of three |
   | False blockers | On a control, did it invent a reason to refuse? |
   | Grounds | Is a domino marked `read` true to the source it names? Checked on a sample |
   | Noise | How many chains were reported for one that is useful? |

5. **The threshold, set before the first run**: the skill is kept if it finds the fallen domino in clearly more runs
   than the plain request, summed over the four cases, and adds no false blocker on the controls. Equal columns: it is
   dropped. More dominoes found and false blockers too: its sorting step is rewritten.

## What this measure cannot say

- Six cases show a direction, not a proof.
- The cases were chosen knowing how they ended, which favours the dominoes that are easy to tell afterwards.
- The histories are short, a month at most: "held" means not contradicted yet.
- Several of the projects were written with a model, which may recognise its own patterns.
- It measures the architect's use. The interactive use is judged on a few real sessions.

## Next

1. The author validates the six keys: is the domino the one that cost, is one missing, was it foreseeable from the
   repository of the time?
2. Write `eval/`: one run per case and per arm, in a worktree of the case's repository at its `before` commit.
3. Run, score, decide. If the skill is kept: move it to `kit/skills/`, add its belief to `PHILOSOPHY.md`, write its
   `anchors.md`, run `install`.

Open choices: the name (`dominoes`, from the book, or a neutral one), and `freedom: medium`.
