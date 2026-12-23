# Catalogue: 34 forms for the terminal

Nine tasks. In each one, the reader's question points to the form. The examples are made up: keep the structure, replace
the content, and write it in the person's language.

## Know

**Sentence** · What is the answer, yes or no?

> Yes, the migration can run during the day: it locks no table.

**Key figure** · How much, and which way is it going?

```
340 ms   ▲ +62%     p95, against 210 ms last week
```

## Find

**Reference table** · What is the exact value of…?

| Variable | Default | Unit |
| --- | --- | --- |
| `TIMEOUT` | 30 | s |
| `RETRIES` | 3 | attempts |

**Sheet** · What goes in which slot?

```
payment service
  role        charges the card, issues the receipt
  input       POST /payments
  depends on  orders database, bank provider
  team        Checkout
```

**List** · What are the items?

- Three services read the table: `orders`, `billing`, `export`.
- Only one writes to it: `orders`.

**Glossary** · What does this term mean?

- **Idempotent**: running the call again changes nothing after the first time.

## Compare

**Options × criteria** · Which option wins, and on what?

| | Setup | Cost per month | Rollback |
| --- | --- | --- | --- |
| **Postgres** ◀ advised | 1 day | €0 | easy |
| Redis | 3 days | €40 | easy |
| Kafka | 2 weeks | €300 | hard |

**Before / after** · What changes?

```
                before          after
  unpaid order  shipped    ──▶  refused (409)  ◀ breaks callers
  paid status   a boolean  ──▶  a dated payment
```

**Aligned bars** · Which is the largest, by how much?

```
Time per step, in seconds
  tests     ■■■■■■■■■■■■■■■■■■■■■■■■■■■■  280  ◀ 70% of the total
  build     ■■■■■■■■                       80
  lint      ■■■■                           40
```

**Line** · Which way is it moving?

```
Incidents per week: divided by more than four in six weeks
  w1  ■■■■■■■■■  9
  w2  ■■■■■■■    7
  w3  ■■■■■■■■   8
  w4  ■■■■■      5  ◀ alerts set up
  w5  ■■■■       4
  w6  ■■         2
```

**Two-axis matrix** · Where does each item sit on two criteria?

```
                 little effort         │  a lot of effort
  high impact    image cache  ◀ first  │  cart redesign
                 ──────────────────────┼──────────────────────
  low impact     rename the logs       │  change framework
```

**Heat grid** · Where does it concentrate? (a pattern over many cells; for exact gaps, take the bars)

```
Errors per hour
         9:00    11:00   14:00   17:00
  Mon    ░  2    ░  1    ▒  8    ░  3
  Tue    ░  1    ░  2    ▓ 21    ▒  9    ◀ always around 14:00
  Wed    ░  0    ░  3    ▓ 18    ░  4
```

**Annotated diff** · What changed in the code?

```diff
- if (order) ship(order)
+ if (order.payment) ship(order)
```

An order without a payment no longer ships.

## Follow

**Numbered steps** · What to do, in what order?

1. Back up the database: `pg_dump shop > before.sql`
2. Run the migration: `make migrate`
3. Check: `make smoke` must end with `ok`

**Swimlanes** · Who does what, in what order?

```
     customer           │  shop                 │  bank
  1  confirms the cart  │                       │
  2                     │  requests the charge  │
  3                     │                       │  accepts or refuses
  4                     │  confirms the order   │
```

Cells longer than about 20 characters: a markdown table with the same columns.

**Sequence** · Which messages, between whom?

```
client           api            payment
  │                │                │
  ├─ order ───────▶│                │
  │                ├─ charge ──────▶│
  │                │◀────── refusal ┤   ◀ the error starts here
  │◀──── error 402 ┤                │
```

Four actors at most, and labels of one to three words. Beyond that, one message per line:
`1  client  ── order ──▶  api`.

**Timeline** · What happened, and when?

```
14:02  v2.3 deployed
14:05  first 500 errors
14:11  alert received         ◀ 6 min with nobody aware
14:18  rolled back to v2.2
```

**Path** · What comes before what, and what blocks?

