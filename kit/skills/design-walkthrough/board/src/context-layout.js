// @ts-check
// The boxes of each bounded context put away in its layers, and the contexts one after the other
// in the direction they depend on each other.
//
//   hexagon   the application's, the domain a zone in its middle, the ports astride its border: entry
//             ones left, exit ones right; the adapters outside, on the side of their port. Only when
//             the walk shows something outside or on the border: else the shape says nothing, bands do
//   onion     rings one inside the other, the core in the centre; what drives stands in the left half
//             of its ring, what is driven in the right half
//   layers    one band per zone, left to right, whatever the zones are called
//   plain     no layer to show: a frame, its boxes along the direction of their links
//
// Each context is drawn as what it has, so a tidy one and a plain module stand on the same board.

import { readKind } from "./kinds.js";

/** @typedef {import("./types.js").Module} Module */
/** @typedef {import("./types.js").Link} Link */
/** @typedef {import("./types.js").Relation} Relation */
/** @typedef {import("./types.js").Architecture} Architecture */
/** @typedef {import("./types.js").PlacedContext} PlacedContext */
/** @typedef {import("./types.js").Layer} Layer */
/** @typedef {import("./types.js").Point} Point */
/** @typedef {Architecture | "plain"} Shape */
/** @typedef {{ width: number, height: number }} Size */
/** @typedef {{ name: string, size: Size, options: { name: string, size: Size }[], isStacked: boolean }} Row a box, with what stands beside it, or under it when stacked */
/** @typedef {{ zone: string, rows: Row[], hostWidth: number, width: number, height: number }} Column */
/** @typedef {{ name: string | undefined, left: number, right: number, height: number, places: Map<string, Point>, layers: Layer[] }} Block a context around its own origin */

const HEXAGON_ZONES = ["api", "entry-ports", "application", "domain", "ports", "spi"];
const APPLICATION_ZONES = ["entry-ports", "application", "domain", "ports"];
const WITHIN = ["application", "domain"];
const RINGS = ["infrastructure", "application", "domain-services", "domain"];
const SIDES = ["left", "right"];
const DRIVEN_KINDS = ["port", "repository"];
const ELSEWHERE = "elsewhere";
const ROW_GAP = 62;
const OPTION_GAP = 60;
const DOMAIN_ROOM = { sides: 30, ends: 58 };
const APPLICATION_ROOM = { sides: 30, ends: 58 };
const RING_ROOM = { sides: 26, ends: 62 };
const BAND_ROOM = { sides: 30, ends: 58 };
const CONTOUR_ROOM = { sides: 64, top: 62, bottom: 36 };
const STACK_GAP = 90;
const REPOSITORY_ROOM = { sides: 44, ends: 62 };

/**
 * What each context can be drawn as, and the zone of each box in it. Read once on everything the
 * walk ever shows, so nothing changes shape from step to step.
 * @param {Map<string, Module>} modules
 * @param {Link[]} links
 * @param {Architecture} architecture what the project says it is
 * @param {string[]} [rings] an onion's, outermost first
 * @returns {{ shapes: Map<string | undefined, Shape>, zoneOf: Map<string, string>, zones: string[], rings: string[] }} zones in order of appearance
 */
export function filed(modules, links, architecture, rings = RINGS) {
  /** @type {Map<string | undefined, Shape>} */
  const shapes = new Map();
  /** @type {Map<string, string>} */
  const zoneOf = new Map();
  for (const context of new Set([...modules.values()].map(module => module.context))) {
    const members = [...modules].filter(([, module]) => module.context === context);
    const named = members.flatMap(([, { zone }]) => zone ?? []);
    const isHexagon = architecture === "hexagon" && named.every(zone => HEXAGON_ZONES.includes(zone)) && named.some(zone => APPLICATION_ZONES.includes(zone)) && named.some(zone => !WITHIN.includes(zone));
    const isOnion = architecture === "onion" && named.length > 0 && named.every(zone => ringOf(zone, rings) !== undefined);
    shapes.set(context, !named.length ? "plain" : isHexagon ? "hexagon" : isOnion ? "onion" : "layers");
    const depths = named.length ? new Map() : depthsOf(members.map(([name]) => name), links.map(({ from, to }) => [from, to]));
    for (const [name, { zone }] of members) zoneOf.set(name, zone ?? (depths.has(name) ? `depth ${depths.get(name)}` : ELSEWHERE));
    if (isOnion) for (const [name, module] of members) if (module.zone) zoneOf.set(name, `${ringOf(module.zone, rings)}/${sideOf(name, module, modules, links, rings)}`);
  }
  return { shapes, zoneOf, zones: [...new Set(zoneOf.values())].filter(zone => zone !== ELSEWHERE).sort(byDepth), rings };
}

