// @ts-check
// Bounded contexts drawn: each one's contour, its layers inside, and the patterns two of them
// relate by, written on the link that crosses their borders.

import { ringSlant, slantOf } from "./context-layout.js";
import { lerp } from "./geometry.js";
import { svg } from "./svg.js";
import { textWidth } from "./text-width.js";

/** @typedef {import("./types.js").Relation} Relation */
/** @typedef {import("./types.js").State} State */
/** @typedef {import("./types.js").Pill} Pill */
/** @typedef {import("./types.js").Layer} Layer */
/** @typedef {import("./types.js").PlacedContext} PlacedContext */
/** @typedef {import("./geometry.js").Rectangle} Rectangle */
/** @typedef {{ from: PlacedContext, to: PlacedContext, opacityFrom: number, opacityTo: number }} ContextMove */

/** What the letters on a relation mean; the legend spells out those the scene uses. @type {Record<string, string>} */
export const PATTERNS = {
  ACL: "anti-corruption layer: translates into its own words",
  OHS: "open host service: a door open to every client",
  PL: "published language: the shared contract",
  CF: "conformist: takes the other's words as they are",
  CS: "customer / supplier: the downstream's needs weigh",
  SK: "shared kernel: a model owned by both",
  P: "partnership: they change together",
};
const WITHOUT_DIRECTION = ["SK", "P"];

const CORNER = 22;
const TITLE_INSET = [22, 30];
const TITLE_FONT = "700 20px system-ui, sans-serif";
const LAYER_TITLE_FONT = "600 14px system-ui, sans-serif";
const LAYER_TITLE_SPREAD = 1.4;
const LAYER_TITLE_DROP = 26;
const COLOURS = 5;
const UNFOCUSED = .35;
export const PILL_HEIGHT = 26;
const PILL_PADDING = 11;
const PILL_FONT = "700 13px system-ui, sans-serif";

/**
 * @param {State} state
 * @returns {Set<string>} the contexts the step is about; none on the map
 */
export const focusOf = state =>
  new Set(state.layout.boxes.filter(box => state.spot.has(box.name)).flatMap(box => box.context ?? []));

/**
 * @param {State | null} previous
 * @param {State} next
 * @returns {boolean} whether the walk leaves one context for another
 */
export function crossesContexts(previous, next) {
  const before = previous ? focusOf(previous) : new Set();
  return before.size > 0 && [...focusOf(next)].some(name => !before.has(name));
}

/** @param {string[]} contexts @param {string} name */
export const contextColour = (contexts, name) => `context-${contexts.indexOf(name) % COLOURS}`;

/**
 * @param {State | null} previous
 * @param {State} next
 * @returns {ContextMove[]}
 */
export function contextMoves(previous, next) {
  const byName = (/** @type {State | null} */ state) => new Map((state?.layout.contexts ?? []).map(context => [context.name, context]));
  const before = byName(previous), after = byName(next);
  return [...new Set([...before.keys(), ...after.keys()])].map(name => {
    const from = /** @type {PlacedContext} */ (before.get(name) ?? after.get(name)), to = after.get(name) ?? from;
    return {
      from, to,
      opacityFrom: previous && before.has(name) ? emphasis(previous, name) : 0,
      opacityTo: after.has(name) ? emphasis(next, name) : 0,
    };
  });
}

/** @param {State} state @param {string} name */
function emphasis(state, name) {
  const focus = focusOf(state);
  return !focus.size || focus.has(name) ? 1 : UNFOCUSED;
}

/**
 * @param {Element} layer
 * @param {ContextMove[]} moves
 * @param {string[]} contexts the walk's, for their colours
 * @param {number} eased
 */
export function drawContexts(layer, moves, contexts, eased) {
  layer.replaceChildren();
  for (const { from, to, opacityFrom, opacityTo } of moves) {
    const group = svg("g", { class: `contour ${contextColour(contexts, to.name)}`, opacity: lerp(opacityFrom, opacityTo, eased) }, layer);
    const { x, y, width, height } = between(from.contour, to.contour, eased);
    const left = x - width / 2, top = y - height / 2;
    svg("rect", { class: "border", x: left, y: top, width, height, rx: CORNER }, group);
    svg("text", { class: "context-title", x: left + TITLE_INSET[0], y: top + TITLE_INSET[1] }, group).textContent = to.name;
    for (const each of to.layers) drawLayer(group, each, between(from.layers.find(({ name }) => name === each.name) ?? each, each, eased));
  }
}

