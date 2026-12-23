# The board, for a design

A browser page beside the chat, served from [board/](board/): the code of today on the left, one
box per option on its right. What exists is green; an option is dashed, amber and tagged "sketch". Only when the person asks for it. Read [scene.md](scene.md) before writing a scene.

## Prepare

1. From the root of the repository whose code is shown, in the background:

       node <this skill's directory>/board/serve.mjs --walk <the walk's directory>

   When the need touches several repositories, or the code is not in the current one, name each: `--repo <dir> --repo <dir>`. All
   of them go on the same board, see "Several repositories" in `scene.md`.

   It prints the URL and the two files to write, the scene and the step. Give the URL to the person. Keep the
   task's id: this server is stopped at the end of the walk. On a resumed walk, start it again on the same directory.
2. Write the scene, one step per stop. Write `0` in the step file for the map, the stop's number to go to it.
3. Look at how the project is really cut, and draw that: a hexagon, an onion, its own layers, plain modules, or just boxes. See "Layers: draw
   what the project has" in `scene.md`. A design may propose a cleaner place for a rule: as a sketch, with
   its cost, never as if the project were already so.
4. Give each module its context and its DDD kind, and each pair of contexts its pattern: `in C`, `is K`, `A => B : ACL | OHS PL`,
   see "Bounded contexts and DDD kinds" in `scene.md`. A sketch says the kind it would have: that is
   often what the options differ by.

## The scene

```
--- Who holds what the spouse brings?
HouseholdComposition : domain in wealth is value heart
HouseholdComposition = src/main/kotlin/.../HouseholdComposition.kt
Wealth : domain in wealth is aggregate ripple
Wealth = src/main/kotlin/.../Wealth.kt
Wealth > HouseholdComposition
open HouseholdComposition
    fun marryWith(spouse: Adult): HouseholdComposition = marry().copy(adults = adults + spouse)
option-a : domain in wealth is value beside HouseholdComposition sketch
open option-a
    fun marryWith(spouse: Adult, brings: Belongings): HouseholdComposition
option-b : domain in wealth is aggregate beside HouseholdComposition sketch
open option-b
    fun welcome(spouse: Owner, brings: List<Asset>)

--- The next stop, after option a was chosen
- option-a
- option-b
```

- `name = path` only for a file that exists: it gives the box its button to the whole file. A sketch never has one.
- `beside M` puts a box just right of M; several are stacked in the scene's order, under M when the window is too narrow.
- Open first the box that the options stand beside: it carries the stop's number, and the camera stays on it when not everything fits.
- The map never shows an option (`beside`): it is told at its stop.
- The lines under `open` are indented and hold no blank line: a blank line ends the block, and a line
  that is not indented is read as a new box. Code of today is copied character for
  character; the board finds it in the file.
- An option leaves with `- name` at the next step. What was chosen may stay, as a
  `sketch` under its real name and without `beside`: the map then shows it.
- After each choice, rewrite the steps that follow. A stop already decided is rewritten only when the person changes their mind on it,
  with the stops this opens again; another route rewrites the whole scene, and the step goes back to `0`.
- When a stop is about who calls whom, open the caller on the line that calls: the board highlights the call, see "Calls" in
  `scene.md`.

In the chat, the stop then leaves out the code: the tension, the concrete case, the options in one line each, the recommendation, the
controls.
