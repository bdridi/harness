// @ts-check
// Links as right-angled paths that go round: never through a box, never through a bounded context
// they neither leave nor enter, and crossing or running over another link only when there is no
// other way. The shortest path on the lines that run along the boxes, a turn costing a detour.

/** @typedef {import("./types.js").Point} Point */
/** @typedef {import("./geometry.js").Rectangle} Rectangle */
/** @typedef {{ from: Rectangle, to: Rectangle, forbidden: Rectangle[], avoided?: Rectangle[] }} Journey
 * `forbidden`: the contexts it has no business in; `avoided`: what it goes round when it can */

const CLEARANCES = [20, 34];
const DOCKS = [0, -14, 14];
const KEEP_OFF = 9;
const TURN = 60;
const CROSSING = 150;
const SHARING = 6;
const AWKWARD_SIDE = 70;
const MERGE = 5;
const ALONG_BORDER = 10;

const RIGHT = 0, LEFT = 1, DOWN = 2, UP = 3;
const STEP_X = [1, -1, 0, 0], STEP_Y = [0, 0, 1, -1];
const BACK = [LEFT, RIGHT, UP, DOWN];

/**
 * @param {Journey[]} journeys
 * @param {Rectangle[]} boxes what no path goes through
 * @param {Rectangle[]} [borders] what a path crosses but never runs along
 * @returns {Point[][]} one path per journey, in the same order; a straight line when none was found
 */
export function routesFor(journeys, boxes, borders = []) {
  const grid = new Grid(boxes, journeys, borders);
  /** @type {Point[][]} */
  const routes = new Array(journeys.length);
  const distance = ({ from, to }) => Math.abs(from.x - to.x) + Math.abs(from.y - to.y);
  // The short ones first: they have the least room to go round.
  const inOrder = journeys.map((journey, index) => ({ journey, index })).sort((a, b) => distance(a.journey) - distance(b.journey));
  for (const { journey, index } of inOrder)
    routes[index] = grid.route(journey) ?? grid.route({ ...journey, avoided: [] }) ?? [[journey.from.x, journey.from.y], [journey.to.x, journey.to.y]];
  return routes;
}

class Grid {
  /** @param {Rectangle[]} boxes @param {Journey[]} journeys @param {Rectangle[]} borders */
  constructor(boxes, journeys, borders) {
    const stops = [...boxes, ...journeys.flatMap(({ from, to, forbidden, avoided = [] }) => [from, to, ...forbidden, ...avoided])];
    this.boxes = boxes;
    this.uprights = borders.flatMap(({ x, y, width, height }) => [-1, 1].map(side => ({ at: x + side * width / 2, from: y - height / 2, to: y + height / 2 })));
    this.levels = borders.flatMap(({ x, y, width, height }) => [-1, 1].map(side => ({ at: y + side * height / 2, from: x - width / 2, to: x + width / 2 })));
    this.xs = linesOf(stops.map(({ x, width }) => ({ middle: x, half: width / 2 })));
    this.ys = linesOf(stops.map(({ y, height }) => ({ middle: y, half: height / 2 })));
    const size = this.xs.length * this.ys.length;
    /** How many paths already run through each point, along x then along y. */
    this.alongX = new Uint8Array(size);
    this.alongY = new Uint8Array(size);
    /** Stamped per search, so nothing is cleared between two. */
    this.cost = new Float64Array(size * 4);
    this.previous = new Int32Array(size * 4);
    this.stamp = new Int32Array(size * 4);
    this.search = 0;
  }

