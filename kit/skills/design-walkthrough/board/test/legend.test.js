// @ts-check
import assert from "node:assert/strict";
import { test } from "node:test";

Object.assign(globalThis, { document: { createElement: () => ({ getContext: () => ({ measureText: (/** @type {string} */ t) => ({ width: 8 * t.length }) }) }) } });
const { layoutWith } = await import("../src/layout.js");
const { legendOf } = await import("../src/legend.js");
const { parseScene } = await import("../src/scene.js");
const { walkStates, wholeCast } = await import("../src/walk.js");

const titlesOf = (/** @type {string} */ scene) => {
  const steps = parseScene(scene);
  return legendOf(walkStates(steps, { flow: "right", zones: {} }, layoutWith(new Map(), { cast: wholeCast(steps) }))).map(cluster => cluster.title);
};

test("the legend is sorted by question, and leaves out those the walk does not raise", () => {
  assert.deepEqual(titlesOf("--- bare\na\nb\na > b\n"), ["its part in the change", "following the walk"]);
  assert.deepEqual(titlesOf("--- full\na : domain in x is value\nb : domain in y sketch\nx => y : ACL\n"),
    ["does this code exist?", "its part in the change", "following the walk", "what the component is", "where it lives", "how two contexts relate"]);
});
