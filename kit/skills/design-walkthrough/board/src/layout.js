// @ts-check
// Each box starts on its wish and each link label on its link's middle, then the solver settles
// them together: a label is a light body that gives way to the boxes.

import { boxSize } from "./box-metrics.js";
import { calleesOf } from "./calls.js";
import { filed, isTooWide, placeContexts } from "./context-layout.js";
import { pillWidth, relationLabels } from "./contexts.js";
import { linkMiddle } from "./geometry.js";
import { ranksIn } from "./ordering.js";
import { LABEL_FONT, routedLinks } from "./routed-links.js";
import { settle } from "./solver.js";
import { textWidth } from "./text-width.js";

/** @typedef {import("./types.js").Point} Point */
/** @typedef {import("./types.js").Module} Module */
/** @typedef {import("./types.js").Link} Link */
/** @typedef {import("./types.js").BoardFile} BoardFile */
/** @typedef {import("./solver.js").Body} Body */
/** @typedef {Body & { name: string }} BoxBody */
/** @typedef {Body & { link: Link, from: BoxBody, to: BoxBody }} LabelBody */

const BOX_MARGIN = 44;
const BESIDE_GAP = 60;
const LINK_ROOM = 76;
const LABEL_ROOM = 44;
const BORDER_ROOM = 150;
const LABEL_MARGIN = 12;
const LABEL_DENSITY = .05;
const LABEL_HEIGHT = 22;
const LABEL_PADDING = 6;

/**
 * Without bounded contexts, boxes settle freely around their wishes. With them, each box is put
 * away in its layer and the links are routed.
 * @param {Map<string, BoardFile>} files by module name: an open box makes room for its whole-file button
 * @param {{ zones?: string[], architecture?: import("./types.js").Architecture, rings?: string[], cast?: { modules: Map<string, Module>, links: Link[] }, repositories?: Map<string, string>, room?: number }} [picture]
 *   the grammar's zones and architecture, and everything the walk ever shows, the repository of each context,
 *   and the width a box and its options may take side by side
 * @returns {import("./walk.js").LayOut}
 */
export function layoutWith(files, { zones = [], architecture = "hexagon", rings, cast, repositories: repositoryOf = new Map(), room = Infinity } = {}) {
  const all = cast ?? { modules: new Map(), links: [] }, filing = filed(all.modules, all.links, architecture, rings);
  const ranks = ranksIn(all.modules, all.links, filing.zoneOf);
  const inOrder = [...new Set([...zones, ...filing.zones])];
  return (modules, links, wishes, open, relations) => {
    const callees = new Map([...modules.keys()].map(name => [name, calleesOf(name, links, files)]));
    const sizes = new Map([...modules].map(([name, { is }]) => [name, boxSize(name, open.get(name), files.get(name), is, callees.get(name))]));
    if (![...modules.values()].some(module => module.context)) return freeLayout(modules, sizes, links, wishes, open, relations, callees, room);
    const { places, contexts, repositories } = placeContexts({ modules, sizes, links, relations, ranks, zones: inOrder, shapes: filing.shapes, zoneOf: filing.zoneOf, rings: filing.rings, gaps: gapsFor(modules, links, relations), repositoryOf, room });
    const boxes = [...modules].map(([name, module]) => {
      const [x, y] = /** @type {Point} */ (places.get(name));
      return placedBox(name, module, { x, y, .../** @type {{ width: number, height: number }} */ (sizes.get(name)) }, open, callees);
    });
    return { boxes, contexts, repositories, links: routedLinks(links, relations, boxes, contexts, repositories) };
  };
}

/**
 * Room for the widest label between two layers, and between two contexts for a label and two pills.
 * @param {Map<string, Module>} modules
 * @param {Link[]} links
 * @param {import("./types.js").Relation[]} relations
 */
function gapsFor(modules, links, relations) {
  const crosses = (/** @type {Link} */ link) => modules.get(link.from)?.context !== modules.get(link.to)?.context;
  const widest = (/** @type {Link[]} */ some) => Math.max(0, ...some.map(link => textWidth(link.label ?? "", LABEL_FONT)));
  const pill = Math.max(0, ...relations.flatMap(relationLabels).map(pillWidth));
  return {
    inside: Math.max(LINK_ROOM, widest(links.filter(link => !crosses(link))) + LABEL_ROOM),
    between: Math.max(BORDER_ROOM, widest(links.filter(crosses)) + pill + LABEL_ROOM),
  };
}

