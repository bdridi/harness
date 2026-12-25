---
name: clean-code
description: How to write code the next person reads without effort. Use whenever you write, change or review code.
metadata:
  kind: declarative
  freedom: high
  invoked-by: agent
---

# Clean code

## Principles

- **A reader understands a function from its name and its body, without opening another file.**
- **A function tells one story, at one level of detail.**
- **The plain version wins over the clever one.**
- **The change is the smallest one that answers the request.**

When no case below fits, go back to these four and choose what a new reader would follow fastest.

## Cases

### A name

A name says what the thing is for, not how it is built. A name that needs a comment is the wrong name.

```python
# before
def proc(d, f=True): ...

# after
def cancel_order(order, notify_customer=True): ...
```

### A function that mixes levels

A public function reads as a story of named steps; the details go down into private functions with names of their own.
Pull the detail out until the body reads as steps of the same size.

```python
# before
def close_month(ledger):
    total = 0
    for entry in ledger.entries:
        if entry.date.month == ledger.month and not entry.void:
            total += entry.amount
    ledger.archive(total)

# after
def close_month(ledger):
    ledger.archive(total_of(entries_of_the_month(ledger)))
```

### A clever line

A line that needs a comment to say how it works is rewritten, not commented.

```python
# before
flags = sum(1 << i for i, on in enumerate(options) if on)

# after
enabled = [option for option in options if option.enabled]
```

### A comment

A comment says why, when the code cannot: a constraint from outside, a trap, a decision. A comment that repeats the
code is deleted.

### The same code twice

Two pieces of code are duplicates when they change for the same reason. Give them one home. Two pieces that look alike
but change for different reasons stay apart: merging them ties two decisions together.

### Code that nothing calls

Delete it, with its tests. Version control keeps it.

### A change that grows

A rename, a move or a tidy the request did not need waits. Name it in your report, do not do it. A tidy that makes the
change easy comes first, in a commit of its own.

## Checked by

Rules `R-intent-names`, `R-no-clever-code`, `R-no-dead-code`, `R-smallest-change`.

Rationale: PHILOSOPHY.md, "Readability comes first".
