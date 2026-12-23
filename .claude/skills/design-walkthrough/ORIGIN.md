# Origin of the board

`board/` and `scene.md` started from https://github.com/JosianChevalier/claude-home, `skills/review-walkthrough`, commit
`65544e8775480b988cf9aefe7caf55d9199312e7` (2026-12-19). The source repository had no licence file on 2026-12-22: ask its
author before publishing this copy.

Changes from the source:

- `board/`, for the options: the role `sketch`, the placement `beside M`, and a block with no `+` or `-` no longer
  loses its first two characters.
- `board/`, for DDD projects: `in C`, `is K` and `A => B : X | Y` (`src/contexts.js`, `src/kinds.js`), the two-beat camera between
  contexts, and the legend (`src/legend.js`), which every walk now shows. What exists is green in a design walk only.
- `board/`, for every walk: links are right-angled and go round the boxes (`src/router.js`, `src/routed-links.js`), the board is moved
  by hand (`src/pan.js`), an open box closes. With `in C`, boxes are put away by layer (`src/context-layout.js`, `src/ordering.js`).
- `board/`, for every walk: the legend is sorted by question, and an open box highlights its calls to the other boxes (`src/calls.js`).
- `board/`, for hexagonal projects: one hexagon, the ports astride its border (`entry-ports`, `ports`), bands when nothing is outside.
- `board/`, for a product in several repositories: `--repo` (`server/repositories.js`) and one frame per repository.
- `board/`, for the options: hidden on the map, under their host in a narrow window; `implements` has its own arrow.
