// @ts-check
import assert from "node:assert/strict";
import { test } from "node:test";
import { parseScene } from "../src/scene.js";

test("a sketch is read with the module it stands beside", () => {
  const [step] = parseScene("--- where the rule lives\nhousehold-a : domain beside household sketch\n");

  assert.deepEqual(step.statements, [
    { kind: "module", name: "household-a", zone: "domain", beside: "household", role: "sketch" },
  ]);
});

test("a block with no + or - keeps an empty sign column, so no code is cut", () => {
  const [step] = parseScene("--- today\nopen household\n    fun marry() {\n      copy()\n    }\n");

  assert.deepEqual(step.open.get("household"), ["  fun marry() {", "    copy()", "  }"]);
});
