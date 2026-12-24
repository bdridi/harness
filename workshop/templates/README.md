# Skill templates

Why these shapes: `../research/rules-and-skills/README.md`.

A new skill starts as a copy of one of the two templates, chosen by its kind. A skill keeps only the sections that serve
it.

| | `declarative/` | `procedural/` |
|---|---|---|
| It answers | how to do it well | what to do, in which order |
| Its heart | `Cases`, with before and after examples | `Steps`, each with its number, its name and its `Done when` |
| `Principles` | three to five | two or three |
| `Format` | the shape of what it produces, when it is always the same | the same |
| `Cases` | the situations the agent meets | what can go off the steps |
| `Reference` | the long examples and what is looked up, in files beside `SKILL.md` | what a step looks up, when there is any |

The two kinds come from cognitive psychology: declarative knowledge (knowing that) and procedural knowledge (knowing
how).

A step has a number and a name (`### 1. Prepare, silently`): the number gives the order, the name lets the agent say
where it is and lets another step point to it.

## The `metadata` block

Three keys, under `metadata`, the one place the Agent Skills format keeps for a skill's own keys. Every value is a
string.

| Key | Values | What it says |
|---|---|---|
| `kind` | `declarative`, `procedural` | which template the skill follows |
| `freedom` | `high`, `medium`, `low` | how much the agent decides: `high` is principles, `medium` a preferred pattern, `low` exact steps |
| `invoked-by` | `agent`, `person`, `any` | who starts the skill |

No tool reads this block and no agent sees it: of the header, an agent reads `name` and `description` only. So whatever
the agent must respect is written twice:

- **Who starts it** goes in the `description`, in words: "Use whenever…" for `agent`, "Run by hand with /name." for
  `person`, "Use only when asked, by the person with /name or by your own instructions." for `any`.
- **How strictly to follow it** goes in the body: a `low` skill opens with the line that says to follow the steps in
  order.

A `person` skill also carries `disable-model-invocation: true`, the option of Claude Code that enforces it there. The
other tools ignore that line, and the `description` does the work for them.

## What a skill does not hold

- **The reasons.** A principle says what must stay true; why lives in `PHILOSOPHY.md`, named on the `Rationale` line.
- **What a machine can check.** A linter, a test or a script holds it better than a sentence.
