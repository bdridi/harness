// @ts-check
// Links as right-angled arrows, their label and the patterns they carry on them.

import { isImplementing } from "./calls.js";
import { drawPill } from "./contexts.js";
import { svg } from "./svg.js";

/** @typedef {import("./types.js").PlacedLink} PlacedLink */
/** @typedef {import("./types.js").Point} Point */

const CORNER = 12;

/**
 * @param {Element} layer
 * @param {(PlacedLink & { opacity: number })[]} links
 */
export function drawLinks(layer, links) {
  layer.replaceChildren();
  for (const link of links) {
    if (link.opacity <= 0) continue;
    drawRoute(layer, link);
  }
}

/**
 * @param {Element} layer
 * @param {PlacedLink & { opacity: number }} link
 */
function drawRoute(layer, { label, labelAt, route, pills, opacity }) {
  const implementing = isImplementing({ label }), look = ["link", pills.length && "border-link", implementing && "implements"].filter(Boolean).join(" ");
  svg("path", { class: look, d: roundedPath(route), opacity, "marker-end": `url(#${implementing ? "implements" : "arrow"})` }, layer);
  for (const pill of pills) drawPill(layer, pill, opacity);
  if (label !== undefined && labelAt) svg("text", { class: "link-label", x: labelAt[0], y: labelAt[1], opacity }, layer).textContent = label;
}

/** @param {Point[]} route @returns {string} its corners rounded, less where a side is short */
function roundedPath(route) {
  const last = route.length - 1;
  return route.map((point, index) => {
    if (index === 0) return `M${point}`;
    if (index === last) return `L${point}`;
    const before = route[index - 1], after = route[index + 1];
    const radius = Math.min(CORNER, distance(before, point) / 2, distance(point, after) / 2);
    return `L${toward(point, before, radius)} Q${point} ${toward(point, after, radius)}`;
  }).join(" ");
}

const distance = (/** @type {Point} */ a, /** @type {Point} */ b) => Math.hypot(a[0] - b[0], a[1] - b[1]);

/** @param {Point} from @param {Point} to @param {number} length @returns {Point} */
function toward(from, to, length) {
  const whole = distance(from, to) || 1;
  return [from[0] + (to[0] - from[0]) * length / whole, from[1] + (to[1] - from[1]) * length / whole];
}
