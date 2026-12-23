// @ts-check
// The board: a whiteboard the agent drives. Every second it re-reads the scene and the directed
// step the agent wrote; the reviewer only walks the steps.

import { grammar } from "../grammar.js";
import { BoardView } from "./board-view.js";
import { readableWidth } from "./camera.js";
import { directedMove, directedStep } from "./direction.js";
import { FileSheet } from "./file-sheet.js";
import { readHash } from "./hash.js";
import { layoutWith } from "./layout.js";
import { Legend } from "./legend.js";
import { Navigation } from "./navigation.js";
import { architectureOf, filePaths, parseScene, repositoriesOf, ringsOf } from "./scene.js";
import { readFiles, readScene, readStepFile } from "./server.js";
import { walkStates, wholeCast } from "./walk.js";

const POLL_MS = 1000;
const RESIZE_REST_MS = 200;

const sheet = new FileSheet(/** @type {HTMLElement} */ (document.getElementById("file")));
const legend = new Legend(/** @type {HTMLElement} */ (document.getElementById("legend")));
const board = new BoardView(/** @type {Element} */ (document.getElementById("board")), grammar, {
  goToStep: step => navigation.open(step),
  close: () => navigation.close(),
  showCore: (module, hunk, callees) => sheet.showCore(module, hunk, callees),
  showSymbol: (module, symbol, callees) => sheet.showSymbol(module, symbol, callees),
});
const navigation = new Navigation(board, sheet, legend);

/** @type {string | null} */
let shownScene = null;
/** @type {number | null} */
let lastDirected = null;

async function refresh() {
  const [scene, stepFile] = await Promise.all([readScene(), readStepFile()]);
  const directed = directedStep(stepFile);
  const move = directedMove(lastDirected, directed);
  if (scene !== shownScene) await showScene(scene, move);
  else if (move !== null) navigation.go(move);
  lastDirected = directed;
}

/**
 * @param {string} scene
 * @param {number | null} move where the agent directs the board, if it just did
 */
async function showScene(scene, move) {
  const isFirstLook = shownScene === null;
  const files = await readFiles(filePaths(parseScene(scene)));
  sheet.files = files;
  const states = statesOf(scene, files);
  legend.show(states);
  if (isFirstLook) openWalk(states, files, move);
  else navigation.walk(states, files, { step: move ?? navigation.position, instant: false });
  shownScene = scene;
}

/** @param {string} scene @param {Map<string, import("./types.js").BoardFile>} files */
function statesOf(scene, files) {
  const steps = parseScene(scene);
  return walkStates(steps, grammar, layoutWith(files, {
    zones: Object.keys(grammar.zones), architecture: architectureOf(scene) ?? grammar.architecture, rings: ringsOf(scene) ?? grammar.rings, cast: wholeCast(steps), repositories: repositoriesOf(scene),
    room: readableWidth(board.screen),
  }));
}

/** A new width may put the options under their host, or back beside it; when nothing moves, nothing is touched. */
function layAgain() {
  if (shownScene === null) return;
  const states = statesOf(shownScene, navigation.files), boxesOf = (/** @type {import("./types.js").State[]} */ some) => JSON.stringify(some.map(state => state.layout.boxes));
  if (boxesOf(states) !== boxesOf(navigation.states)) navigation.walk(states, navigation.files, { step: navigation.position, instant: true });
}

/** @type {ReturnType<typeof setTimeout> | undefined} */
let resizing;
addEventListener("resize", () => {
  clearTimeout(resizing);
  resizing = setTimeout(layAgain, RESIZE_REST_MS);
});

/**
 * The agent's directed step wins over the address; the address holds when the agent wrote none.
 * @param {import("./types.js").State[]} states
 * @param {Map<string, import("./types.js").BoardFile>} files
 * @param {number | null} directed
 */
function openWalk(states, files, directed) {
  const { step, flag } = readHash();
  navigation.walk(states, files, { step: directed ?? step, instant: true });
  board.openAtLoad(flag);
}

async function poll() {
  try {
    await refresh();
  } catch (error) {
    // The server may be away for a moment: the board keeps what it shows and looks again.
    console.warn(error);
  }
  setTimeout(poll, POLL_MS);
}

poll();
