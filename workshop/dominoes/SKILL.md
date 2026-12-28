---
name: dominoes
description: "Challenges a decision by tracing what each option forces next, two dominoes deep, and keeps only the chains that change the choice. Use only when asked, by the person with /dominoes or by your own instructions."
argument-hint: "[a decision and its options, or a solution to challenge]"
metadata:
  kind: procedural
  freedom: medium
  invoked-by: any
---

# dominoes

Request: $ARGUMENTS

Follow the steps in order. A step is over when its `Done when` is true, not before. Answer in the person's language.

## Principles

- **A chain, never a list.** Every domino names the one that pushes it. A consequence with nothing before it is a first
  domino of an option, or it is not written.
- **Every domino says what it stands on.** `read`, with the file, the spec or the decision it was read in, or `assumed`,
  with what would check it. An assumed domino is never written as a fact.
- **Nothing found is an answer.** When no chain separates the options, say so. Never fill, never invent a blocker.

## Steps

### 1. State the decision

1. Write the decision in one sentence, then its options, each with a letter.
2. One option only: add "change nothing" as the second.
3. Read what the options touch: the code of today, the specs, the decisions already taken.

Done when: the decision and at least two options are written.

### 2. Push the first domino

For each option, write what it forces right away. Look in these places, and skip the ones where nothing falls:

| Place | The question |
| --- | --- |
| Code and contracts | What must change with it, and who else calls it? |
| Data | What is stored differently, migrated, or lost? |
| People who use it | What do they do differently the next day? |
| People who run it | What is there to deploy, watch, repair? |
| Later choices | What does it close, and what does it open? |

A domino may fall the good way: write those too.

Done when: every option has its first dominoes, each with `read` or `assumed`.

### 3. Push the second domino

For each first domino, ask "and then what?" once, and write what it forces in turn. Stop there: no third domino.

Done when: every first domino has its second, or the words "stops here".

### 4. Sort

Keep a chain only when both are true:

- it falls for one option and not for another;
- it would change the choice, or what the choice costs.

Count the chains you drop. Do not report them.

Done when: each chain is kept or counted as dropped.

### 5. Report

Write the report in the shape of `Format`.

Done when: the report is written, with every assumed domino under "To check".

## Format

    Decision: <one sentence>
    Verdict: <the option the chains favour, and the chain that weighs most> | no chain separates the options

    A  <option>
       ─▶ <first domino>   [read: <where>]
          ─▶ <second domino>   [assumed]
    B  <option>
       ─▶ …

    To check: <each assumed domino that weighs on the verdict, and what would settle it>
    Dropped: <n> chains that do not separate the options

## Cases

- **No decision in the request**: ask which one, and stop until the answer comes.
- **More than three options**: ask which three to compare.
- **Nothing to read**, an idea with no code and no spec: every domino is `assumed`; say so on the first line.
- **A chain that clearly goes further than two**: stop at two, and add "goes further" after the second domino.
- **The verdict stands on assumed dominoes only**: say so in the verdict, before the option.

## Checked by

No rule yet.

Rationale: PHILOSOPHY.md, to write when the skill moves to `kit/`.
