// @ts-check
// The whole file of a module, GitHub style, over the board: an open box shows only the core of
// the change; the sheet shows the file around it, scrolled to that core.

import { calledLabel, callsIn } from "./calls.js";
import { findCore, findSymbol } from "./locate.js";
import { colouredPieces } from "./syntax.js";

/** @typedef {import("./types.js").BoardFile} BoardFile */
/** @typedef {import("./types.js").FileLine} FileLine */
/** @typedef {import("./types.js").LineRange} LineRange */
/** @typedef {import("./types.js").Callee} Callee */
/** @typedef {import("./calls.js").Call} Call */

const SIGNS = { add: "+", del: "−", ctx: "" };

export class FileSheet {
  /** @type {Map<string, BoardFile>} by module name */
  files = new Map();

  /** @param {HTMLElement} overlay the page's #file element */
  constructor(overlay) {
    this.overlay = overlay;
    this.path = within(overlay, "#file-path");
    this.stat = within(overlay, "#file-stat");
    this.body = within(overlay, "tbody");
    within(overlay, "#file-close").onclick = () => this.close();
    overlay.onclick = event => { if (event.target === overlay) this.close(); };
  }

  get isOpen() { return !this.overlay.hidden; }

  /**
   * @param {string} module
   * @param {string[]} hunk the core lines its box shows
   * @param {Callee[]} callees
   */
  showCore(module, hunk, callees) {
    this.show(module, callees, lines => findCore(lines, hunk));
  }

  /**
   * @param {string} module
   * @param {string} symbol
   * @param {Callee[]} callees
   */
  showSymbol(module, symbol, callees) {
    this.show(module, callees, lines => findSymbol(lines, symbol));
  }

  close() {
    this.overlay.hidden = true;
  }

  /**
   * @param {string} module
   * @param {Callee[]} callees
   * @param {(lines: FileLine[]) => LineRange | null} locate the lines to scroll to and mark
   */
  show(module, callees, locate) {
    const file = this.files.get(module);
    if (!file) return;
    const core = locate(file.lines), calls = callsIn(file.lines.map(line => line.kind === "del" ? "" : line.code), callees);
    this.path.textContent = file.path;
    this.stat.replaceChildren(
      span("add", `+${countOf(file, "add")}`), " ", span("del", `−${countOf(file, "del")}`));
    this.body.replaceChildren(...file.lines.map((line, index) => row(line, isWithin(core, index), calls[index])));
    this.overlay.hidden = false;
    this.body.querySelector(".core")?.scrollIntoView({ block: "center" });
  }
}

/**
 * @param {FileLine} line
 * @param {boolean} isCore
 * @param {Call[]} calls
 */
function row(line, isCore, calls) {
  const row = document.createElement("tr");
  row.className = isCore ? `${line.kind} core` : line.kind;
  row.append(
    cell("num", String(line.old ?? "")),
    cell("num", String(line.now ?? "")),
    cell("mark", SIGNS[line.kind]),
    sourceCell(line, calls));
  return row;
}

/** @param {FileLine} line @param {Call[]} calls */
function sourceCell(line, calls) {
  const source = cell("src", "");
  source.append(...colouredPieces(line.code, line.marks, calls).map(piece =>
    span([piece.colour, piece.marked && "mk", calls.some(call => call.from <= piece.from && piece.to <= call.to) && "call"].filter(Boolean).join(" "), piece.text)));
  if (calls.length) source.append(span("called", calledLabel(calls)));
  return source;
}

/**
 * @param {string} cssClass
 * @param {string} text
 */
function cell(cssClass, text) {
  const cell = document.createElement("td");
  cell.className = cssClass;
  cell.textContent = text;
  return cell;
}

/**
 * @param {string} cssClass
 * @param {string} text
 */
function span(cssClass, text) {
  const span = document.createElement("span");
  span.className = cssClass;
  span.textContent = text;
  return span;
}

const countOf = (/** @type {BoardFile} */ file, /** @type {string} */ kind) =>
  file.lines.filter(line => line.kind === kind).length;

const isWithin = (/** @type {LineRange | null} */ range, /** @type {number} */ index) =>
  range !== null && index >= range.first && index < range.first + range.count;

/**
 * @param {HTMLElement} parent
 * @param {string} selector
 */
const within = (parent, selector) => /** @type {HTMLElement} */ (parent.querySelector(selector));
