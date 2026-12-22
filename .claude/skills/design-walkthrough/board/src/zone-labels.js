// @ts-check
// Each zone's label, faint, beside where its boxes landed: above them when the flow runs right,
// left of them when it runs down.

import { svg } from "./svg.js";

/** @typedef {import("./types.js").Grammar} Grammar */
/** @typedef {import("./types.js").PlacedBox} PlacedBox */
/** @typedef {import("./geometry.js").Rectangle} Rectangle */

const LABEL_DISTANCE = 40;

/**
 * @param {Element} layer
 * @param {Grammar} grammar
 * @param {PlacedBox[]} boxes
 */
export function drawZoneLabels(layer, grammar, boxes) {
  layer.replaceChildren();
  // With bounded contexts, each one names its own layers.
  if (boxes.some(box => box.context)) return;
  for (const [name, zone] of Object.entries(grammar.zones)) {
    const inZone = boxes.filter(box => box.zone === name);
    if (!inZone.length) continue;
    const place = grammar.flow === "down" ? leftOf(boxes, inZone) : above(boxes, inZone);
    svg("text", { class: "guide-label", ...place }, layer).textContent = zone.label ?? name;
  }
}

/**
 * @param {Rectangle[]} all
 * @param {PlacedBox[]} inZone
 */
const above = (all, inZone) => ({
  x: (Math.min(...inZone.map(left)) + Math.max(...inZone.map(right))) / 2,
  y: Math.min(...all.map(top)) - LABEL_DISTANCE,
  "text-anchor": "middle",
});

/**
 * @param {Rectangle[]} all
 * @param {PlacedBox[]} inZone
 */
const leftOf = (all, inZone) => ({
  x: Math.min(...all.map(left)) - LABEL_DISTANCE,
  y: (Math.min(...inZone.map(top)) + Math.max(...inZone.map(bottom))) / 2,
  "text-anchor": "end",
});

const left = (/** @type {Rectangle} */ box) => box.x - box.width / 2;
const right = (/** @type {Rectangle} */ box) => box.x + box.width / 2;
const top = (/** @type {Rectangle} */ box) => box.y - box.height / 2;
const bottom = (/** @type {Rectangle} */ box) => box.y + box.height / 2;
