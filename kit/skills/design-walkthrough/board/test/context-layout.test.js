// @ts-check
import assert from "node:assert/strict";
import { test } from "node:test";

// Text is measured on a canvas in the browser; here every character is 8 wide.
Object.assign(globalThis, { document: { createElement: () => ({ getContext: () => ({ measureText: (/** @type {string} */ t) => ({ width: 8 * t.length }) }) }) } });
const { layoutWith } = await import("../src/layout.js");
const { parseScene } = await import("../src/scene.js");
const { walkStates, wholeCast } = await import("../src/walk.js");

const SCENE = `
--- one
rest : api in wealth
project : application in wealth
wealth : domain in wealth heart
asset : domain in wealth
port : ports in wealth
tax-adapter : spi in wealth
guard-adapter : spi in wealth
option : domain in wealth beside wealth sketch
taxes : application in fiscal
engine : domain in fiscal
check : application in subscription
rest > project
project > wealth : grow
project > port : computeTaxes
wealth > asset
tax-adapter > taxes : ComputeTaxesPort
guard-adapter > check : CheckOperationPort
taxes > engine
wealth => fiscal : ACL | OHS
wealth => subscription : CF
open wealth
    fun totalNetWealth(): Money = assetTotal() - liabilityTotal()
    b
    c
`;
const ZONES = { api: { at: [0, 0] }, application: { at: [0, 0] }, domain: { at: [0, 0] }, ports: { at: [0, 0] }, spi: { at: [0, 0] } };

const layoutsOf = (/** @type {string} */ scene, architecture = "hexagon", rings = undefined) => {
  const steps = parseScene(scene);
  const layOut = layoutWith(new Map(), { zones: Object.keys(ZONES), architecture, rings, cast: wholeCast(steps) });
  return walkStates(steps, { flow: "right", zones: ZONES }, layOut).map(state => state.layout);
};
const edges = r => ({ left: r.x - r.width / 2, right: r.x + r.width / 2, top: r.y - r.height / 2, bottom: r.y + r.height / 2 });
const holds = (outer, inner) => { const o = edges(outer), i = edges(inner); return o.left <= i.left && o.right >= i.right && o.top <= i.top && o.bottom >= i.bottom; };
const overlap = (a, b) => { const p = edges(a), q = edges(b); return p.left < q.right && q.left < p.right && p.top < q.bottom && q.top < p.bottom; };
const crossesInside = (route, box) => route.slice(1).some((point, i) => {
  const { left, right, top, bottom } = edges(box), [a, b] = [route[i], point];
  return Math.max(a[0], b[0]) > left + 1 && Math.min(a[0], b[0]) < right - 1 && Math.max(a[1], b[1]) > top + 1 && Math.min(a[1], b[1]) < bottom - 1;
});

for (const architecture of ["hexagon", "layers"])
  test(`no box and no context overlaps another, ${architecture}`, () => {
    for (const { boxes, contexts } of layoutsOf(SCENE, architecture)) {
      boxes.forEach((a, i) => boxes.slice(i + 1).forEach(b => assert.ok(!overlap(a, b), `${a.name} over ${b.name}`)));
      contexts.forEach((a, i) => contexts.slice(i + 1).forEach(b => assert.ok(!overlap(a.contour, b.contour))));
      for (const box of boxes) assert.ok(holds(contexts.find(context => context.name === box.context).contour, box), box.name);
    }
  });

test("in a hexagon, the domain is inside, the ports astride the border, the adapters outside on their side", () => {
  for (const { boxes, contexts } of layoutsOf(SCENE)) {
    const [application, domain] = contexts.find(context => context.name === "wealth").layers;
    const box = name => boxes.find(each => each.name === name);

    assert.ok(holds(application, domain));
    for (const name of ["wealth", "asset", ...box("option") ? ["option"] : []]) assert.ok(holds(domain, box(name)), name);
    assert.ok(holds(application, box("project")) && !overlap(domain, box("project")));
    assert.ok(edges(box("port")).left < edges(application).right && edges(box("port")).right > edges(application).right);
    assert.ok(!overlap(domain, box("port")));
    assert.ok(edges(box("rest")).right < edges(application).left);
    assert.ok(edges(box("tax-adapter")).left > edges(application).right);
  }
});

test("no link goes through a box, nor through a context it has no business in", () => {
  for (const { boxes, contexts, links } of layoutsOf(SCENE))
    for (const link of links) {
      const ends = [link.from, link.to], home = boxes.filter(box => ends.includes(box.name)).map(box => box.context);
      for (const box of boxes.filter(box => !ends.includes(box.name))) assert.ok(!crossesInside(link.route, box), `${ends} through ${box.name}`);
      for (const context of contexts.filter(each => !home.includes(each.name))) assert.ok(!crossesInside(link.route, context.contour), `${ends} through ${context.name}`);
    }
});

test("the link that crosses a border carries the pattern of each side", () => {
  const [{ links }] = layoutsOf(SCENE);

  assert.deepEqual(links.find(link => link.to === "taxes").pills.map(pill => pill.label), ["D · ACL", "U · OHS"]);
  assert.deepEqual(links.find(link => link.to === "engine").pills, []);
});

