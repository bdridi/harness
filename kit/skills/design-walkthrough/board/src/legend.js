// @ts-check
// The legend: what the boxes, colours and letters mean, only for what this walk shows.

import { callsShown } from "./box-metrics.js";
import { isImplementing } from "./calls.js";
import { PATTERNS, lettersOf } from "./contexts.js";
import { KINDS, SYMBOL_SIZE, kindSymbol, readKind } from "./kinds.js";
import { svg } from "./svg.js";

/** @typedef {import("./types.js").State} State */
/** @typedef {{ swatch: string, sign?: string, kind?: string, text: string }} Entry swatch: its css class; kind: a key of KINDS, drawn; text: `name: meaning` */
/** @typedef {{ title: string, entries: Entry[] }} Cluster the entries that answer one question */

/**
 * @param {State[]} states
 * @returns {Cluster[]} without the empty ones
 */
export function legendOf(states) {
  const boxes = states.flatMap(state => state.layout.boxes), roles = new Set(boxes.map(box => box.role));
  const letters = new Set(states.flatMap(state => state.layout.relations).flatMap(relation => relation.patterns).flatMap(lettersOf));
  const isDesign = isDesignWalk(states), kinds = new Set(boxes.map(box => readKind(box.is)?.name));
  const layers = states.flatMap(state => state.layout.contexts).flatMap(context => context.layers);
  const isDrawn = (/** @type {string} */ shape) => layers.some(layer => layer.shape === shape);
  const hasCalls = boxes.some(box => box.hunk && callsShown(box.hunk, box.callees).some(calls => calls.length));
  const isDdd = letters.size > 0 || [...kinds].some(Boolean);
  return [
    cluster("does this code exist?", [
      isDesign && { swatch: "in-place", text: "in place: code of today" },
      isDesign && { swatch: "sketch", text: "sketch: not written yet" },
    ]),
    cluster("its part in the change", [
      roles.has("heart") && { swatch: "heart", sign: "★", text: isDesign ? "heart: where the new rule lands" : "heart: where the change means something" },
      roles.has("ripple") && { swatch: "ripple", text: isDesign ? "ripple: must follow the heart" : "ripple: changed because of the heart" },
      roles.has("context") && { swatch: "unchanged", text: "unchanged: there to understand" },
    ]),
    cluster("following the walk", [
      boxes.some(box => box.chips.length) && { swatch: "step", sign: "1", text: "number: the stop about this box" },
      { swatch: "new", text: "halo: just arrived at this stop" },
      hasCalls && { swatch: "call", sign: "a.b()", text: "call: where the code calls the box named after →" },
    ]),
    cluster("what an arrow says", states.some(state => state.layout.links.some(isImplementing)) ? [
      { swatch: "arrow", sign: "⟶", text: "calls: or uses, the label says what" },
      { swatch: "implements", text: "implements: the interface it points to" },
    ] : []),
    cluster("what the component is", Object.entries(KINDS).map(([kind, { meaning }]) => kinds.has(kind) && { swatch: "kind", kind, text: meaning })),
    cluster("where it lives", [
      states.some(state => state.layout.repositories.length) && { swatch: "repository", text: "grey frame: one git repository" },
      boxes.some(box => box.context) && { swatch: "bounded", text: isDdd ? "bounded context: one model, one language" : "module: what belongs together" },
      isDrawn("hexagon") && { swatch: "hexagon", text: "application: use cases, around the domain" },
      isDrawn("zone") && { swatch: "zone core", text: "domain: the rules, knows nothing outside" },
      isDrawn("hexagon") && boxes.some(box => box.zone?.endsWith("ports")) && { swatch: "sides", sign: "▪⬡▪", text: "on the border: the ports, entry left, exit right" },
      isDrawn("hexagon") && { swatch: "sides", sign: "◂⬡▸", text: "outside: left drives the app, right is driven by it" },
      isDrawn("ring") && { swatch: "ring", text: "ring: may only depend on the rings inside it" },
      layers.some(layer => layer.shape === "ring" && layer.isCore) && { swatch: "ring core", text: "core: depends on nothing around it" },
      isDrawn("band") && { swatch: "band", text: "band: one layer of the project" },
    ]),
    cluster("how two contexts relate", [
      letters.size > 0 && { swatch: "letters", sign: "D", text: "downstream: depends on the other" },
      letters.size > 0 && { swatch: "letters", sign: "U", text: "upstream: the other depends on it" },
      ...Object.entries(PATTERNS).map(([sign, text]) => letters.has(sign) && { swatch: "letters", sign, text }),
    ]),
  ].filter(each => each.entries.length);
}

/** @param {string} title @param {(Entry | false)[]} entries @returns {Cluster} */
const cluster = (title, entries) => ({ title, entries: entries.flatMap(entry => entry || []) });

/** A walk with a sketch is a design: what exists shows green against it. @param {State[]} states */
export const isDesignWalk = states => states.some(state => state.layout.boxes.some(box => box.role === "sketch"));

export class Legend {
  /** @param {HTMLElement} root a details element, open or closed by its summary or the L key */
  constructor(root) {
    this.root = /** @type {HTMLDetailsElement} */ (root);
    this.list = /** @type {HTMLElement} */ (root.querySelector("#clusters"));
    /** Open on the map, where it is learnt; folded at the stops, where the code needs the room. The person's last word wins, for each. */
    this.isWantedOn = { map: true, stop: false };
    /** @type {"map" | "stop"} */
    this.place = "map";
    /** Told when the person opens or folds it. */
    this.onFlip = () => {};
    addEventListener("keydown", event => { if (event.key === "l" && !event.metaKey && !event.ctrlKey) this.flip(); });
    root.querySelector("summary")?.addEventListener("click", event => { event.preventDefault(); this.flip(); });
  }

  flip() {
    this.isWantedOn[this.place] = !this.isWantedOn[this.place];
    this.goTo(this.place);
    this.onFlip();
  }

  /** @param {"map" | "stop"} place */
  goTo(place) {
    this.place = place;
    this.root.open = this.isWantedOn[place];
  }

  /** @param {State[]} states */
  show(states) {
    document.body.classList.toggle("design", isDesignWalk(states));
    this.list.replaceChildren(...legendOf(states).map(section));
  }
}

/** @param {Cluster} cluster */
function section({ title, entries }) {
  const section = document.createElement("section"), heading = document.createElement("h2"), list = document.createElement("ul");
  heading.textContent = title;
  list.append(...entries.map(line));
  section.append(heading, list);
  return section;
}

/** @param {Entry} entry */
function line({ swatch, sign, kind, text }) {
  const item = document.createElement("li"), mark = document.createElement("span");
  mark.className = `swatch ${swatch}`;
  mark.textContent = sign ?? "";
  if (kind) kindSymbol(kind, svg("svg", { width: SYMBOL_SIZE, height: SYMBOL_SIZE, viewBox: "0 0 16 16" }, mark));
  const [name, ...meaning] = text.split(": "), words = document.createElement("span"), strong = document.createElement("b");
  strong.textContent = name;
  words.append(strong, ` ${meaning.join(": ")}`);
  item.append(mark, words);
  return item;
}
