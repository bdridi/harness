// @ts-check
// How big a box is, closed or open on its code. The fonts repeat style.css: text is measured
// here before it is drawn there.

import { calledLabel, callsIn } from "./calls.js";
import { SYMBOL_SIZE, readKind } from "./kinds.js";
import { textWidth } from "./text-width.js";
import { signedLine } from "./word-diff.js";

/** @typedef {import("./types.js").BoardFile} BoardFile */

export const NAME_FONT = "600 20px system-ui, sans-serif";
export const CODE_FONT = "15px ui-monospace, Menlo, monospace";
export const KIND_FONT = "13px system-ui, sans-serif";
export const KIND_GAP = 7;
export const BUTTON_FONT = "13px system-ui, sans-serif";

export const HEAD_HEIGHT = 48;
export const LINE_HEIGHT = 22;
export const PADDING = 18;
export const BUTTON_HEIGHT = 26;
export const CALL_FONT = "600 13px system-ui, sans-serif";
export const CALL_GAP = 16;
const CLOSED_HEIGHT = 64;
const CLOSED_MIN_WIDTH = 150;
const NAME_ROOM = 56;
const HEAD_ROOM = 24;
const BUTTON_ROOM = 20;

/**
 * @param {string} name
 * @param {string[] | undefined} hunk the core lines when the box is open
 * @param {BoardFile | undefined} file
 * @param {string} [kind] what it is in DDD terms
 * @param {import("./types.js").Callee[]} [callees] its lines that call one say so at their end
 */
export function boxSize(name, hunk, file, kind, callees = []) {
  const closedWidth = Math.max(CLOSED_MIN_WIDTH, textWidth(name, NAME_FONT) + NAME_ROOM, kindWidth(kind) + NAME_ROOM);
  if (!hunk) return { width: closedWidth, height: CLOSED_HEIGHT };
  const calls = callsShown(hunk, callees);
  const calledWidth = (/** @type {number} */ index) => calls[index].length ? CALL_GAP + textWidth(calledLabel(calls[index]), CALL_FONT) : 0;
  const codeWidth = Math.max(0, ...hunk.map((line, index) => textWidth(line, CODE_FONT) + calledWidth(index))) + 2 * PADDING;
  return {
    width: Math.max(closedWidth, codeWidth, headWidth(name, file, kind)),
    height: HEAD_HEIGHT + hunk.length * LINE_HEIGHT + PADDING,
  };
}

/** A removed line calls nothing any more. @param {string[]} hunk @param {import("./types.js").Callee[]} callees */
export const callsShown = (hunk, callees) =>
  callsIn(hunk.map(signedLine).map(({ kind, code }) => kind === "del" ? "" : code), callees);

/** The name stays centred, the kind on its left, the whole-file button on its right: room for the wider on both sides. */
const headWidth = (/** @type {string} */ name, /** @type {BoardFile | undefined} */ file, /** @type {string | undefined} */ kind) =>
  textWidth(name, NAME_FONT) + 2 * (Math.max(wholeFileButtonWidth(file), kindWidth(kind)) + PADDING) + HEAD_ROOM;

/** @param {string | undefined} kind */
export function kindWidth(kind) {
  const read = readKind(kind);
  return read ? textWidth(read.label, KIND_FONT) + (read.isKnown ? SYMBOL_SIZE + KIND_GAP : 0) : 0;
}

export const wholeFileLabel = (/** @type {BoardFile | undefined} */ file) => file ? `⤢ ${file.lines.length} lines` : "";
export const wholeFileButtonWidth = (/** @type {BoardFile | undefined} */ file) => file ? buttonWidth(wholeFileLabel(file)) : 0;
export const buttonWidth = (/** @type {string} */ label) => textWidth(label, BUTTON_FONT) + BUTTON_ROOM;