/** The hexagon's outside zones stand in the outermost ring. @param {string} zone @param {string[]} rings */
const ringOf = (zone, rings) => rings.includes(zone) ? zone : zone === "api" || zone === "spi" ? rings[0] : undefined;

/**
 * The core has no side. Elsewhere, an interface the app calls out by, and what implements it, stand on the right.
 * @param {string} name
 * @param {Module} module
 * @param {Map<string, Module>} modules
 * @param {Link[]} links
 * @param {string[]} rings
 */
function sideOf(name, module, modules, links, rings) {
  const isDriven = (/** @type {Module | undefined} */ each) => DRIVEN_KINDS.includes(readKind(each?.is)?.name ?? "");
  if (module.zone === "api" || module.zone === rings.at(-1)) return "left";
  const implementsOne = ringOf(module.zone ?? "", rings) === rings[0]
    && links.some(({ from, to }) => from === name && modules.get(to)?.context === module.context && isDriven(modules.get(to)));
  return module.zone === "spi" || isDriven(module) || implementsOne ? "right" : "left";
}

const byDepth = (/** @type {string} */ a, /** @type {string} */ b) =>
  a.startsWith("depth ") && b.startsWith("depth ") ? Number(a.slice(6)) - Number(b.slice(6)) : 0;

/**
 * How many steps lead to each name; a loop stops growing.
 * @template T
 * @param {T[]} names
 * @param {[T, T][]} edges
 * @returns {Map<T, number>}
 */
function depthsOf(names, edges) {
  const depth = new Map(names.map(name => [name, 0]));
  const isForward = withoutLoops(edges.filter(([from, to]) => depth.has(from) && depth.has(to) && from !== to));
  for (let round = 1; round < names.length; round++)
    for (const [from, to] of isForward) depth.set(to, Math.max(Number(depth.get(to)), Number(depth.get(from)) + 1));
  return depth;
}

/** Leaves out each edge that would close a loop. @template T @param {[T, T][]} edges @returns {[T, T][]} */
function withoutLoops(edges) {
  /** @type {[T, T][]} */
  const kept = [];
  const leadsTo = (/** @type {T} */ start, /** @type {T} */ goal) => {
    const seen = new Set([start]);
    for (const at of seen) for (const [from, to] of kept) if (from === at) seen.add(to);
    return seen.has(goal);
  };
  for (const [from, to] of edges) if (!leadsTo(to, from)) kept.push([from, to]);
  return kept;
}

/** How far a hexagon's points reach beyond the rectangle it holds. @param {number} height */
export const slantOf = height => Math.min(height * .14, 60);

/** How wide the rounded ends of a ring are. @param {number} height */
export const ringSlant = height => Math.min(height * .2, 90);

/**
 * @param {object} scene
 * @param {Map<string, Module>} scene.modules
 * @param {Map<string, Size>} scene.sizes
 * @param {Link[]} scene.links
 * @param {Relation[]} scene.relations
 * @param {Map<string, number>} scene.ranks
 * @param {string[]} scene.zones along the flow
 * @param {Map<string | undefined, Shape>} scene.shapes
 * @param {Map<string, string>} scene.zoneOf
 * @param {string[]} scene.rings
 * @param {Map<string, string>} [scene.repositoryOf] context -> repository, when there are several
 * @param {number} [scene.room] the width a box and its options may take side by side
 * @param {{ inside: number, between: number }} scene.gaps the room links and their labels need
 * @returns {{ places: Map<string, Point>, contexts: PlacedContext[], repositories: import("./types.js").PlacedRepository[] }}
 */
