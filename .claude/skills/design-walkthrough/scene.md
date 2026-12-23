# The scene's language

The scene is the text file the board draws from; the server printed its path. Write it whole before the opening turn, then again after each choice. Rewrite it when the walk's file changes. The step file beside it holds one number, the step the board shows: `0` is the map.

Each `--- title` opens a step; the title is the question the stop asks. A step is about the module it opens: that box carries the step's number.

```
 these lines add to what is already drawn
   name : zone [in C] [is K] [lane L] [under M] [beside M] [role] [~ symbol]
                          a module, placed near its zone (board/grammar.js)
                          in C      its bounded context: one contour per context, never overlapping
                          is K      what it is in DDD terms, see below; K? when you infer it
                          lane L    its peer flow; lanes stack across the flow
                          under M   a utility or a detail of M, just below it
                          beside M  an option, just right of the M it would change
                          role      heart, ripple (must follow the heart), sketch (not written yet); none: unchanged
                          ~ symbol  for context, what its "show code" opens on: Order.subtotal
   name = path            the module's file, from the repository's root; several modules
                          may share one (several repositories: see below)
   from > to [: label] [~ symbol]
                          a link; the label names what of it the change touches:
                          one call site: its name; else a verb of the domain; a plain use: no label;
                          `implements`, that very word: `from` implements the interface `to`
                          ~ symbol: what the code of `from` calls, when the label does not name it
   A => B : X | Y         context A depends on context B: A is downstream and plays X, B upstream, Y
   name @ x,y             a rough place in board units, overriding the zone
   - name                 the module leaves

 these lines hold for their step only
   open name              the box shows the indented lines under it, up to the first blank line;
                          each line: a sign column (+, - or blank), a space, the code
   @ name name            the camera frames these, the rest fades

 # starts a comment, outside the lines under "open"
```

A whole example is in [board.md](board.md).

### Names

- A box of code that exists has its exact name in the code, `Wealth`, `LifeEventChoices`: the class, or the file when it holds no class
  of that name. Never translated, shortened or put in another case. Two of the same name: add the context, `Asset-fiscal`.
- One box per class or interface, even when a file holds several: four ports in one file are four boxes with the same path.
- Only a sketch has a free name. Words for people go in the step's title and the chat.

### Layers: draw what the project has

`in C` names whatever the project is cut into: a bounded context, a module, a package. Each one is then drawn as what it has, and
a tidy context may stand beside a messy one:

| What the project has | What to write | What is drawn |
| --- | --- | --- |
| hexagonal architecture | zones `api`, `entry-ports`, `application`, `domain`, `ports`, `spi` | one hexagon, the domain a zone in its middle, the ports astride its border, the adapters outside: driving left, driven right |
| onion architecture | first line `architecture onion : infrastructure > application > domain`, its own ring names, outermost first; each zone is a ring | rings, the core in the centre; what implements a `port` or a `repository` on the right |
| other layers | its own words: `controller`, `service`, `repository`… | one band per zone, in order of appearance |
| modules without layers | `in C` alone, no zone | a plain frame, boxes along their links |
| nothing of the sort | neither | boxes and links |

- `entry-ports` holds the ports the app is called by, on the border's left; `ports` those it calls out by, on its right. A driven
  adapter in `spi` points to the port it implements, a use case to the entry port it implements: both links are labelled
  `implements`, and drawn dashed with a hollow head. Without that label, the arrow reads as a call.
- With nothing outside nor on the border, the hexagon would say nothing: the context gets bands by itself. Never add an adapter
  only to see the hexagon.
- `architecture layers` alone on a line keeps bands when the zones happen to have the hexagon's names.
- Never tidy the picture: a rule that sits in a controller is drawn in the controller. A layer the project does not have, or a
  file whose place is unclear, is left without a zone rather than guessed; say it in the chat when it matters to the decision.
- `lane` and `@ x,y` place boxes only when no box has an `in C`. With them, the board orders each layer to uncross the links.

The person moves the board by dragging its background (or anywhere with the right button), zooms with a pinch or ctrl + wheel, and
comes back with `0`. An open box closes with its × or `Esc`, back to where the click came from.

### Several repositories

When the server was started with several `--repo`, before the first step:

```
repo flownest-web : web
repo flownest-api : wealth fiscal
```

- One line per repository, its folder's name, then its contexts: they stand together in a grey frame. A context belongs to one
  repository only; a front without contexts gets one, `in web`.
- Every path then starts with that folder's name: `page = flownest-web/src/app/page.tsx`.
- Draw each repository that the need touches, and the links between them: the screen, the contract it reads, the engine. One whose
  code is not written yet shows its sketch.

### Calls

In an open box, the call to each box it links to is highlighted, and the end of the line names that box; the whole-file sheet does the
same. The board looks for the link's `~ symbol`, else its label when it is a single name, else the other box's name or its file's. So:
label a link with the method called, and let the caller's `open` include the line that calls. When a call matters and stays
unmarked, or the wrong word is marked, add `~ symbol`.

### Bounded contexts and DDD kinds

Leave `in`, `is` and `=>` out when the project does not think in these terms.

- `in C`: the context that owns the code, read from its package. With two contexts or more, "next" steps back to show both, then
  goes into the one the step is about; the nav bar names it.
- `is K`: `aggregate`, `entity`, `value`, `enum`, `service` (domain service), `factory`, `event`, `repository`, `port`, `adapter`,
  `use-case`. Read the project's own annotation first (`@DomainModel(ModelType.ENTITY)`, `@Adapter`, `@UseCase`). None: infer it
  from the code, and write the doubt, `is value?`. Another word is accepted, without a symbol. A sketch says what it would be.
- `A => B : X | Y`: read the pattern in the code that crosses the border, never in the names alone.

| Letters | What shows it in the code |
| --- | --- |
| `ACL` | the downstream translates the other's types into its own, usually in an adapter |
| `CF` | conformist: the downstream uses the other's types as they are |
| `OHS`, `PL` | the upstream offers one door to every client (`OHS`), with types made to be shared (`PL`) |
| `CS` | customer / supplier: the upstream plans with the downstream's needs; only the team can tell |
| `SK`, `P` | shared kernel, partnership: no direction, written alone, `A => B : SK` |

  Several on one side: `OHS PL`. Inferred: `CF ?`. The boxes' own links still say who calls whom.

The legend (`L`) explains only what the walk shows: never describe the colours in the chat.

- The lines under `open` are the stop's core, copied from the file character for character: the board finds them in the file by matching, and the person judges what is there. Cutting down to the smallest part that carries the stop is allowed; rewording is not: no renamed variable, no fixed indentation, no line joined.
- A stop over several files opens several boxes in its step.
- A context module is drawn only when the stop cannot be understood without it: what calls the changed code, what it calls.
- A module is placed once, the first time it shows, and keeps its place for the whole walk.

### Room on the screen

At a stop, the camera shows the open boxes side by side and never makes the code smaller than 10 pixels: what does not fit is reached
by dragging. So keep an `open` block short and narrow: only the lines the choice is about, and in a sketch, lines of 70 characters at
most. The legend is open on the map and folded at the stops.
