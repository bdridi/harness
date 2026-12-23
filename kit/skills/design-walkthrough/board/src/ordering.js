// @ts-check
// Who stands above whom in a layer: the order of the scene, then swapped while a swap uncrosses
// links or shortens them. Decided once for the whole walk, so no box jumps from step to step.

/** @typedef {import("./types.js").Step} Step */
/** @typedef {import("./types.js").Module} Module */
/** @typedef {import("./types.js").Link} Link */

const CROSSING_COST = 10;
const MAX_ROUNDS = 12;

/**
 * @param {Map<string, Module>} modules every module of the walk, in order of appearance
 * @param {Link[]} links every link of the walk
 * @param {Map<string, string>} zoneOf
 * @returns {Map<string, number>} module name -> its rank in its layer of its context
 */
export function ranksIn(modules, links, zoneOf) {
  const lanes = [...new Set([...modules.values()].flatMap(module => module.lane ?? []))];
  /** @type {Map<string, string[]>} */
  const columns = new Map();
  for (const [name, module] of modules) {
    if (module.under || module.beside) continue;
    const key = `${module.context}/${zoneOf.get(name)}`;
    columns.set(key, [...columns.get(key) ?? [], name]);
  }
  const laneOf = (/** @type {string} */ name) => Math.max(0, lanes.indexOf(modules.get(name)?.lane ?? ""));
  for (const column of columns.values()) column.sort((a, b) => laneOf(a) - laneOf(b));
  const columnOf = new Map([...columns].flatMap(([key, names]) => names.map(name => [name, key])));
  const inside = links.filter(({ from, to }) => columnOf.has(from) && columnOf.has(to) && modules.get(from)?.context === modules.get(to)?.context);
  untangle([...columns.values()], inside, columnOf);
  return new Map([...columns.values()].flatMap(column => column.map((name, rank) => [name, rank])));
}

/** @param {string[][]} columns changed in place @param {Link[]} links @param {Map<string, string>} columnOf */
function untangle(columns, links, columnOf) {
  let best = tangleOf(columns, links, columnOf);
  for (let round = 0, better = true; better && round < MAX_ROUNDS; round++) {
    better = false;
    for (const column of columns)
      for (let i = 0; i < column.length; i++)
        for (let j = i + 1; j < column.length; j++) {
          [column[i], column[j]] = [column[j], column[i]];
          const tangle = tangleOf(columns, links, columnOf);
          if (tangle < best) { best = tangle; better = true; }
          else [column[i], column[j]] = [column[j], column[i]];
        }
  }
}

/** @param {string[][]} columns @param {Link[]} links @param {Map<string, string>} columnOf */
function tangleOf(columns, links, columnOf) {
  const height = new Map(columns.flatMap(column => column.map((name, rank) => /** @type {[string, number]} */ ([name, rank - (column.length - 1) / 2]))));
  const at = (/** @type {string} */ name) => /** @type {number} */ (height.get(name));
  let tangle = 0;
  links.forEach((a, index) => {
    tangle += Math.abs(at(a.from) - at(a.to));
    for (const b of links.slice(index + 1)) {
      if (columnOf.get(a.from) === columnOf.get(a.to)) continue;
      const same = columnOf.get(a.from) === columnOf.get(b.from) && columnOf.get(a.to) === columnOf.get(b.to);
      const mirrored = columnOf.get(a.from) === columnOf.get(b.to) && columnOf.get(a.to) === columnOf.get(b.from);
      const [start, end] = mirrored ? [b.to, b.from] : [b.from, b.to];
      if ((same || mirrored) && (at(a.from) - at(start)) * (at(a.to) - at(end)) < 0) tangle += CROSSING_COST;
    }
  });
  return tangle;
}
