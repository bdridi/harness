// @ts-check
import assert from "node:assert/strict";
import { test } from "node:test";
import { travel } from "../src/camera.js";
import { crossesContexts, relationLabels } from "../src/contexts.js";
import { readKind } from "../src/kinds.js";
import { legendOf } from "../src/legend.js";
import { parseScene } from "../src/scene.js";

const box = (name, context, role = "context") => ({ name, context, role, x: 0, y: 0, width: 100, height: 60, chips: [] });
const state = (boxes, spot, relations = []) => ({ title: "", layout: { boxes, links: [], contexts: [], repositories: [], relations }, added: new Set(), spot: new Set(spot), contexts: [] });

/** @param {any[]} states */
const entriesOf = states => legendOf(states).flatMap(cluster => cluster.entries);

test("a module names its bounded context, and a relation the pattern of each side", () => {
  const [step] = parseScene("--- tax\nadapter : spi in wealth ripple\nwealth => fiscal : ACL | OHS PL\n");

  assert.deepEqual(step.statements, [
    { kind: "module", name: "adapter", zone: "spi", context: "wealth", role: "ripple" },
    { kind: "relation", downstream: "wealth", upstream: "fiscal", patterns: ["ACL", "OHS PL"] },
  ]);
});

test("a relation says who is downstream, except a pattern without a direction", () => {
  assert.deepEqual(relationLabels({ downstream: "a", upstream: "b", patterns: ["ACL ?", "OHS"] }), ["D · ACL ?", "U · OHS"]);
  assert.deepEqual(relationLabels({ downstream: "a", upstream: "b", patterns: ["SK"] }), ["SK"]);
});

test("the walk crosses contexts only from one to another, never from the map", () => {
  const boxes = [box("wealth", "wealth"), box("tax", "fiscal")];

  assert.equal(crossesContexts(state(boxes, ["wealth"]), state(boxes, ["tax"])), true);
  assert.equal(crossesContexts(state(boxes, ["wealth"]), state(boxes, ["wealth"])), false);
  assert.equal(crossesContexts(state(boxes, []), state(boxes, ["tax"])), false);
});

test("the legend explains only what the walk shows", () => {
  const review = entriesOf([state([box("tax", undefined, "heart")], [])]).map(entry => entry.swatch);
  const design = entriesOf([state([box("tax", "fiscal"), box("a", "fiscal", "sketch")], [], [{ downstream: "a", upstream: "b", patterns: ["ACL"] }])]);

  assert.deepEqual(review, ["heart", "new"]);
  assert.deepEqual(design.flatMap(entry => entry.sign ?? []), ["D", "U", "ACL"]);
});

test("a module says what it is in DDD terms, a doubt kept on its label and explained once", () => {
  const [step] = parseScene("--- one\nspouse : domain is value? heart\n");
  const legend = entriesOf([state([{ ...box("spouse", undefined), is: "value?" }], [])]);

  assert.deepEqual(step.statements, [{ kind: "module", name: "spouse", zone: "domain", is: "value?", role: "heart" }]);
  assert.equal(readKind("value?")?.label, "value object ?");
  assert.deepEqual(legend.flatMap(entry => entry.kind ?? []), ["value"]);
});

test("between two contexts the camera steps back until both are in view, halfway", () => {
  const from = { x: 0, y: 0, width: 100, height: 100 }, to = { x: 500, y: 300, width: 200, height: 100 };

  assert.deepEqual(travel(from, to, true)(.5), { x: 0, y: 0, width: 700, height: 400 });
  assert.deepEqual(travel(from, to, true)(1), to);
});
