// @ts-check
// What the camera frames at a step: the spot, with what it links to while the code stays easy to
// read; the whole board when the step has no spot. Code is never shown too small to read: when the
// spot does not fit, the camera stays on what the step is about, and the person drags to the rest.

import { easeInOutCubic, lerp } from "./geometry.js";
import { withNeighbours } from "./spotlight.js";

/** @typedef {import("./types.js").State} State */
/** @typedef {import("./types.js").PlacedBox} PlacedBox */
/** @typedef {{ x: number, y: number, width: number, height: number }} ViewBox its top-left corner and size */
/** @typedef {{ width: number, height: number }} Screen the board's room on the page, in pixels */

const EMPTY_BOARD = { x: 0, y: 0, width: 1400, height: 800 };
// The bottom room is the deeper one: the nav bar sits there.
const CLOSE_UP_ROOM = { sides: 50, top: 70, bottom: 120 };
const WHOLE_BOARD_ROOM = { sides: 90, top: 110, bottom: 150 };
// Board units per pixel. Code is 15 units high: 12 pixels at 1.25, 10 at 1.5.
const EASY_TO_READ = 1.25;
const STILL_READABLE = 1.5;

/**
 * @param {State} state
 * @param {Screen} screen
 * @returns {ViewBox}
 */
export function frameOf(state, screen) {
  const all = state.layout.boxes, near = withNeighbours(state.spot, state.layout.links);
  const spotted = all.filter(box => state.spot.has(box.name));
  if (!all.length) return EMPTY_BOARD;
  if (!spotted.length) return around([...all, ...[...state.layout.contexts, ...state.layout.repositories].map(context => context.contour)], WHOLE_BOARD_ROOM);
  const withLinked = around(all.filter(box => near.has(box.name)), CLOSE_UP_ROOM);
  if (unitsPerPixel(withLinked, screen) <= EASY_TO_READ) return withLinked;
  const spot = around(spotted, CLOSE_UP_ROOM);
  if (unitsPerPixel(spot, screen) <= STILL_READABLE) return spot;
  const subject = /** @type {PlacedBox} */ (spotted.find(box => box.name === [...state.spot][0]) ?? spotted[0]);
  return readablePartOf(spot, around([subject], CLOSE_UP_ROOM), screen);
}

/** How wide an open box and its options may be, side by side, and still be read together. @param {Screen} screen @returns {number} in board units */
export const readableWidth = screen => screen.width * STILL_READABLE - 2 * CLOSE_UP_ROOM.sides;

/** @param {ViewBox} frame @param {Screen} screen */
const unitsPerPixel = (frame, screen) => Math.max(frame.width / screen.width, frame.height / screen.height);

/** As much of the frame as can be read, the subject in it from its top left corner. @param {ViewBox} frame @param {ViewBox} subject @param {Screen} screen @returns {ViewBox} */
function readablePartOf(frame, subject, screen) {
  const [x, width] = span(frame.x, frame.width, subject.x, subject.width, screen.width * STILL_READABLE);
  const [y, height] = span(frame.y, frame.height, subject.y, subject.height, screen.height * STILL_READABLE);
  return { x, y, width, height };
}

/**
 * @param {number} start @param {number} length the frame's
 * @param {number} from @param {number} size the subject's
 * @param {number} room
 * @returns {[number, number]} where to start and how much to show
 */
function span(start, length, from, size, room) {
  if (length <= room) return [start - (room - length) / 2, room];
  const centred = from - Math.max(0, room - size) / 2;
  return [Math.max(start, Math.min(start + length - room, centred)), room];
}

/**
 * @param {import("./geometry.js").Rectangle[]} boxes
 * @param {{ sides: number, top: number, bottom: number }} room
 * @returns {ViewBox}
 */
function around(boxes, room) {
  const left = Math.min(...boxes.map(box => box.x - box.width / 2));
  const right = Math.max(...boxes.map(box => box.x + box.width / 2));
  const top = Math.min(...boxes.map(box => box.y - box.height / 2));
  const bottom = Math.max(...boxes.map(box => box.y + box.height / 2));
  return {
    x: left - room.sides,
    y: top - room.top,
    width: right - left + 2 * room.sides,
    height: bottom - top + room.top + room.bottom,
  };
}

/**
 * The camera's way from one frame to the next. Between two bounded contexts it first steps back
 * until both are in view, then goes in: the reviewer sees which one they leave and enter.
 * @param {ViewBox} from
 * @param {ViewBox} to
 * @param {boolean} throughBoth
 * @returns {(progress: number) => ViewBox}
 */
export function travel(from, to, throughBoth) {
  if (!throughBoth) return progress => viewBoxBetween(from, to, easeInOutCubic(progress));
  const both = union(from, to);
  return progress => progress < .5
    ? viewBoxBetween(from, both, easeInOutCubic(progress * 2))
    : viewBoxBetween(both, to, easeInOutCubic(progress * 2 - 1));
}

/** @param {ViewBox} a @param {ViewBox} b @returns {ViewBox} */
function union(a, b) {
  const x = Math.min(a.x, b.x), y = Math.min(a.y, b.y);
  return { x, y, width: Math.max(a.x + a.width, b.x + b.width) - x, height: Math.max(a.y + a.height, b.y + b.height) - y };
}

/** @param {ViewBox} from @param {ViewBox} to @param {number} eased @returns {ViewBox} */
const viewBoxBetween = (from, to, eased) => ({
  x: lerp(from.x, to.x, eased),
  y: lerp(from.y, to.y, eased),
  width: lerp(from.width, to.width, eased),
  height: lerp(from.height, to.height, eased),
});