export function placeContexts({ modules, sizes, links, relations, ranks, zones, shapes, zoneOf, rings, gaps, repositoryOf = new Map(), room = Infinity }) {
  const names = [...new Set([...modules.values()].map(module => module.context))];
  const blocks = names.map(name => {
    const shape = shapes.get(name), isHexagon = shape === "hexagon";
    if (shape === "onion") {
      const halves = rings.flatMap(ring => SIDES.map(side => `${ring}/${side}`));
      return onionBlock(name, rings, columnsOf(name, modules, sizes, ranks, halves, zoneOf, room), gaps.inside);
    }
    const columns = columnsOf(name, modules, sizes, ranks, isHexagon ? HEXAGON_ZONES : zones, zoneOf, room);
    return isHexagon ? hexagonBlock(name, columns, gaps.inside) : bandsBlock(name, columns, gaps.inside, shape === "layers");
  });
  const places = new Map(), contexts = [];
  const { placed, repositories } = byRepository(blocks, modules, links, relations, gaps.between, repositoryOf);
  for (const { block, x, y } of placed) {
    for (const [name, [boxX, boxY]] of block.places) places.set(name, [x + boxX, y + boxY]);
    if (block.name === undefined) continue;
    contexts.push({
      name: block.name,
      contour: { x: x + (block.left + block.right) / 2, y, width: block.right - block.left, height: block.height },
      layers: block.layers.map(layer => ({ ...layer, x: layer.x + x, y: layer.y + y })),
    });
  }
  return { places, contexts, repositories };
}

/**
 * @param {string | undefined} context
 * @param {Map<string, Module>} modules
 * @param {Map<string, Size>} sizes
 * @param {Map<string, number>} ranks
 * @param {string[]} zones
 * @param {Map<string, string>} zoneOf
 * @param {number} room
 * @returns {Column[]} one per zone, then one for the boxes in no known zone; an empty one has no width
 */
function columnsOf(context, modules, sizes, ranks, zones, zoneOf, room) {
  const members = [...modules].filter(([, module]) => module.context === context);
  const hasHost = (/** @type {string | undefined} */ host) => host !== undefined && modules.get(host)?.context === context;
  const sizeOf = (/** @type {string} */ name) => /** @type {Size} */ (sizes.get(name));
  const columnOf = (/** @type {string} */ name) => zones.includes(zoneOf.get(name) ?? "") ? zoneOf.get(name) : ELSEWHERE;
  return [...zones, ELSEWHERE].map(zone => {
    const inZone = members.filter(([name, module]) => columnOf(name) === zone && !hasHost(module.beside));
    const tops = inZone.filter(([, module]) => !hasHost(module.under)).map(([name]) => name)
      .sort((a, b) => (ranks.get(a) ?? 0) - (ranks.get(b) ?? 0));
    const folded = (/** @type {string} */ host) => members.filter(([, module]) => module.under === host && !hasHost(module.beside)).map(([name]) => name);
    const rows = tops.flatMap(name => [name, ...folded(name)]).map(name => ({
      name, size: sizeOf(name),
      options: members.filter(([, module]) => module.beside === name).map(([option]) => ({ name: option, size: sizeOf(option) })),
    })).map(row => ({ ...row, isStacked: isTooWide(row.size.width, row.options.map(option => option.size.width), room) }));
    const hostWidth = Math.max(0, ...rows.flatMap(row => [row.size.width, ...row.isStacked ? row.options.map(option => option.size.width) : []]));
    const optionWidth = Math.max(0, ...rows.filter(row => !row.isStacked).flatMap(row => row.options.map(option => option.size.width + OPTION_GAP)));
    return { zone, rows, hostWidth, width: hostWidth + optionWidth, height: total(rows.map(rowHeight)) };
  });
}

/** Whether options go under their host: beside it, they would not be read together. @param {number} host @param {number[]} options widths @param {number} room */
export const isTooWide = (host, options, room) => options.length > 0 && host + OPTION_GAP + Math.max(...options) > room;

const total = (/** @type {number[]} */ heights) => heights.reduce((sum, height) => sum + height, 0) + Math.max(0, heights.length - 1) * ROW_GAP;
const stackHeight = (/** @type {Row} */ row) => total([row.size, ...row.options.map(option => option.size)].map(size => size.height));
const rowHeight = (/** @type {Row} */ row) => row.isStacked ? stackHeight(row) : Math.max(row.size.height, total(row.options.map(option => option.size.height)));

/**
 * One hexagon, the application's: the domain is a plain zone in it, the ports stand astride its border.
 * @param {string | undefined} name
 * @param {Column[]} columns
 * @param {number} gap
 * @returns {Block}
 */