/**
 * One frame per repository, behind its contexts.
 * @param {Element} layer
 * @param {State | null} previous
 * @param {State} next
 * @param {number} eased
 */
export function drawRepositories(layer, previous, next, eased) {
  layer.replaceChildren();
  for (const { name, contour } of next.layout.repositories) {
    const from = previous?.layout.repositories.find(each => each.name === name)?.contour ?? contour;
    const { x, y, width, height } = between(from, contour, eased), left = x - width / 2, top = y - height / 2;
    const group = svg("g", { class: "repository" }, layer);
    svg("rect", { x: left, y: top, width, height, rx: CORNER }, group);
    svg("text", { x: left + TITLE_INSET[0], y: top + TITLE_INSET[1] }, group).textContent = name;
  }
}

/** @param {import("./types.js").PlacedRepository} repository @returns {Rectangle} where its name is written */
export function repositoryTitleOf({ name, contour }) {
  const width = TITLE_INSET[0] + textWidth(name, TITLE_FONT) + PILL_PADDING;
  return { x: contour.x - contour.width / 2 + width / 2, y: contour.y - contour.height / 2 + TITLE_INSET[1], width, height: 24 + PILL_HEIGHT };
}

/** @param {Element} parent @param {Layer} layer @param {Rectangle} place */
function drawLayer(parent, { name, shape, isCore }, { x, y, width, height }) {
  const [left, right, top, bottom] = [x - width / 2, x + width / 2, y - height / 2, y + height / 2], slant = slantOf(height);
  const look = { class: isCore ? "layer core" : "layer" };
  if (shape === "hexagon")
    svg("path", { ...look, d: `M${left},${y} L${left + slant},${top} H${right - slant} L${right},${y} L${right - slant},${bottom} H${left + slant} Z` }, parent);
  else if (shape === "ring") svg("rect", { ...look, x: left, y: top, width, height, rx: ringSlant(height), ry: height / 2 }, parent);
  else svg("rect", { ...look, x: left, y: top, width, height, rx: CORNER / 2 }, parent);
  svg("text", { class: "layer-title", x, y: top + LAYER_TITLE_DROP }, parent).textContent = name;
}

/** Where the names of a context and of its layers are written: no link runs over them. @param {PlacedContext} context @returns {Rectangle[]} */
export function titlesOf({ name, contour, layers }) {
  // From the border on, and as high as a pill: none lands on the name either.
  const width = TITLE_INSET[0] + textWidth(name, TITLE_FONT) + PILL_PADDING;
  return [
    { x: contour.x - contour.width / 2 + width / 2, y: contour.y - contour.height / 2 + TITLE_INSET[1], width, height: 24 + PILL_HEIGHT },
    ...layers.map(layer => ({ x: layer.x, y: layer.y - layer.height / 2 + LAYER_TITLE_DROP, width: textWidth(layer.name, LAYER_TITLE_FONT) * LAYER_TITLE_SPREAD, height: 18 })),
  ];
}

/** @param {Rectangle} from @param {Rectangle} to @param {number} eased @returns {Rectangle} */
const between = (from, to, eased) => ({
  x: lerp(from.x, to.x, eased),
  y: lerp(from.y, to.y, eased),
  width: lerp(from.width, to.width, eased),
  height: lerp(from.height, to.height, eased),
});

/**
 * @param {Relation} relation
 * @returns {string[]} what each end says, downstream first; one label for a pattern without a direction
 */
export function relationLabels({ patterns: [downstream, upstream] }) {
  if (!upstream && WITHOUT_DIRECTION.includes(lettersOf(downstream)[0])) return [downstream];
  return [["D", downstream], ["U", upstream]].map(side => side.filter(Boolean).join(" · "));
}

/** @param {string | undefined} pattern @returns {string[]} its known letters, a doubt's "?" left out */
export const lettersOf = pattern => (pattern ?? "").split(/[^A-Z]+/).filter(letters => letters in PATTERNS);

/** @param {string} label */
export const pillWidth = label => textWidth(label, PILL_FONT) + 2 * PILL_PADDING;

/** @param {Element} parent @param {Pill} pill @param {number} opacity */
export function drawPill(parent, { label, at: [x, y] }, opacity) {
  const width = pillWidth(label), group = svg("g", { class: "pill", opacity }, parent);
  svg("rect", { x: x - width / 2, y: y - PILL_HEIGHT / 2, width, height: PILL_HEIGHT, rx: PILL_HEIGHT / 2 }, group);
  svg("text", { x, y }, group).textContent = label;
}
