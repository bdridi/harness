---
name: ddd
description: How to design, name and structure a product after its business domain (one language, bounded contexts, where a rule lives, invariants, aggregates, value objects). Use whenever you design, plan or review a feature, or name a concept.
metadata:
  kind: declarative
  freedom: high
  invoked-by: agent
---

# DDD

## Principles

- **The domain is the lens of every design.** Start from what the user lives (their work, their money, their customers,
  their obligations), never from a screen, an endpoint or a storage shape.
- **One word, one meaning, inside a context.**
- **A rule lives with the data it needs.**
- **Simple is complex enough.** A pattern enters only when the domain asks for it.

## Cases

### A word

- Two words for one thing, or one word for two things, is fixed in the glossary first, then everywhere.
- A word missing from the glossary is a design question: name the concept and define it in the glossary before using
  it.
- A term enters the glossary with its definition, its code name and its wording on screen at the same time. The word on
  the screen and the name in the code may differ: the glossary gives the mapping, the contract keeps the code name.
- A renaming happens in the glossary first, then in the code.
- A notion with no equivalent in English (a local legal status, a national savings product) keeps its original name,
  as a loanword, in the glossary and in the code.

### A boundary

- Every behaviour belongs to one context, named after the part of the domain whose vocabulary it uses.
- A context knows of another only what that one exposes, and translates at the boundary: no model leaks into another.
- A new context is born only when a vocabulary truly diverges, never for a technical reason.

### Where a behaviour goes

Pick the first place that fits:

1. The value object or entity that owns the data (a name refuses to be blank, a result adds up its own lines, a loan
   amortises itself).
2. A domain service, when the rule is stateless and spans several models.
3. The use case, for the sequence only: never a result, never an invariant.

Never in a controller, a handler or a view. The UI collects and displays: it reads what the domain computes, it
recomputes nothing, it refuses nothing on its own. A value the screen must show and the domain does not give becomes a
field of the contract, not a computation in the front.

### An invariant

- An invariant lives inside one aggregate and is checked there, on every path that changes it.
- A rule that spans two aggregates is orchestrated by a use case, or by a stateless domain service.
- One aggregate references another by its id, never by holding it.
- A use case that writes several aggregates checks everything first, then writes.

### A value

- A concept with a rule (non-blank, amount and currency, a period) is a value object: validated at construction,
  immutable, compared by value.
- Prefer an enum or a value object to a boolean or a nullable flag when the concept may grow (`Source.USER | DEFAULT`
  rather than `isDefault`).

### Before saying a design is ready

- [ ] Every word is in the glossary
- [ ] The context of every behaviour is named
- [ ] The model that carries each behaviour is named, with its method and its effect
- [ ] Each protected invariant is stated, with where it is checked
- [ ] A derived value is computed by the model that holds the data, neither by the use case nor by the front

## Checked by

Rules `R-glossary-words`, `R-rule-in-domain`, `R-contract-domain-language`, `R-code-in-english`.

Rationale: PHILOSOPHY.md, "The domain is the lens of every design".
