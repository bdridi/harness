// @ts-check
import assert from "node:assert/strict";
import { test } from "node:test";
import { moved, zoomed } from "../src/pan.js";

const VIEW = { x: 100, y: 50, width: 800, height: 400 };

test("the board follows the hand", () => {
  assert.deepEqual(moved(VIEW, 10, -20, 2), { x: 80, y: 90, width: 800, height: 400 });
});

test("a zoom keeps the point under the pointer where it is", () => {
  const { x, width } = zoomed(VIEW, 2, [300, 50]);

  assert.equal((300 - x) / width, (300 - VIEW.x) / VIEW.width);
});