function hexagonBlock(name, columns, gap) {
  /** @type {Map<string, Point>} */
  const places = new Map();
  const column = (/** @type {string} */ zone) => /** @type {Column} */ (columns.find(each => each.zone === zone));
  const [entry, application, domain, exit] = APPLICATION_ZONES.map(column), within = [application, domain].filter(each => each.rows.length);
  const domainHeight = domain.rows.length ? domain.height + 2 * DOMAIN_ROOM.ends : 0;
  const innerHeight = Math.max(domainHeight, application.height);
  const height = Math.max(innerHeight, entry.height, exit.height) + 2 * APPLICATION_ROOM.ends, slant = slantOf(height);
  const hasApplication = name !== undefined && [entry, exit, ...within].some(each => each.rows.length);
  /** @type {Layer[]} */
  const layers = [];
  let x = 0;
  const put = (/** @type {Column} */ each) => { stand(each, x, places); x += each.width; };
  const putThen = (/** @type {Column} */ each) => { if (each.rows.length) { put(each); x += gap; } };
  /** What stands within leaves the slanted sides free, at its own height. */
  const side = APPLICATION_ROOM.sides + slant * innerHeight / height;
  /** Each port's middle on the slanted side itself. @param {Column} ports @param {number} border @param {1 | -1} inward */
  const standAstride = (ports, border, inward) => stand(ports, border - ports.hostWidth / 2, places, middle => inward * slant * Math.abs(middle) / (height / 2));

  putThen(column("api"));
  if (hasApplication) {
    const start = x + entry.hostWidth / 2;
    standAstride(entry, start, 1);
    x = start + (entry.rows.length ? entry.width - entry.hostWidth / 2 + slant + (within.length ? gap : 0) : side);
    for (const each of within) {
      if (each !== within[0]) x += gap;
      if (each !== domain) { put(each); continue; }
      const left = x;
      x += DOMAIN_ROOM.sides;
      put(each);
      x += DOMAIN_ROOM.sides;
      layers.push({ name: "domain", shape: "zone", isCore: true, x: (left + x) / 2, y: 0, width: x - left, height: domainHeight });
    }
    const end = x + (exit.rows.length ? gap + slant + exit.hostWidth / 2 : side);
    standAstride(exit, end, -1);
    layers.unshift({ name: "application", shape: "hexagon", x: (start + end) / 2, y: 0, width: end - start, height });
    x = end + exit.width - exit.hostWidth / 2 + gap;
  } else [entry, application, domain, exit].forEach(putThen);
  putThen(column("spi"));
  putThen(column(ELSEWHERE));
  return { name, places, layers, left: -CONTOUR_ROOM.sides, right: x - gap + CONTOUR_ROOM.sides, height: contourHeight(columns, hasApplication ? height : 0) };
}

/**
 * @param {string | undefined} name
 * @param {string[]} rings outermost first
 * @param {Column[]} columns two per ring, its halves
 * @param {number} gap
 * @returns {Block}
 */
function onionBlock(name, rings, columns, gap) {
  /** @type {Map<string, Point>} */
  const places = new Map();
  const halves = (/** @type {string} */ ring) => SIDES.map(side => /** @type {Column} */ (columns.find(each => each.zone === `${ring}/${side}`)));
  const drawn = rings.filter(ring => halves(ring).some(half => half.rows.length));
  /** @type {Map<string, number>} */
  const heights = new Map();
  let inner = 0;
  for (const ring of [...drawn].reverse()) heights.set(ring, inner = Math.max(inner, ...halves(ring).map(half => half.height)) + 2 * RING_ROOM.ends);

  /** @type {Layer[]} */
  const layers = [];
  const put = (/** @type {number} */ x, /** @type {Column} */ column) => { stand(column, x, places); return x + column.width; };
  /** Draws a ring and all it holds. @param {number} index @param {number} start @returns {number} its right end */
  const draw = (index, start) => {
    const ring = drawn[index], height = Number(heights.get(ring)), room = ringSlant(height) + RING_ROOM.sides, [left, right] = halves(ring);
    const hasInner = index < drawn.length - 1, position = layers.length;
    let x = start + room;
    if (left.rows.length) x = put(x, left) + (hasInner || right.rows.length ? gap : 0);
    if (hasInner) x = draw(index + 1, x) + (right.rows.length ? gap : 0);
    if (right.rows.length) x = put(x, right);
    x += room;
    layers.splice(position, 0, { name: ring, shape: "ring", isCore: ring === rings.at(-1), x: (start + x) / 2, y: 0, width: x - start, height });
    return x;
  };
  let end = drawn.length ? draw(0, 0) : 0;
  const elsewhere = /** @type {Column} */ (columns.at(-1));
  if (elsewhere.rows.length) end = put(end + gap, elsewhere);
  return { name, places, layers, left: -CONTOUR_ROOM.sides, right: end + CONTOUR_ROOM.sides, height: contourHeight(columns, Math.max(inner, 0)) };
}

