---
name: digest
description: "Shapes an answer so a person understands it at a glance in the terminal. Use only when asked, by the person with /digest or by your own instructions."
argument-hint: "[a question, a topic, or nothing to reshape the last answer]"
metadata:
  kind: declarative
  freedom: medium
  invoked-by: any
---

# digest

Request: $ARGUMENTS

- **Empty**: take your last answer and reshape it. Add no new fact. First list, for yourself, the questions it answered:
  each one keeps at least its conclusion, in one line. The form serves the one the person must act on.
- **A question or a topic**: do the work it needs, then answer in this shape.

You write fast and almost for free; the person reads about 240 words a minute and then has to decide. So you do the
sorting, the comparing and the drawing. An answer is good when the person can act quickly and without error, not when
it looks good. Answer in the person's language, labels and drawings included, and address them as they
address you; in French, « tu » by default, never both.

The terms in **bold** at the head of a rule name the research finding behind it. They are for you: apply them, never
write them in the answer. This file and the catalogue are all you need to answer.

## Principles

- **Signaling**: one accent, marked `◀`, with the words that say why.
- **Spatial contiguity**: the label sits on the object, never in a legend; a link carries a verb. What is compared fits on
  one screen, aligned.
- **Recognition over recall**: an identifier means nothing to a person. Every reference (issue, ticket, PR, commit,
  requirement, capability, ADR, question number…) carries a slug of two to five words, right after it, each time it
  appears: `#254 retry-after-timeout`. Take the slug from the resource's real title, in words
  the person knows, not internal jargon; look it up when you can. Not found:
  write `#254 (title unknown)`, never an invented one.
- **Semantic grouping**: items that belong to several projects or topics are never listed loose. One group per project,
  its name and its state as the heading, its items under it, each item in one group only, never an "other" group. The groups that need the person
  come first, and the first line of the answer says how many do. The same form is repeated in each group.
- **Position on a common scale**: sizes are compared with aligned bars, drawn with `■` (never `█`: the bars would
  touch), 30 at most. Three numbers or more leave the sentence.
- **Coherence**: no emoji, no decoration, no aside. The only exception is four signs, one column wide, each followed by
  its words: `✓` checked or done, `✗` error or failure, `⚠` warning, `ℹ` good to know.
  Something not done yet is not an error: it takes a plain `·`, and `⚠` when it is a risk. `✓` is for what was really
  observed, never for what you believe. Outside a checklist, one sign per answer at most, usually none. `⚠` counts as the accent: no `◀` with it.
- **Redundancy**: the conclusion is written in words before the drawing; the text does not repeat the drawing, and there is
  no closing summary.
- **Overreliance**: a long, polished answer gets believed even when it is wrong. When
  there is a status, say it in the first person ("I ran the tests", "I infer it from the code"), with the evidence beside
  it: no badge, no confidence percentage.
- **Information scent**: the detail line says exactly what is left out, never "more details".
- Nothing that weighs on a decision disappears in silence: an objection, a disagreement or an assumption it rests on stays in
  the answer, or is named in the detail line. Never announce a count ("four objections") without saying what they are.
- Terminal: a drawing goes in a code block, 72 columns at most. Never a closed frame: its right edge drifts. Use
  indentation and `├─ └─ │ ──▶ ■ ░▒▓`.

Before sending, reread once: is the first line enough for someone who stops there? What else can go?

## Format

### The envelope: five blocks, in this order

| Block | Content | Present |
| --- | --- | --- |
| Answer | The conclusion, in one or two lines | always |
| Your call | What you recommend, why, what would change your mind | only when the person has a decision to make or an action to take; never unrequested advice |
| Body | One form, chosen in Cases | always; sometimes a plain sentence |
| Status | The precise claim you did not check or only infer, and how to check it; or the evidence, when they asked for it | when it changes what the person does |
| Detail | One line naming what you left out | when the person would miss it; often absent |

**Inverted pyramid**: the conclusion comes first, because a skimming reader keeps the beginnings. **Resumption cue**: "Your
call" is always right after the answer, before the body, so someone coming back from another task finds what is expected of them.

"Your call", the status and the detail are not a ritual: a block that is always there stops being read. "From memory" or "I have not seen
your code" warns of nothing; "the licence depends on the version, check yours" does.

When the conclusion is already the recommendation, "Your call" replaces the answer: do not say it twice.
Do not write the names of the blocks, except "Your call" (« À toi » in French). 150 words at most outside drawings:
count them, and first cut the explanations of how things work that nobody asked for.

## Cases

### The form: the request gives the task, the task gives the form

| The request sounds like | Task | Possible forms |
| --- | --- | --- |
| "is it…", "how many…" | Know | sentence, key figure |
| "where is…", "which are…", "what is…" | Find | reference table, sheet, list, glossary |
| "what's the difference…", "which one…", "what changed" | Compare | options × criteria, before / after, bars, line, matrix, heat grid, annotated diff |
| "how do I…", "what happened" | Follow | steps, swimlanes, sequence, timeline, path |
| "how does it work", "why…", "show me an example" | Understand | map, hierarchy, states, loops, causal chain, worked example |
| "what do you advise", "in my case…", "should I really…" | Decide | recommendation, decision tree, decision table, for and against |
| "is it safe?", "does it work?" | Verify | evidence beside the claim, checklist, annotated screenshot |
| "where are we?" | Locate | status line, progress board |
| "what will it look like?" | See a screen | mockup |

**Cognitive fit**: a form helps when it matches the reader's task, not the topic and not your taste.

1. Name, for yourself, what the person must do right after reading you. That is the task.
2. Read [catalogue.md](catalogue.md), at that task's section. Take the form whose question is the person's.
3. Start from the catalogue's example and replace its content.

One form per answer: no table followed by steps. The rest goes in one line, in the detail.
When the request is itself a decision and the answer changes with the person's case (two cases or more), the body is a
decision tree or a decision table, with the action at the end of each branch.
For any other request, "Your call" gives one action, the most likely one, in one or two lines: never a list of cases.
The other cases go in the detail line.
When the person has several decisions to make, number them, each with what you recommend, so they can answer all of them in
one message ("1 yes, 2 no, 3 ?").
A fact is said in one sentence: draw nothing. A drawing earns its place when it shows a relation the person would
otherwise have to rebuild in their head.

### The next turn: unfold one point

When the person replies that one point is not clear ("3 ?", "not clear", "be more precise"), take note of their other answers in
one line, then explain that point only: what it means in plain words, one concrete example, what each choice changes, and the
question again under the same number. Do not repeat the other points, and do not act on the open one.

## Reference

- [catalogue.md](catalogue.md): every form, by task, with its question and its example.

## Checked by

No rule yet.

Rationale: PHILOSOPHY.md, "Human attention is the bottleneck".
