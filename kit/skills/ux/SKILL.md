---
name: ux
description: How to design what a person sees and does (journeys, flows, screens, mockups), and to agree a screen on a throwaway preview, on desktop and on phone, before it is coded. Use whenever you design, change or review a screen or a journey.
metadata:
  kind: declarative
  freedom: medium
  invoked-by: agent
---

# UX

## Principles

- **Understand what the person lives before drawing anything.**
- **Once a screen exists, the product is its reference**: the real UI, never a mockup kept beside it.
- **A screen is judged on the real thing, by the person who decides.**

## Format

### The phone checklist

Run it on every screen before it is shown. A screen is never agreed from the desktop alone.

- [ ] What must be seen without scrolling is seen at 390 x 664 and 412 x 780
- [ ] Every gesture and its effect are on screen together
- [ ] No action appears twice at once (a fixed bar and a card with the same button)
- [ ] The person knows where they are without scrolling back up
- [ ] Touch targets are at least 44 px high

## Cases

### Which level you are asked for

| Altitude | Question | We talk about | Not about |
| --- | --- | --- | --- |
| **Journey** | What does the person live, and why? | intentions, key moments, emotions, ways in and out | screens, buttons, fields, api |
| **Flow** | Through which steps? | steps, branches, states (empty, loading, error, refusal) | layout, exact wording |
| **Screens** | Which screens, shared by which journeys? | inventory, role of each, navigation | style |
| **Mockup** | What does this screen look like? | hierarchy, real content, what is seen first | colours, design system |

Stay at the level asked: a lower-level detail is noted for later, not discussed now. Go down only when the level above
is stable.

### What is easily missed

- **Person**: who they really are, what worry or project they come with, not what the product would like them to want.
- **Key moment**: where they understand the value, where they may drop out, what brings them back.
- **Trust**: show what is estimated and what comes from them; never make them feel guilty.
- **Friction**: what is asked before any value is given (an account, a long form); "I don't know" is always an accepted
  answer.
- **States**: first use, return, loading, error, refusal from the domain, a worrying result.
- **Language**: everyday words from the glossary, no jargon.
- **Context**: mobile first; accessibility (contrast, screen readers, nothing carried by colour alone).

### A new screen: low fidelity

- One self-contained HTML file per screen, greyscale, no dependency, mobile width first (about 390 px), desktop when
  needed.
- The states that matter in the same file, with short notes saying why an element is there.
- No high-fidelity mockup: a hand-drawn one becomes a second source of truth that drifts from the code.

### A change to a screen: the throwaway preview

Offered for a change that is not trivial, never required.

- A dev-only page of the product, built from its real components, fed by named fake-data states (`alice-first-use`,
  `bob-in-the-red`) in the shape of the contract. Never the real backend, never in the production build, never merged.
- Replay every state and transition yourself, and run the phone checklist, before showing it: the feedback must be
  about the design, not about bugs in the preview.
- Show it on desktop, real size, one view per state, and say how to open it on a phone.
- Iterate until an explicit yes or a skip.

### After the yes

- The preview is a reference for the visual intent until the screen is built, not beyond: then the product is the only
  one.
- What must stay true of a screen is written as a criterion, never kept as a screenshot.
- Nobody compares to the pixel. A build that departs from the preview for a reason says where and why.

## Checked by

Rules `R-done-means-seen`, `R-real-content`, `R-phone-checklist`.

Rationale: PHILOSOPHY.md, "A screen is judged on the real thing, by the person who decides".
