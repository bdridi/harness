// @ts-check
// The steps replayed into states: the map first (the whole change, nothing open), then one state
// per step, so states[N] is step N. Map lines accumulate from step to step; "open" and "@" hold
// for their step only.

import { overviewOf, wishing } from "./wishes.js";

/** @typedef {import("./types.js").Point} Point */
/** @typedef {import("./types.js").Grammar} Grammar */
/** @typedef {import("./types.js").Step} Step */
/** @typedef {import("./types.js").Statement} Statement */
/** @typedef {import("./types.js").Module} Module */
/** @typedef {import("./types.js").Link} Link */
/** @typedef {import("./types.js").Layout} Layout */
/** @typedef {import("./types.js").State} State */
/** @typedef {(modules: Map<string, Module>, links: Link[], wishes: Map<string, Point>, open: Map<string, string[]>, relations: import("./types.js").Relation[]) => Omit<Layout, "relations">} LayOut */

const MAP_TITLE = "the whole change";
const NOTHING_OPEN = new Map();

/**
 * @param {Step[]} steps
 * @param {Grammar} grammar
 * @param {LayOut} layOut
 * @returns {State[]}
 */
export function walkStates(steps, grammar, layOut) {
  const board = new Board(wishing(grammar, overviewOf(steps)), layOut);
  const states = steps.map(step => board.play(step));
  const map = { title: MAP_TITLE, layout: board.layout(NOTHING_OPEN, board.withoutOptions()), added: new Set(), spot: new Set() };
  const contexts = contextsOf(steps);
  return withChips([map, ...states].map(state => ({ ...state, contexts })), chipsByModule(steps));
}

/**
 * Every module and link the walk ever shows, those that leave included.
 * @param {Step[]} steps
 * @returns {{ modules: Map<string, Module>, links: Link[] }}
 */
export function wholeCast(steps) {
  /** @type {Map<string, Module>} */
  const modules = new Map();
  const statements = steps.flatMap(step => step.statements);
  for (const statement of statements)
    if (statement.kind === "module") modules.set(statement.name, { ...modules.get(statement.name), ...statement, role: statement.role ?? "context" });
  return { modules, links: statements.flatMap(statement => statement.kind === "link" ? [statement] : []) };
}

/** What is drawn so far, growing step after step. A wish is decided once, the first time a module shows. */
class Board {
  /** @type {Map<string, Module>} */ modules = new Map();
  /** @type {Map<string, Link>} */ links = new Map();
  /** @type {Map<string, import("./types.js").Relation>} */ relations = new Map();
  /** @type {Map<string, Point>} */ wishes = new Map();

  /**
   * @param {ReturnType<typeof wishing>} wishFor
   * @param {LayOut} layOut
   */
  constructor(wishFor, layOut) {
    this.wishFor = wishFor;
    this.layOut = layOut;
  }

  /**
   * @param {Step} step
   * @returns {Omit<State, "contexts">}
   */
  play(step) {
    const before = new Set(this.modules.keys());
    step.statements.forEach(statement => this.apply(statement));
    this.wishForNewModules();
    return {
      title: step.title,
      layout: this.layout(step.open),
      added: new Set([...this.modules.keys()].filter(name => !before.has(name))),
      spot: new Set([...framedBy(step), ...step.open.keys()]),
    };
  }

  /** An option still discussed is told at its stop, never on the map; a choice, no longer beside anything, is on it. */
  withoutOptions() {
    return new Map([...this.modules].filter(([, { role, beside }]) => role !== "sketch" || !beside));
  }

  /** @param {Map<string, string[]>} open @param {Map<string, Module>} [modules] */
  layout(open, modules = this.modules) {
    const relations = [...this.relations.values()];
    return { ...this.layOut(modules, [...this.links.values()].filter(link => modules.has(link.from) && modules.has(link.to)), this.wishes, open, relations), relations };
  }

  /** @param {Statement} statement */
  apply(statement) {
    switch (statement.kind) {
      case "module": return this.describe(statement);
      case "place": this.module(statement.name); this.wishes.set(statement.name, statement.at); return;
      case "link": this.links.set(`${statement.from}>${statement.to}`, statement); return;
      case "relation": this.relations.set(`${statement.downstream}=>${statement.upstream}`, statement); return;
      case "remove": return this.remove(statement.name);
      case "file": case "frame": return;
    }
  }

  /** @param {import("./types.js").ModuleStatement} statement */
  describe({ name, zone, context, is, lane, under, beside, role, symbol }) {
    const module = this.module(name);
    if (zone) module.zone = zone;
    if (context) module.context = context;
    if (is) module.is = is;
    if (lane) module.lane = lane;
    if (under) module.under = under;
    if (beside) module.beside = beside;
    if (role) module.role = role;
    if (symbol) module.symbol = symbol;
  }

  /** @param {string} name */
  module(name) {
    const known = this.modules.get(name);
    if (known) return known;
    /** @type {Module} */
    const fresh = { role: "context" };
    this.modules.set(name, fresh);
    return fresh;
  }

  /** @param {string} name */
  remove(name) {
    this.modules.delete(name);
    for (const [key, link] of this.links)
      if (link.from === name || link.to === name) this.links.delete(key);
  }

  /** A module folded under another is wished after it: its wish hangs from its host's. */
  wishForNewModules() {
    const foldedLast = (/** @type {string} */ a, /** @type {string} */ b) =>
      Number(Boolean(this.modules.get(a)?.under)) - Number(Boolean(this.modules.get(b)?.under));
    const unwished = [...this.modules.keys()].filter(name => !this.wishes.has(name)).sort(foldedLast);
    for (const name of unwished) this.wishes.set(name, this.wishFor(name, this.modules, this.wishes));
  }

}

/**
 * Each step is about one module, the one it opens, else the first it frames:
 * that module's box carries the step's numbered chip.
 * @param {Step[]} steps
 * @returns {Map<string, number[]>} module name -> the numbers of the steps about it, in walk order
 */
function chipsByModule(steps) {
  const chips = new Map();
  steps.forEach((step, index) => {
    const subject = subjectOf(step);
    if (subject) chips.set(subject, [...chips.get(subject) ?? [], index + 1]);
  });
  return chips;
}

/**
 * @param {State[]} states
 * @param {Map<string, number[]>} chips
 * @returns {State[]}
 */
function withChips(states, chips) {
  return states.map(state => ({
    ...state,
    layout: { ...state.layout, boxes: state.layout.boxes.map(box => ({ ...box, chips: chips.get(box.name) ?? [] })) },
  }));
}

/** @param {Step[]} steps @returns {string[]} */
const contextsOf = steps => [...new Set(steps.flatMap(step => step.statements)
  .flatMap(statement => statement.kind === "module" && statement.context ? [statement.context] : []))];

const subjectOf = (/** @type {Step} */ step) => step.open.keys().next().value ?? framedBy(step)[0];

/** @param {Step} step */
function framedBy(step) {
  const frames = step.statements.flatMap(statement => statement.kind === "frame" ? [statement.names] : []);
  return frames.at(-1) ?? [];
}