  /** @param {Journey} journey @returns {Point[] | null} */
  route(journey) {
    const { from, to } = journey, columns = this.xs.length;
    const isBlocked = this.blocker(journey);
    const docks = this.docksOf(to), search = ++this.search, heap = new Heap();
    const remaining = (/** @type {number} */ point) =>
      Math.max(0, Math.abs(this.xs[point % columns] - to.x) - to.width / 2) + Math.max(0, Math.abs(this.ys[Math.floor(point / columns)] - to.y) - to.height / 2);
    const reach = (/** @type {number} */ point, /** @type {number} */ direction, /** @type {number} */ cost, /** @type {number} */ previous) => {
      const state = point * 4 + direction;
      if (this.stamp[state] === search && this.cost[state] <= cost) return;
      this.stamp[state] = search;
      this.cost[state] = cost;
      this.previous[state] = previous;
      heap.push(cost + remaining(point), state);
    };
    for (const [point, outward] of this.docksOf(from)) reach(point, outward, outward === RIGHT ? 0 : AWKWARD_SIDE, -1);
    for (let state = heap.pop(); state !== -1; state = heap.pop()) {
      const point = state >> 2, direction = state & 3, cost = this.cost[state];
      if (this.previous[state] !== -1 && docks.get(point) === BACK[direction]) return this.taken(state);
      const x = point % columns, y = Math.floor(point / columns), isStart = this.previous[state] === -1;
      for (let turn = 0; turn < 4; turn++) {
        if (turn === BACK[direction] || (isStart && turn !== direction)) continue;
        const nextX = x + STEP_X[turn], nextY = y + STEP_Y[turn];
        if (nextX < 0 || nextY < 0 || nextX >= columns || nextY >= this.ys.length || isBlocked(x, y, nextX, nextY)) continue;
        const next = nextY * columns + nextX, isAcross = turn < 2;
        const length = Math.abs(this.xs[nextX] - this.xs[x]) + Math.abs(this.ys[nextY] - this.ys[y]);
        const along = isAcross ? this.alongX : this.alongY, over = isAcross ? this.alongY : this.alongX;
        const shares = along[point] && along[next] ? length * SHARING + TURN : 0;
        reach(next, turn, cost + length + shares + (turn === direction ? 0 : TURN) + (over[next] ? CROSSING : 0), state);
      }
    }
    return null;
  }

  /** The points where a path may leave a rectangle or enter it, with the way out. @param {Rectangle} r @returns {Map<number, number>} */
  docksOf({ x, y, width, height }) {
    const docks = new Map(), columns = this.xs.length;
    const add = (/** @type {number} */ atX, /** @type {number} */ atY, /** @type {number} */ outward) => docks.set(nearest(this.ys, atY) * columns + nearest(this.xs, atX), outward);
    for (const dock of DOCKS) {
      add(x + width / 2, y + dock, RIGHT);
      add(x - width / 2, y + dock, LEFT);
      add(x + dock, y + height / 2, DOWN);
      add(x + dock, y - height / 2, UP);
    }
    return docks;
  }

  /** @param {Journey} journey @returns {(x: number, y: number, nextX: number, nextY: number) => boolean} */
  blocker({ from, to, forbidden, avoided = [] }) {
    const isEnd = (/** @type {Rectangle} */ box) => isSame(box, from) || isSame(box, to);
    const walls = [
      ...this.boxes.map(box => wall(box, isEnd(box) ? -1 : KEEP_OFF)),
      ...[from, to].map(end => wall(end, -1)),
      ...forbidden.map(context => wall(context, KEEP_OFF)),
      ...avoided.map(each => wall(each, 2)),
    ];
    return (x, y, nextX, nextY) => {
      const left = Math.min(this.xs[x], this.xs[nextX]), right = Math.max(this.xs[x], this.xs[nextX]);
      const top = Math.min(this.ys[y], this.ys[nextY]), bottom = Math.max(this.ys[y], this.ys[nextY]);
      const runsAlong = left === right
        ? this.uprights.some(({ at, from, to }) => Math.abs(at - left) < ALONG_BORDER && bottom > from && top < to)
        : this.levels.some(({ at, from, to }) => Math.abs(at - top) < ALONG_BORDER && right > from && left < to);
      return runsAlong || walls.some(each => right > each.left && left < each.right && bottom > each.top && top < each.bottom);
    };
  }

