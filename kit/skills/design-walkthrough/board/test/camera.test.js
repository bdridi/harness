// @ts-check
import assert from "node:assert/strict";
import { test } from "node:test";
import { frameOf } from "../src/camera.js";

const box = (name, x, y, width, height) => ({ name, x, y, width, height });
const CALLER = box("caller", -900, 0, 150, 64), HOST = box("host", 0, 0, 1000, 150), OPTION = box("option", 960, 0, 800, 120);
const stateOf = (spot, boxes = [CALLER, HOST, OPTION]) =>
  ({ spot: new Set(spot), layout: { boxes, links: [{ from: "caller", to: "host" }], contexts: [], repositories: [] } });
const codeHeight = (frame, screen) => 15 / Math.max(frame.width / screen.width, frame.height / screen.height);
const holds = (frame, { x, y, width, height }) =>
  frame.x <= x - width / 2 && frame.x + frame.width >= x + width / 2 && frame.y <= y - height / 2 && frame.y + frame.height >= y + height / 2;

test("what the spot links to is in view while the code stays easy to read", () => {
  assert.ok(holds(frameOf(stateOf(["host", "option"]), { width: 2400, height: 1000 }), CALLER));
});

test("else the spot alone, whole and readable", () => {
  const screen = { width: 1500, height: 950 }, frame = frameOf(stateOf(["host", "option"]), screen);

  assert.ok(!holds(frame, CALLER) && holds(frame, HOST) && holds(frame, OPTION));
  assert.ok(codeHeight(frame, screen) >= 9.9);
});

test("on a narrow window the code stays readable, the subject in view first", () => {
  const screen = { width: 760, height: 950 }, frame = frameOf(stateOf(["host", "option"]), screen);

  assert.ok(codeHeight(frame, screen) >= 9.9);
  assert.ok(holds(frame, HOST) && !holds(frame, OPTION));
});

test("a subject wider than the window is read from its left side", () => {
  const frame = frameOf(stateOf(["host", "option"]), { width: 500, height: 950 });

  assert.ok(frame.x <= HOST.x - HOST.width / 2 && frame.x > HOST.x - HOST.width / 2 - 200);
});

test("the map always shows everything", () => {
  const frame = frameOf(stateOf([]), { width: 500, height: 500 });

  for (const each of [CALLER, HOST, OPTION]) assert.ok(holds(frame, each));
});