/**
 * @param {string | undefined} name
 * @param {Column[]} columns
 * @param {number} gap
 * @param {boolean} showsBands
 * @returns {Block}
 */
function bandsBlock(name, columns, gap, showsBands) {
  const places = new Map(), room = showsBands ? BAND_ROOM : { sides: 0, ends: 0 };
  const height = Math.max(...columns.map(column => column.height)) + 2 * room.ends;
  /** @type {Layer[]} */
  const layers = [];
  let x = 0;
  for (const column of columns.filter(each => each.rows.length)) {
    const start = x;
    x += room.sides;
    stand(column, x, places);
    x += column.width + room.sides;
    if (showsBands && name !== undefined && column.zone !== ELSEWHERE) layers.push({ name: column.zone, shape: "band", x: (start + x) / 2, y: 0, width: x - start, height });
    x += gap;
  }
  return { name, places, layers, left: -CONTOUR_ROOM.sides, right: x - gap + CONTOUR_ROOM.sides, height: contourHeight(columns, height) };
}

/** Even above and below, so a context's boxes sit on its middle line. @param {Column[]} columns @param {number} layersHeight */
const contourHeight = (columns, layersHeight) =>
  Math.max(layersHeight, ...columns.map(column => column.height)) + 2 * Math.max(CONTOUR_ROOM.top, CONTOUR_ROOM.bottom);

/**
 * A column's rows, centred on the middle line; options just right of their host, or under it.
 * @param {Column} column
 * @param {number} left
 * @param {Map<string, Point>} places
 * @param {(middle: number) => number} [shiftAt] how far right a row moves, from the height it stands at
 */
function stand({ rows, hostWidth, height }, left, places, shiftAt = () => 0) {
  let top = -height / 2;
  for (const row of rows) {
    const middle = top + rowHeight(row) / 2, start = left + shiftAt(middle);
    if (row.isStacked) {
      let y = top;
      for (const { name, size } of [row, ...row.options]) {
        places.set(name, [start + hostWidth / 2, y + size.height / 2]);
        y += size.height + ROW_GAP;
      }
      top += rowHeight(row) + ROW_GAP;
      continue;
    }
    places.set(row.name, [start + hostWidth / 2, middle]);
    let optionTop = middle - total(row.options.map(option => option.size.height)) / 2;
    for (const { name, size } of row.options) {
      places.set(name, [start + hostWidth + OPTION_GAP + size.width / 2, optionTop + size.height / 2]);
      optionTop += size.height + ROW_GAP;
    }
    top += rowHeight(row) + ROW_GAP;
  }
}

/**
 * The contexts of a repository stand together in its frame, and the repositories one after the
 * other the same way. Without a repository, a context stands on its own.
 * @param {Block[]} blocks
 * @param {Map<string, Module>} modules
 * @param {Link[]} links
 * @param {Relation[]} relations
 * @param {number} gap
 * @param {Map<string, string>} repositoryOf
 * @returns {{ placed: { block: Block, x: number, y: number }[], repositories: import("./types.js").PlacedRepository[] }}
 */
function byRepository(blocks, modules, links, relations, gap, repositoryOf) {
  if (!repositoryOf.size) return { placed: alongDependencies(blocks, modules, links, relations, gap), repositories: [] };
  // A repository may have the name of a context: the key says which of the two it is.
  const ownerOf = (/** @type {string | undefined} */ context) => {
    const repository = repositoryOf.get(context ?? "");
    return repository ? `repo ${repository}` : context;
  };
  const inside = new Map([...new Set(blocks.map(block => ownerOf(block.name)))].map(owner =>
    [owner, alongDependencies(blocks.filter(block => ownerOf(block.name) === owner), modules, links, relations, gap)]));
  const frames = [...inside].map(([owner, placed]) => framed(owner, placed, owner?.startsWith("repo ") ?? false));
  /** @type {{ block: Block, x: number, y: number }[]} */
  const all = [];
  const repositories = [];
  for (const { block: frame, x, y } of alongDependencies(frames, modules, links, relations, gap, ownerOf)) {
    for (const each of inside.get(frame.name) ?? []) all.push({ block: each.block, x: x + each.x, y: y + each.y });
    if (frame.name?.startsWith("repo "))
      repositories.push({ name: frame.name.slice(5), contour: { x: x + (frame.left + frame.right) / 2, y, width: frame.right - frame.left, height: frame.height } });
  }
  return { placed: all, repositories };
}

