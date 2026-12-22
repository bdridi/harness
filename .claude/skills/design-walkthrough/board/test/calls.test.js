// @ts-check
import assert from "node:assert/strict";
import { test } from "node:test";
import { calledLabel, calleesOf, callsIn } from "../src/calls.js";
import { parseStatement } from "../src/scene.js";

const FILES = new Map([["tax-port", { path: "src/FiscalCompute.kt", lines: [] }]]);
const called = (/** @type {string} */ link, /** @type {string[]} */ ...lines) => {
  const callees = calleesOf("caller", [/** @type {any} */ (parseStatement(link))], /** @type {any} */ (FILES));
  return callsIn(lines, callees).map((calls, index) => calls.map(call => lines[index].slice(call.from, call.to)));
};

test("the method the label names is found, with what it is called on", () => {
  assert.deepEqual(called("caller > wealth : addPartner", "    if (includePartner) wealth.addPartner()"), [["wealth.addPartner"]]);
  assert.deepEqual(called("caller > situation : marryWith", "spouse?.let { situation.marryWith(it, year) }"), [["situation.marryWith"]]);
});

test("the caller's own method of that name is no call, nor is a comment, a string or an import", () => {
  assert.deepEqual(
    called("caller > wealth : grow", "override fun grow(year: Int) = wealth.grow(year)", "  public Money grow(int year) {", "// wealth.grow()", 'log("wealth.grow()")'),
    [["wealth.grow"], [], [], []]);
  assert.deepEqual(called("caller > tax-port", "import fr.app.FiscalCompute", "fiscalCompute.taxes(x)"), [[], ["fiscalCompute.taxes"]]);
});

test("with a label in plain words, the other box is found by its name or its file's", () => {
  assert.deepEqual(called("caller > tax-port : asks the taxes", "    private val port: FiscalCompute,"), [["FiscalCompute"]]);
  assert.deepEqual(called("caller > tax-port", "val a = 1"), [[]]);
});

test("a symbol on the link says what to look for", () => {
  assert.deepEqual(called("caller > wealth : makes it grow ~ Wealth.applyGrowth", "it.applyGrowth(rate)", "wealth.other()"), [["it.applyGrowth"], []]);
  assert.deepEqual(parseStatement("a > b ~ c"), { kind: "link", from: "a", to: "b", label: undefined, symbol: "c" });
});

test("the end of the line names each box it calls, once", () => {
  assert.equal(calledLabel([{ from: 0, to: 1, callee: "a" }, { from: 2, to: 3, callee: "a" }, { from: 4, to: 5, callee: "b" }]), "→ a, b");
  assert.equal(calledLabel([]), "");
});
