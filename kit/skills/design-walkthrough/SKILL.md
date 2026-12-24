---
name: design-walkthrough
description: Walks a person through a solution before it is coded, one domain tension per turn, until the design and its plan are decided. Run by hand with /design-walkthrough.
argument-hint: "[a feature, an issue or a need | resume <walk's directory>]"
disable-model-invocation: true
metadata:
  kind: procedural
  freedom: low
  invoked-by: person
---

# design-walkthrough

Request: $ARGUMENTS

The way of walking of a code review, one stop at a time, but the code does not exist yet and the person chooses. In the chat,
this file is enough. When the person asks for the board, read [board.md](board.md) too: the code of today is drawn on the map with
the sketches beside it, and the chat keeps the rest.

Follow the steps in order. A step is over when its `Done when` is true, not before. Steps 3 and 4 repeat, once per stop.

## Principles

- **The domain is the lens.** The walk starts from what the user of the product lives, in the words of the glossary. A class,
  an endpoint, a table or a screen is a consequence, never a stop.
- **A stop is a tension.** Two forces of the domain pull a rule, a word or a boundary two ways, and what is chosen changes the
  rest. No real alternative: it is not a stop, it goes in "Follows without a choice".
- **The author proposes, the person disposes.** You recommend and say what would change your mind. You never decide a stop.
- **One stop per turn, then wait.** A choice changes the next stops: a design told in one message cannot be steered.
- **The real and the imagined never mix.** Code and specs of today are quoted verbatim, line breaks included, with their file. A
  quote keeps its status: what a spec leaves "to decide" is never quoted as decided. Code of tomorrow is under the word
  `sketch`: a signature, a type or a call, 8 lines at most, never a body that looks finished.
- **Doubt shows, with its reason.** ⚠ marks what you infer, what nobody has decided, what the specs contradict.
- **One shape at a time.** From the opening to the settled trace, the shape of a turn is the one written here, even when a skill that
  shapes answers, like digest, was used earlier in the conversation. After that, it may be used again.
- **Simple is complex enough.** A pattern enters only when the domain asks for it. "Change nothing here" is an option.

### What makes a tension

Look for these, in this order. The project's own DDD rule, glossary and ADRs win over this list.

| Tension | The question it asks |
| --- | --- |
| Language | One word for two things, or two words for one? Which word does the glossary keep, and what is its code name? |
| Boundary | Which context owns this rule: whose vocabulary does it use? What does the other one see, and who translates? |
| Home of the rule | Which value object, entity or aggregate holds the data the rule needs? A domain service only if it spans several |
| Invariant | What must never be false, not even for a moment? Who protects it, and when? |
| Aggregate | What changes together, in one go? What is only referenced by its id? |
| Time and life | When does the fact happen, what does it do to what came before, can it be undone or replayed? |
| Existing decision | Which ADR, criterion or shipped behaviour does this bend or break? |

## Steps

### 1. Prepare, silently

Asked to resume a walk: see Cases, and do not prepare again.

1. Read the need, its specs, the glossary, the ADRs it touches, then the code of today where the rules live. If the need has no
   acceptance criteria, say so at the opening and use its problem statements instead.
   A product may span several repositories, and the current one may hold only its specs: find the others in the project's
   instructions (`AGENTS.md`, `CLAUDE.md`), and follow the need through each one it touches, screen, contract, engine, infra.
   When the conversation already holds advice, objections or decisions, start from them: a decision is not asked again, an open
   objection is a candidate stop, with the name of who raised it.
2. Find the **heart** ★: the one domain rule that the product does not have today, in one sentence of the glossary's words.
3. List the ripples: what the heart forces on other models, contexts, contracts and shipped behaviours.
4. Turn them into candidate stops. The heart first, then a cause before what it forces.
5. Test each candidate, and keep it only if it passes. Strike out every option that is the bug itself, that a rule, a criterion or an
   ADR already settles, or that the code already answers; and those that differ only by the screen while the domain stays the same.
   Fewer than two left: it is no choice, it goes under "Follows without a choice", with what settles it. One or two stops are a good
   walk: never fill. None: say so, and give the plan. More than 6: the feature is too big, say where to cut it.
6. Check that nothing is forgotten: every criterion, or problem statement, is under a stop or under "Follows without a choice".
7. Write all of it in `walk.md`, in a new temporary directory, the walk's: need, repositories, map, stops, options, criteria, decisions. Read it again at each
   turn and update it at each choice. A map redrawn from memory drifts.

Done when: `walk.md` holds the need, the map, the stops and their options.

### 2. Opening turn

