// @ts-check
import assert from "node:assert/strict";
import { test } from "node:test";

// Text is measured on a canvas in the browser; here every character is 8 wide.
Object.assign(globalThis, { document: { createElement: () => ({ getContext: () => ({ measureText: (/** @type {string} */ t) => ({ width: 8 * t.length }) }) }) } });
const { calleesOf } = await import("../src/calls.js");
const { layoutWith } = await import("../src/layout.js");
const { parseScene } = await import("../src/scene.js");
const { walkStates, wholeCast } = await import("../src/walk.js");

const LINE = `val it = "${"x".repeat(60)}"`;
const sceneIn = (/** @type {string} */ where) => `
--- one
Wealth : domain ${where} heart
Port : ports ${where}
UseCase : application ${where}
UseCase > Port : implements
option-a : domain ${where} beside Wealth sketch
option-b : domain ${where} beside Wealth sketch
Chosen : domain ${where} sketch
open Wealth
    ${LINE}
open option-a
    ${LINE}
open option-b
    ${LINE}
`;
const statesOf = (/** @type {string} */ where, /** @type {number} */ room) => {
  const steps = parseScene(sceneIn(where)), zones = { application: { at: [0, 0] }, domain: { at: [400, 0] }, ports: { at: [800, 0] } };
  return walkStates(steps, /** @type {any} */ ({ flow: "right", zones }), layoutWith(new Map(), { zones: Object.keys(zones), cast: wholeCast(steps), room }));
};
const boxesOf = state => Object.fromEntries(state.layout.boxes.map(box => [box.name, box]));

test("the map hides the options under discussion, and shows what was chosen", () => {
  const [map, stop] = statesOf("in wealth", Infinity).map(boxesOf);

  assert.ok(!map["option-a"] && !map["option-b"] && map.Chosen && map.Wealth);
  assert.ok(stop["option-a"] && stop["option-b"]);
});

for (const where of ["in wealth", ""])
  test(`options stand beside their host, under it when the window is narrow, ${where || "without contexts"}`, () => {
    const [, wide] = statesOf(where, Infinity).map(boxesOf), [, narrow] = statesOf(where, 900).map(boxesOf);
    const right = box => box.x + box.width / 2, bottom = box => box.y + box.height / 2, top = box => box.y - box.height / 2;

    assert.ok(wide["option-a"].x - wide["option-a"].width / 2 > right(wide.Wealth));
    assert.ok(top(narrow["option-a"]) > bottom(narrow.Wealth) && top(narrow["option-b"]) > bottom(narrow["option-a"]));
    assert.ok(Math.abs(narrow["option-a"].x - narrow.Wealth.x) < 60);
  });

test("implementing an interface is not calling it", () => {
  assert.deepEqual(calleesOf("UseCase", [{ from: "UseCase", to: "Port", label: "implements" }], new Map()), []);
});