```
done      database schema
done      read API
ongoing   write API
blocked   payment screen   ◀ waits for the provider's key
to come   release          (after the payment screen)
```

## Understand

**Map** · Who talks to whom?

```
website
  └─ calls ──▶ api
                ├─ writes to ──▶ database
                └─ publishes to ──▶ queue      ◀ the only async link
                                      └─ wakes ──▶ stock
```

When links cross or come back, write one link per line: `a ── verb ──▶ b`.

**Hierarchy** · What contains what?

```
platform
├─ sales
│  ├─ orders
│  └─ billing
└─ logistics
   └─ stock
```

**States** · Which states does an object go through?

```
created ── payment accepted ──▶ paid ── parcel handed over ──▶ shipped
  └─ 24 h without payment ──▶ cancelled
```

**Loops** · Which feedback comes back, at what pace?

```
every sprint      customer demo   "is it the right product?"
  every PR        review          "is it built right?"
    every commit  tests           "does it work?"
```

**Causal chain** · Why does it happen?

```
timeout cut to 2 s                ◀ the cause to fix
  └─ fails ──▶ slow payments
       └─ trigger ──▶ a retry
            └─ reserves twice ──▶ wrong stock
```

**Worked example** · What does it give on a real case? (one complete, correct case, before the general rule)

```
Worked example: a 15% discount
  cart             €120
  loyal customer?  yes  ──▶ first condition met
  over €100?       yes  ──▶ second condition met
  discount         15% of €120 = €18
  to pay           €102
```

## Decide

**Recommendation** · What do you advise, and why?

> **Your call**: keep Postgres. It is enough for your volume and there is nothing to install.
> I would change my mind above 1,000 messages per second.

**Decision tree** · In my case, what should I do?

```
Does the data leave the EU?
├─ no ───▶ go ahead
└─ yes ──▶ Is a standard contract signed?
           ├─ yes ──▶ go ahead
           └─ no ───▶ ask the DPO
```

**Decision table** · Which rule for which combination?

| Loyal customer | Cart > €100 | Discount |
| --- | --- | --- |
| yes | yes | 15% |
| yes | no | 5% |
| no | yes | 5% |
| no | no | none |

**For and against** · What speaks against it? (each line opens with `+` or `-`, the `+` first; only real arguments; the heaviest one carries the accent)

```
For and against: moving to ZGC
  + for       very short pauses, even with a large heap
  - against   more memory and CPU            ◀ weighs the most here
  - against   no measure shows that the pauses hurt you
```

## Verify

**Evidence beside the claim** · What proves it?

```
the tests pass              ←  I ran `make test`: 212 passed, 0 failed
the old client still works  ←  inferred from the schema, not tried  ◀
```

**Checklist** · What is done, not done, not checked? (`✗` only for what failed)

```
✓  done         migration written and reviewed
✓  done         tests green
·  not done     documentation
⚠  not checked  duration on the production database: the risk left
```

**Annotated screenshot** · Where is the defect on the screen? (in the terminal: the place, then the defect)

```
top right         the "Pay" button leaves the screen below 380 px
under the total   the VAT is missing
```

## Locate

**Status line** · What is done, what is next, what is awaited?

```
done    the API
next    the payment screen
needed  the provider's key   ◀ from you
```

After a long task or an absence, open with what changed:

> **Since your last message**: the API is done, and one test I had called green was not.

**Progress board** · Where is each item?

| Item | State | Next |
| --- | --- | --- |
| API | done | |
| Payment screen | blocked | get the key ◀ |
| Emails | to come | after the payment |

Several projects: one group each, the ones that need the person first.

```
shop      needs you: 1 decision
  ⚠  #254 refund-rounding    waits for your choice: round up or down
  ✓  #251 cart-cache         merged

billing   on track
  ·  #88 invoice-pdf         in review
  ✓  #85 vat-by-country      merged
```

## See a screen

**Mockup** · What will the screen look like? (in the terminal: a sketch, no frame)

```
Cart (3 items)
  Keyboard                   1    €89
  Mouse                      2    €58
  ------------------------------------
  Total                          €147

  [ Keep shopping ]   [ Pay ]  ◀ main action
```