test("a relation no link carries still gets its line", () => {
  const [{ links }] = layoutsOf("--- one\na : domain in x\nb : domain in y\nx => y : CF\n");

  assert.equal(links.length, 1);
  assert.equal(links[0].pills.length, 2);
});

const shapesIn = (/** @type {string} */ scene) => {
  const [{ contexts }] = layoutsOf(scene);
  return Object.fromEntries(contexts.map(({ name, layers }) => [name, layers.map(layer => `${layer.shape} ${layer.name}`)]));
};

test("each context is drawn as what it has: a hexagon, bands, or a plain frame", () => {
  assert.deepEqual(shapesIn(`--- mixed
rest : api in wealth
project : application in wealth
wealth : domain in wealth
order-controller : controller in orders
order-service : service in orders
mail in mailer
`), {
    wealth: ["hexagon application", "zone domain"],
    orders: ["band controller", "band service"],
    mailer: [],
  });
});

test("modules with no layer read along their links, even in a loop", () => {
  const [{ boxes, contexts }] = layoutsOf("--- plain\na in shop\nb in shop\nc in shop\na > b\nb > c\nc > a\n");
  const [a, b, c] = boxes;

  assert.equal(contexts.length, 1);
  assert.ok(a.x < b.x && b.x < c.x);
});

test("with no module at all, the links still go round the boxes", () => {
  const [{ boxes, contexts, links }] = layoutsOf("--- bare\na\nb\nc\na > b\nb > c\na > c : uses\n");

  assert.deepEqual(contexts, []);
  for (const link of links)
    for (const box of boxes.filter(box => ![link.from, link.to].includes(box.name))) assert.ok(!crossesInside(link.route, box));
});

test("a link that does not touch the domain goes round it", () => {
  const [{ contexts, links }] = layoutsOf(SCENE);
  const domain = contexts.find(context => context.name === "wealth").layers.find(layer => layer.name === "domain");

  assert.ok(!crossesInside(links.find(link => link.to === "port").route, domain));
});

test("a link crosses a context's border, it never runs along it", () => {
  for (const { contexts, links } of layoutsOf(SCENE))
    for (const { route } of links)
      for (const { contour } of contexts)
        route.slice(1).forEach(([x], i) => assert.ok(x !== route[i][0] || Math.abs(Math.abs(x - contour.x) - contour.width / 2) >= 10));
});

const ONION = `--- onion
page : ui in shop
order-service : app in shop is use-case
order : core in shop is aggregate
order-repository : core in shop is repository
clock : app in shop is port
sql-orders : infra in shop
system-clock : infra in shop
page > order-service
order-service > order : place
sql-orders > order-repository
system-clock > clock
other : service in legacy
`;
const RINGS = ["infra", "ui", "app", "core"];

test("in an onion, each ring holds the next one and its own boxes, none of the outer ones", () => {
  const [{ boxes, contexts }] = layoutsOf(ONION, "onion", RINGS);
  const { layers } = contexts.find(context => context.name === "shop");
  const box = name => boxes.find(each => each.name === name);

  assert.deepEqual(layers.map(layer => layer.name), RINGS);
  layers.slice(1).forEach((layer, i) => assert.ok(holds(layers[i], layer)));
  for (const each of boxes.filter(box => box.context === "shop"))
    layers.forEach((layer, index) => assert.ok(index <= RINGS.indexOf(each.zone) ? holds(layer, each) : !overlap(layer, each), `${each.name} in ${layer.name}`));
  assert.ok(box("page").x < box("order").x && box("sql-orders").x > box("order").x && box("clock").x > box("order").x);
});

test("a context that does not have the onion's rings keeps its own layers", () => {
  const [{ contexts }] = layoutsOf(ONION, "onion", RINGS);

  assert.deepEqual(contexts.find(context => context.name === "legacy").layers.map(layer => layer.shape), ["band"]);
});

test("with nothing outside nor on the border, a hexagonal context gets bands", () => {
  assert.deepEqual(shapesIn("--- inside\nproject : application in wealth\nwealth : domain in wealth\n"), { wealth: ["band application", "band domain"] });
});

test("entry ports stand astride the left side, stacked ones follow its slant", () => {
  const [{ boxes, contexts }] = layoutsOf("--- ports\nin-a : entry-ports in w\nin-b : entry-ports in w\nin-c : entry-ports in w\nproject : application in w\nout : ports in w\n");
  const [application] = contexts[0].layers, box = name => boxes.find(each => each.name === name);

  for (const name of ["in-a", "in-b", "in-c"]) assert.ok(edges(box(name)).left < edges(application).left + 60 && edges(box(name)).right > edges(application).left + 60, name);
  assert.equal(box("in-b").x, edges(application).left);
  assert.equal(box("out").x, edges(application).right);
  assert.ok(box("in-a").x > box("in-b").x && box("in-a").x === box("in-c").x);
  assert.ok(edges(box("project")).left > edges(box("in-a")).right);
});