/** What stands together, as one block. @param {string | undefined} name @param {{ block: Block, x: number, y: number }[]} placed @param {boolean} isRepository @returns {Block} */
function framed(name, placed, isRepository) {
  const room = isRepository ? REPOSITORY_ROOM : { sides: 0, ends: 0 };
  return {
    name, layers: [],
    places: new Map(placed.flatMap(({ block, x, y }) => [...block.places].map(([box, [boxX, boxY]]) => /** @type {[string, Point]} */ ([box, [x + boxX, y + boxY]])))),
    left: Math.min(...placed.map(({ block, x }) => x + block.left)) - room.sides,
    right: Math.max(...placed.map(({ block, x }) => x + block.right)) + room.sides,
    height: 2 * Math.max(...placed.map(({ block, y }) => Math.abs(y) + block.height / 2)) + 2 * room.ends,
  };
}

/**
 * A context stands right of every context that depends on it; several side by side are stacked,
 * in the order of the boxes that lead to them.
 * @param {Block[]} blocks
 * @param {Map<string, Module>} modules
 * @param {Link[]} links
 * @param {Relation[]} relations
 * @param {number} gap
 * @param {(context: string | undefined) => string | undefined} [ownerOf] the block a context stands in: itself, or its repository
 * @returns {{ block: Block, x: number, y: number }[]}
 */
function alongDependencies(blocks, modules, links, relations, gap, ownerOf = context => context) {
  const contextOf = (/** @type {string} */ name) => ownerOf(modules.get(name)?.context);
  const crossing = links.filter(link => contextOf(link.from) !== contextOf(link.to));
  const directed = relations.map(({ downstream, upstream }) => [ownerOf(downstream), ownerOf(upstream)]);
  const related = (/** @type {string | undefined} */ a, /** @type {string | undefined} */ b) =>
    directed.some(([downstream, upstream]) => (downstream === a && upstream === b) || (downstream === b && upstream === a));
  // A relation tells the direction; without one, who calls does.
  const edges = /** @type {[string | undefined, string | undefined][]} */ ([
    ...directed,
    ...crossing.map(link => [contextOf(link.from), contextOf(link.to)]).filter(([from, to]) => !related(from, to)),
  ]);
  const depth = depthsOf(blocks.map(block => block.name), edges);

  /** @type {{ block: Block, x: number, y: number }[]} */
  const placed = [];
  /** @type {Map<string, number>} */
  const heightOf = new Map();
  let left = 0;
  for (const level of [...new Set(depth.values())].sort((a, b) => a - b)) {
    const stack = blocks.filter(block => depth.get(block.name) === level);
    const pull = (/** @type {Block} */ block) => {
      const heights = crossing.flatMap(({ from, to }) =>
        contextOf(to) === block.name && heightOf.has(from) ? [Number(heightOf.get(from))] : contextOf(from) === block.name && heightOf.has(to) ? [Number(heightOf.get(to))] : []);
      return heights.length ? heights.reduce((sum, height) => sum + height, 0) / heights.length : 0;
    };
    const pulls = new Map(stack.map(block => [block, pull(block)]));
    stack.sort((a, b) => Number(pulls.get(a)) - Number(pulls.get(b)));
    let top = -(stack.reduce((sum, block) => sum + block.height, 0) + (stack.length - 1) * STACK_GAP) / 2;
    for (const block of stack) {
      const x = left - block.left, y = top + block.height / 2;
      placed.push({ block, x, y });
      for (const [name, [, boxY]] of block.places) heightOf.set(name, y + boxY);
      top += block.height + STACK_GAP;
    }
    left += Math.max(...stack.map(block => block.right - block.left)) + gap;
  }
  return placed;
}