  /** Reads the path back from its end, and marks the points it runs through. @param {number} end @returns {Point[]} */
  taken(end) {
    const columns = this.xs.length;
    /** @type {Point[]} */
    const path = [];
    for (let state = end; state !== -1; state = this.previous[state]) {
      const point = state >> 2, along = (state & 3) < 2 ? this.alongX : this.alongY;
      along[point]++;
      if (this.previous[state] !== -1) along[this.previous[state] >> 2]++;
      path.unshift([this.xs[point % columns], this.ys[Math.floor(point / columns)]]);
    }
    return withoutStraightStops(path);
  }
}

/** @param {{ middle: number, half: number }[]} spans @returns {number[]} sorted; edges and middles are kept exact, near clearances merged */
function linesOf(spans) {
  const exact = spans.flatMap(({ middle, half }) => [middle - half, middle + half, ...DOCKS.map(dock => middle + dock)]);
  const clear = spans.flatMap(({ middle, half }) => CLEARANCES.flatMap(room => [middle - half - room, middle + half + room]));
  const lines = [...new Set(exact.map(line => Math.round(line * 10) / 10))].sort((a, b) => a - b);
  for (const line of clear.sort((a, b) => a - b))
    if (Math.abs(lines[nearest(lines, line)] - line) > MERGE) lines.splice(lines.findIndex(other => other > line) >>> 0, 0, line);
  return lines.sort((a, b) => a - b);
}

/** @param {number[]} sorted @param {number} value @returns {number} the index of the closest */
function nearest(sorted, value) {
  let low = 0, high = sorted.length - 1;
  while (low < high) {
    const middle = (low + high) >> 1;
    if (sorted[middle] < value) low = middle + 1; else high = middle;
  }
  return low > 0 && value - sorted[low - 1] < sorted[low] - value ? low - 1 : low;
}

/** @param {Rectangle} r @param {number} room */
const wall = ({ x, y, width, height }, room) =>
  ({ left: x - width / 2 - room, right: x + width / 2 + room, top: y - height / 2 - room, bottom: y + height / 2 + room });

/** @param {Rectangle} a @param {Rectangle} b */
const isSame = (a, b) => a.x === b.x && a.y === b.y && a.width === b.width && a.height === b.height;

/** @param {Point[]} path @returns {Point[]} its ends and its corners */
const withoutStraightStops = path => path.filter(([x, y], index) => {
  const before = path[index - 1], after = path[index + 1];
  return !before || !after || !((before[0] === x && x === after[0]) || (before[1] === y && y === after[1]));
});

/** A binary heap of states by cost. */
class Heap {
  /** @type {number[]} */ keys = [];
  /** @type {number[]} */ values = [];

  /** @param {number} key @param {number} value */
  push(key, value) {
    let hole = this.keys.length;
    while (hole > 0) {
      const parent = (hole - 1) >> 1;
      if (this.keys[parent] <= key) break;
      this.keys[hole] = this.keys[parent]; this.values[hole] = this.values[parent];
      hole = parent;
    }
    this.keys[hole] = key; this.values[hole] = value;
  }

  /** @returns {number} -1 when empty */
  pop() {
    if (!this.keys.length) return -1;
    const top = this.values[0], key = /** @type {number} */ (this.keys.pop()), value = /** @type {number} */ (this.values.pop());
    const size = this.keys.length;
    if (!size) return top;
    let hole = 0;
    for (let child = 1; child < size; child = 2 * hole + 1) {
      if (child + 1 < size && this.keys[child + 1] < this.keys[child]) child++;
      if (this.keys[child] >= key) break;
      this.keys[hole] = this.keys[child]; this.values[hole] = this.values[child];
      hole = child;
    }
    this.keys[hole] = key; this.values[hole] = value;
    return top;
  }
}
