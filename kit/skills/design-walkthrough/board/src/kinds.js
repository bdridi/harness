// @ts-check
// What a module is in DDD terms: a symbol and its name on the box, and for the building blocks of
// the model a silhouette of its own (style.css). Shape, not colour: colour already says what is
// written and which context it belongs to.

import { svg } from "./svg.js";

export const SYMBOL_SIZE = 16;

/** `path` is drawn in a 16 × 16 square. @type {Record<string, { label: string, meaning: string, path: string }>} */
export const KINDS = {
  "aggregate": { label: "aggregate", meaning: "aggregate root: changes as one, guards its invariants", path: "M8 0L15 4V12L8 16L1 12V4ZM8 5L11 6.7V9.3L8 11L5 9.3V6.7Z" },
  "entity": { label: "entity", meaning: "entity: has an identity and a life", path: "M1 1H15V15H1Z" },
  "value": { label: "value object", meaning: "value object: equal by its values, never changes", path: "M8 0L16 8L8 16L0 8Z" },
  "enum": { label: "enum", meaning: "enum: a closed list of values", path: "M1 1H15V4H1ZM1 6.5H15V9.5H1ZM1 12H15V15H1Z" },
  "service": { label: "domain service", meaning: "domain service: a rule that no single model owns", path: "M8 0A8 8 0 1 0 8 16A8 8 0 1 0 8 0ZM8 5A3 3 0 1 1 8 11A3 3 0 1 1 8 5Z" },
  "factory": { label: "factory", meaning: "factory: builds a model ready to use", path: "M0 16V6L5 9V6L10 9V0H15V16Z" },
  "event": { label: "domain event", meaning: "domain event: a fact that happened", path: "M10 0L2 9H7L5 16L14 6H9Z" },
  "use-case": { label: "use case", meaning: "use case: one intention of the user, orchestrated", path: "M2 0L15 8L2 16Z" },
  "repository": { label: "repository", meaning: "repository: gives and keeps the aggregates", path: "M1 3C1 -1 15 -1 15 3V13C15 17 1 17 1 13ZM3 5V7C6 8.5 10 8.5 13 7V5C10 6.5 6 6.5 3 5Z" },
  "port": { label: "port", meaning: "port: what the hexagon asks or offers", path: "M12 0A8 8 0 0 0 12 16V12A4 4 0 0 1 12 4Z" },
  "adapter": { label: "adapter", meaning: "adapter: plugs a port to the outside", path: "M0 6H5V2A6 6 0 0 1 5 14V10H0ZM12 4H16V6H12ZM12 10H16V12H12Z" },
};

/** `value?` is a value object the agent inferred: its label keeps the doubt. @param {string | undefined} kind */
export function readKind(kind) {
  const name = (kind ?? "").replace(/\?$/, ""), known = KINDS[name];
  if (!name) return null;
  return { name, isKnown: Boolean(known), label: `${known?.label ?? name}${kind?.endsWith("?") ? " ?" : ""}`, path: known?.path };
}

/** @param {string} name a key of KINDS @param {Element} [parent] */
export const kindSymbol = (name, parent) => svg("path", { class: "kind-symbol", d: KINDS[name].path, "fill-rule": "evenodd" }, parent);
