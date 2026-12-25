---
name: tdd
description: The test-first cycle, one behaviour at a time (red, green, refactor). Use whenever you add or change a behaviour in code that has tests, or fix a bug.
metadata:
  kind: procedural
  freedom: low
  invoked-by: agent
---

# TDD

Follow the steps in order, once per behaviour. A step is over when its `Done when` is true, not before.

## Principles

- **A test asks for the code.** No production code exists before a test that fails without it.
- **One behaviour at a time.** A test names one behaviour and fails for one reason.
- **The design changes only on green.**

## Steps

### 1. Red

Write one test, for a single behaviour, in the words of that behaviour. Run it and read the failure whole.

Done when: the test fails on its assertion about the behaviour.

### 2. Green

Write the minimal code that makes this test pass. Nothing the test did not ask for.

Done when: this test passes, and every other test still does.

### 3. Refactor

Tidy the code and the tests you just touched: names, duplication, levels of detail. Change no behaviour, and run the
tests after each move.

Done when: the tests are green and you would not tidy further inside this change.

### 4. Next

Take the next behaviour of the task and go back to step 1.

Done when: every behaviour the task adds or changes has its test.

## Cases

- **The test passes at once**: it proves nothing yet. Break the code on purpose or check the assertion, until you have
  seen it fail.
- **The test fails for another reason** (a typo, a missing import, a wrong setup): fix that and run again. Step 1 is not
  over.
- **A bug**: step 1 is a test that reproduces it. It fails on the bug, then the fix makes it pass.
- **Code with no test around it**: first write a test that pins down what the code does today, then start the cycle.
- **A test that is hard to write**: the code is telling you about its design. Say so, do not work around it with a
  test that checks less.
- **A test that depends on another, or on the order**: give it its own setup. Each test passes alone.
- **A surviving mutant**, when the project runs a mutation tool: it is a behaviour no test pins down. Kill it with the
  smallest unit test that fails on the mutant, never an end-to-end test. An equivalent mutant (no test can tell it
  from the code) is excluded in the tool's own config, with its reason written next to it. Do not exclude a survivor to
  save writing a test.

## Checked by

Rules `R-red-test`, `R-independent-tests`.

Rationale: PHILOSOPHY.md, "A test asks for the code".