/**
 * @param {Map<string, Module>} modules
 * @param {Map<string, { width: number, height: number }>} sizes
 * @param {Link[]} links
 * @param {Map<string, Point>} wishes
 * @param {Map<string, string[]>} open
 * @param {import("./types.js").Relation[]} relations
 * @param {Map<string, import("./types.js").Callee[]>} callees
 * @param {number} room
 */
function freeLayout(modules, sizes, links, wishes, open, relations, callees, room) {
  const boxes = [...modules.keys()].map(name =>
    boxBody(name, /** @type {Point} */ (wishes.get(name)), /** @type {{ width: number, height: number }} */ (sizes.get(name))));
  standBeside(boxes, modules, room);
  // The labels keep the boxes far enough apart for them; the router then finds each its place.
  settle([...boxes, ...labelBodies(links.filter(link => link.label !== undefined), boxes)]);
  const placed = boxes.map(box => placedBox(box.name, /** @type {Module} */ (modules.get(box.name)), box, open, callees));
  return { boxes: placed, links: routedLinks(links, relations, placed, []), contexts: [], repositories: [] };
}

/**
 * @param {string} name
 * @param {Module} module
 * @param {import("./geometry.js").Rectangle} place
 * @param {Map<string, string[]>} open
 * @param {Map<string, import("./types.js").Callee[]>} callees
 * @returns {import("./types.js").PlacedBox}
 */
const placedBox = (name, { zone, context, is, role, symbol }, { x, y, width, height }, open, callees) =>
  ({ name, x, y, width, height, zone, context, is, role, symbol, hunk: open.get(name), callees: callees.get(name) ?? [], chips: [] });

/**
 * A module `beside` another stands just right of it, several of them stacked in the order of the
 * scene: what could be, next to what is. Its wish follows its host as the host settles or opens.
 * Without the room to be read side by side, they stand under it.
 * @param {BoxBody[]} boxes
 * @param {Map<string, Module>} modules
 * @param {number} room
 */
function standBeside(boxes, modules, room) {
  for (const host of boxes) {
    const stack = boxes.filter(box => box !== host && modules.get(box.name)?.beside === host.name);
    const stackHeight = stack.reduce((sum, box) => sum + box.height + BOX_MARGIN, -BOX_MARGIN);
    const isStacked = isTooWide(host.width, stack.map(box => box.width), room);
    let above = 0;
    for (const box of stack) {
      const fromStackTop = above + box.height / 2;
      box.wish = () => isStacked ? [host.x, host.y + host.height / 2 + BESIDE_GAP + fromStackTop] : [host.x + host.width / 2 + BESIDE_GAP + box.width / 2, host.y - stackHeight / 2 + fromStackTop];
      above += box.height + BOX_MARGIN;
    }
  }
}

/**
 * @param {string} name
 * @param {Point} wish
 * @param {{ width: number, height: number }} size
 * @returns {BoxBody}
 */
const boxBody = (name, wish, size) => ({ name, ...size, wish: () => wish, density: 1, margin: BOX_MARGIN, x: 0, y: 0 });

/**
 * @param {Link[]} links
 * @param {BoxBody[]} boxes
 * @returns {LabelBody[]}
 */
function labelBodies(links, boxes) {
  const byName = new Map(boxes.map(box => [box.name, box]));
  return links.map(link => {
    const from = /** @type {BoxBody} */ (byName.get(link.from)), to = /** @type {BoxBody} */ (byName.get(link.to));
    return {
      link, from, to,
      width: textWidth(link.label ?? "", LABEL_FONT) + 2 * LABEL_PADDING,
      height: LABEL_HEIGHT,
      wish: () => linkMiddle(from, to),
      density: LABEL_DENSITY,
      margin: LABEL_MARGIN,
      x: 0, y: 0,
    };
  });
}