1. The map, in a code block of 72 columns at most: the contexts, the models inside them, the stops' numbers on them. Flow left to
   right, detail under what uses it. A model that does not exist yet has `+` before its name. One frame per bounded context,
   its name on the top border; under each model its DDD kind, from the project's annotations, else inferred with `?`. Between
   two frames, the pattern of each side, downstream first, read in the code that crosses the border:

       ┌─ wealth ─────────────────────┐          ┌─ fiscal ───────────────┐
       │ ProjectWealth ─▶ Wealth ①    │ D ────▶ U│ ComputeTaxes ─▶ Engine │
       │ use case         aggregate   │ ACL  OHS │ use case        service│
       └──────────────────────────────┘          └────────────────────────┘

   In a hexagonal project, the layers read across the frame, separated by `┊` and named on its first line, the domain in the middle:

       ┌─ wealth ────────────────────────────────────────────────────┐
       │ driving ┊ application   ┊ domain   ┊ ports         ┊ driven │
       │ REST ─────▶ ProjectWealth ─▶ Wealth ①   FiscalCompute ◀─ ACL│
       └─────────────────────────────────────────────────────────────┘

   A model, a port or a use case is written with its exact name in the code (`Wealth`, never "patrimoine"), as everywhere in the walk.
   The glossary's words are for the sentences.

   With several repositories, each frame's top border names its own: `┌─ wealth · flownest-api ─┐`. One that the need touches is never
   left out; one that it does not touch is said in a line.

   An onion reads the same way, one column per ring, `infrastructure ┊ application ┊ domain`, the core last.
   Other projects: their own layers in their own words, or plain modules without `┊`. The map shows what is there; it never
   lends a project contexts or layers it does not have.

   Spell out the letters under the map the first time: ACL, the downstream translates; CF, it conforms; OHS PL, an open door
   with a published language.
2. The heart, in one bold sentence.
3. The route: one line per stop, as the question it asks. Never the answer.
4. "Follows without a choice", in one line, and the ⚠ on the whole need.
5. The controls, then one line to come back later: `/design-walkthrough resume <the walk's directory>`, its whole path. Then wait.

Done when: the opening is sent, and you wait for the person.

### 3. A stop

150 words at most outside the code block. In this order:

1. `Stop 2 of 4 ·` the tension as a sentence, with its kind (boundary, invariant…).
2. **A concrete case**: named people, dates and amounts from the specs, showing why it matters. The same people all along.
3. **Today**: the lines of code or of spec that matter, verbatim, with the file.
4. **The options**, 2 or 3, lettered. For each: a `sketch`, what it makes the concrete case become, and what it costs.
5. **Your recommendation**, why, and what would change your mind.
6. What each option does to the next stops: adds one, removes one, changes one.
7. The progress (`✔ 1  📍 2  ○ 3`) and the controls.

Done when: the stop is sent with its controls, and you wait for the person.

### 4. Moving

```
 a, b, c     choose this option, then show the next stop
 n, next     leave this stop open, go on
 a number    that stop
 m, map      the map and the route, up to date
 a question  answered here, on the same concrete case; the options again, then wait
 other words the person's own option: take it, say what it changes, then the next stop
 other route the stops are not the right ones: another route, see Cases
```

The person always answers in the chat, the board only shows: say it once, when the board opens.

After a choice, one line says what was decided and what it changed in the route. If it contradicts an earlier choice, say so at
once and name the two. If the person says the domain works otherwise, correct the
glossary words and the stops it makes stale.

Done when: no stop is left open.

### 5. The end

If a board was started, stop it once the trace is settled, or as soon as the person stops the walk: only the server this walk started.
The walk's directory stays.

When no stop is left open, propose the plan, one table: the slices in order, each a behaviour that the user can see, with
the decision that explains each "blocked by". Two slices are called independent only if no decision links them.

Then ask where to write the trace, and write nothing in the project before the answer:

```
Decision    the choice, in the glossary's words
Because     the reason, the person's own words when they gave them
Set aside   the other options, and what would bring them back
Rule lives  context, model, method; the invariant, and where it is checked
```

New or changed glossary words and ADRs to write are listed after it. A review of the future code can read this trace to say why a
choice was made, and where the code left it.

Done when: the trace is written where the person said, and the board this walk started is stopped.

## Cases

**A walk to resume.** Asked to resume, in any words, with a walk's directory: read its `walk.md`, check that the code quoted has not changed, show the map
with what is decided, then the first open stop. Do not prepare again. Without the directory, ask for it.

**A changed mind.** On a stop already decided, a new choice replaces the old one. Take each later decision again: it holds, or it
rested on the old choice and is open again. Say it in one line per stop, with the reason (`2 holds · 3 open again: it assumed a`), keep
the old choice in `walk.md` under "Set aside", then go to the first stop open again.

**Another route.** When the person is not happy with the walk as a whole, ask what is wrong in one question, unless they said it: the
heart, the questions asked, their order, or the size. Then propose a new map and route, say what differs from the last one, and
which decisions still hold; none is dropped in silence. Wait for their word before the first stop.

## Checked by

No rule yet.

Rationale: PHILOSOPHY.md, "The domain is the lens of every design" and "Human attention is the bottleneck".
