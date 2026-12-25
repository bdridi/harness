# Philosophy

Why the kit is what it is: one belief per section, always with the same four lines. No agent loads this file; it is
for a person who discovers the harness, and for whoever changes it.

- **Belief**: what I hold to be true.
- **Technique**: what follows from it, in practice.
- **Evidence**: the synthesis in `workshop/research/` that backs it, and how solid it is; `our choice` when no study does.
- **Applied by**: the skills and rules of `kit/` that carry it.

## Human attention is the bottleneck

- **Belief**: An agent writes far faster than a person reads.
- **Technique**: Conclusion first, one form per answer, the form chosen to fit the task.
- **Evidence**: `workshop/research/cognitive-load` (solid in the lab, transposed to an agent's answers).
- **Applied by**: `skills/digest`, `skills/design-walkthrough`.

## The domain is the lens of every design

- **Belief**: A product is designed from what its user lives, never from a screen, an endpoint or a storage shape.
- **Technique**: One glossary whose words the specs, the contract, the code and the tests all speak; every business
  rule in the model that holds the data.
- **Evidence**: our choice.
- **Applied by**: `skills/ddd`, `rules/ddd`, `skills/design-walkthrough`.

## A behaviour is agreed as examples before it is built

- **Belief**: People agree on a concrete example, and misread a general statement.
- **Technique**: Given, When, Then, in the language of the business; a criterion is checkable by looking at the product.
- **Evidence**: our choice.
- **Applied by**: `rules/bdd`.

## A test asks for the code

- **Belief**: Code that no failing test asked for is code nobody can prove is needed, or right.
- **Technique**: A failing test for one behaviour, the minimal code that makes it pass, then refactoring with the tests
  green.
- **Evidence**: our choice.
- **Applied by**: `skills/tdd`, `rules/tdd`.

## Readability comes first

- **Belief**: Code is read far more often than it is written.
- **Technique**: Names that state the intent, functions that read as a story of named steps, the smallest change that
  answers the request, nothing clever.
- **Evidence**: our choice.
- **Applied by**: `skills/clean-code`, `rules/clean-code`.

## A screen is judged on the real thing, by the person who decides

- **Belief**: Nobody can agree to a screen they have not seen, with its real content, on the device it is used on.
- **Technique**: Real content, never lorem ipsum; the phone checked, never the desktop alone; done means seen.
- **Evidence**: our choice.
- **Applied by**: `skills/ux`, `rules/ux`.

## A reflex belongs to a moment

- **Belief**: What to do when things turn (a red test, a blocker, a choice that is not yours) is decided before the
  moment, not in it.
- **Technique**: A few meditations, each with a name, the moment that triggers it and what to do then; written in full
  in what every session reads, never behind a path to open.
- **Evidence**: our choice, and one measure of ours (2026-12-23): listed as paths to open, 29 agent sessions of 401
  opened one, and none at a red test or a blocker.
- **Applied by**: `meditations.md`.
