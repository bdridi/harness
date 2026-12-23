// @ts-check
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { Repositories } from "../server/repositories.js";

// Text is measured on a canvas in the browser; here every character is 8 wide.
Object.assign(globalThis, { document: { createElement: () => ({ getContext: () => ({ measureText: (/** @type {string} */ t) => ({ width: 8 * t.length }) }) }) } });
const { layoutWith } = await import("../src/layout.js");
const { parseScene, repositoriesOf } = await import("../src/scene.js");
const { walkStates, wholeCast } = await import("../src/walk.js");

const REPOS = "repo front : web\nrepo back : wealth, fiscal\n";
const SCENE = `
--- one
page : in web
project : application in wealth
tax-adapter : spi in wealth
taxes : application in fiscal
seller : in partner
page > project : GET /projection
tax-adapter > taxes
taxes > seller
web => wealth : CF | OHS
wealth => fiscal : ACL | OHS
`;

const layoutOf = (/** @type {string} */ scene) => {
  const steps = parseScene(scene);
  return walkStates(steps, { flow: "right", zones: {} }, layoutWith(new Map(), { cast: wholeCast(steps), repositories: repositoriesOf(scene) }))[1].layout;
};
const edges = r => ({ left: r.x - r.width / 2, right: r.x + r.width / 2, top: r.y - r.height / 2, bottom: r.y + r.height / 2 });
const holds = (outer, inner) => { const o = edges(outer), i = edges(inner); return o.left < i.left && o.right > i.right && o.top < i.top && o.bottom > i.bottom; };
const overlap = (a, b) => { const p = edges(a), q = edges(b); return p.left < q.right && q.left < p.right && p.top < q.bottom && q.top < p.bottom; };

test("a repository frames its contexts and no other, the one that calls on the left", () => {
  const { repositories, contexts, boxes } = layoutOf(REPOS + SCENE);
  const frame = Object.fromEntries(repositories.map(each => [each.name, each.contour])), contour = Object.fromEntries(contexts.map(each => [each.name, each.contour]));

  assert.deepEqual(Object.keys(frame).sort(), ["back", "front"]);
  assert.ok(holds(frame.front, contour.web) && holds(frame.back, contour.wealth) && holds(frame.back, contour.fiscal));
  assert.ok(!overlap(frame.front, frame.back) && !overlap(frame.back, contour.partner) && !overlap(frame.front, contour.partner));
  assert.ok(edges(frame.front).right < edges(frame.back).left);
  for (const box of boxes) assert.ok(holds(contour[box.context ?? ""], box), box.name);
});

test("without a repo line nothing is framed, and repo lines are never boxes", () => {
  assert.deepEqual(layoutOf(SCENE).repositories, []);
  assert.deepEqual(layoutOf(SCENE.replace("--- one", "--- one\nrepo front : web")).boxes.map(box => box.name).sort(), layoutOf(SCENE).boxes.map(box => box.name).sort());
});

test("with several repositories a path starts with the folder of its own, with one it does not", async () => {
  const root = mkdtempSync(join(tmpdir(), "board-repos-"));
  try {
    const directories = ["api", "web"].map(name => {
      const directory = join(root, name);
      mkdirSync(directory);
      writeFileSync(join(directory, "a.txt"), name);
      const git = (/** @type {string[]} */ ...parameters) => execFileSync("git", ["-c", "user.name=t", "-c", "user.email=t@t", "-c", "commit.gpgsign=false", ...parameters], { cwd: directory });
      git("init", "-q"); git("add", "."); git("commit", "-qm", "a");
      return directory;
    });
    const both = await Repositories.around(directories, "HEAD"), found = await both.file("web/a.txt");

    assert.ok(found.result === "FOUND" && found.file.path === "web/a.txt" && found.file.lines[0].code === "web");
    assert.equal((await both.file("web/../api/a.txt")).result, "OUTSIDE_REPOSITORY");
    assert.equal((await both.file("other/a.txt")).result, "OUTSIDE_REPOSITORY");
    assert.equal((await (await Repositories.around([directories[0]], "HEAD")).file("a.txt")).result, "FOUND");
  } finally { rmSync(root, { recursive: true }); }
});
