// @ts-check
// The links of the board: routed, their labels set where nothing is, and the
// pattern of each relation on the very link that crosses the border, where the translation happens.

import { PILL_HEIGHT, pillWidth, relationLabels, repositoryTitleOf, titlesOf } from "./contexts.js";
import { routesFor } from "./router.js";
import { textWidth } from "./text-width.js";

/** @typedef {import("./types.js").Point} Point */
/** @typedef {import("./types.js").Link} Link */
/** @typedef {import("./types.js").PlacedLink} PlacedLink */
/** @typedef {import("./types.js").PlacedBox} PlacedBox */
/** @typedef {import("./types.js").PlacedContext} PlacedContext */
/** @typedef {import("./types.js").Relation} Relation */
/** @typedef {import("./types.js").Pill} Pill */
/** @typedef {import("./geometry.js").Rectangle} Rectangle */

export const LABEL_FONT = "14px system-ui, sans-serif";
const LABEL_HEIGHT = 22;
const LABEL_ROOM = 12;
const ALONG = [.5, .3, .7, .15, .85];
const BADGE_ROOM = 14;
const UPRIGHT_COST = 400;

/**
 * @param {Link[]} links
 * @param {Relation[]} relations
 * @param {PlacedBox[]} boxes
 * @param {PlacedContext[]} contexts
 * @param {import("./types.js").PlacedRepository[]} [repositories]
 * @returns {PlacedLink[]} the links, then one line per relation no link carries
 */
export function routedLinks(links, relations, boxes, contexts, repositories = []) {
  const box = new Map(boxes.map(each => [each.name, each])), context = new Map(contexts.map(each => [each.name, each]));
  const contextOf = (/** @type {string} */ name) => box.get(name)?.context;
  const joins = (/** @type {Link} */ link, /** @type {Relation} */ { downstream, upstream }) =>
    (contextOf(link.from) === downstream && contextOf(link.to) === upstream) || (contextOf(link.from) === upstream && contextOf(link.to) === downstream);
  const shown = relations.filter(({ downstream, upstream }) => context.has(downstream) && context.has(upstream) && downstream !== upstream);
  const bare = shown.filter(relation => !links.some(link => joins(link, relation)));
  const others = (/** @type {(string | undefined)[]} */ names) => contexts.filter(each => !names.includes(each.name)).map(each => each.contour);
  const contourOf = (/** @type {string} */ name) => /** @type {PlacedContext} */ (context.get(name)).contour;

  const titles = [...contexts.flatMap(titlesOf), ...repositories.map(repositoryTitleOf)];
  const shells = contexts.flatMap(each => each.layers).filter(layer => layer.shape !== "band");
  // A link between two boxes outside a hexagon or a ring goes round it: what does not touch the domain does not cross it.
  const strangers = (/** @type {string[]} */ ends) => shells.filter(layer => !ends.some(name => isInside(box.get(name), layer)));

  const routes = routesFor([
    ...links.map(({ from, to }) => ({
      from: /** @type {Rectangle} */ (box.get(from)), to: /** @type {Rectangle} */ (box.get(to)), forbidden: others([contextOf(from), contextOf(to)]),
      avoided: [...titles, ...strangers([from, to])],
    })),
    ...bare.map(({ downstream, upstream }) => ({ from: contourOf(downstream), to: contourOf(upstream), forbidden: others([downstream, upstream]), avoided: titles })),
  ], boxes, contexts.map(each => each.contour));

  const carried = links.map((link, index) => {
    const relation = shown.find(each => joins(link, each) && links.findIndex(other => joins(other, each)) === index);
    return { link, route: routes[index], pills: relation ? pillsOn(routes[index], relation, contourOf) : [] };
  });
  const alone = bare.map((relation, index) => {
    const route = routes[links.length + index];
    return { link: { from: relation.downstream, to: relation.upstream }, route, pills: pillsOn(route, relation, contourOf) };
  });
  /** @type {Rectangle[]} */
  const taken = [...boxes.map(withItsBadge), ...titles, ...[...carried, ...alone].flatMap(each => each.pills.map(pillRectangle))];
  return [...carried, ...alone].map(({ link, route, pills }) => {
    const at = labelPlace(link.label, route, taken);
    return { ...link, route, labelAt: at, pills };
  });
}

/**
 * @param {Point[]} route
 * @param {Relation} relation
 * @param {(name: string) => Rectangle} contourOf
 * @returns {Pill[]} each side's pattern where the link crosses that side's contour
 */
function pillsOn(route, relation, contourOf) {
  const labels = relationLabels(relation), at = [relation.downstream, relation.upstream].map(name => borderOn(route, contourOf(name)));
  if (labels.length === 1) return [{ label: labels[0], at: [(at[0][0] + at[1][0]) / 2, (at[0][1] + at[1][1]) / 2] }];
  return labels.map((label, index) => ({ label, at: at[index] }));
}

/** @param {Point[]} route @param {Rectangle} contour @returns {Point} where the route meets the contour, else its nearest end */
function borderOn(route, { x, y, width, height }) {
  const [left, right, top, bottom] = [x - width / 2, x + width / 2, y - height / 2, y + height / 2];
  const holds = (/** @type {Point} */ [px, py]) => px > left && px < right && py > top && py < bottom;
  for (let i = 1; i < route.length; i++) {
    const [a, b] = [route[i - 1], route[i]];
    if (holds(a) === holds(b)) continue;
    const [inside, outside] = holds(a) ? [a, b] : [b, a];
    return [Math.min(right, Math.max(left, outside[0] === inside[0] ? inside[0] : outside[0])), Math.min(bottom, Math.max(top, outside[1] === inside[1] ? inside[1] : outside[1]))];
  }
  const away = (/** @type {Point} */ [px, py]) => Math.abs(px - x) / width + Math.abs(py - y) / height;
  const first = route[0], last = route[route.length - 1];
  return away(first) < away(last) ? first : last;
}

/** @param {Pill} pill @returns {Rectangle} */
const pillRectangle = ({ label, at: [x, y] }) => ({ x, y, width: pillWidth(label), height: PILL_HEIGHT });

/**
 * @param {string | undefined} label
 * @param {Point[]} route
 * @param {Rectangle[]} taken grows with the place chosen
 * @returns {Point | undefined}
 */
function labelPlace(label, route, taken) {
  if (label === undefined) return undefined;
  const width = textWidth(label, LABEL_FONT) + LABEL_ROOM;
  let best = { cost: Infinity, x: 0, y: 0, width, height: LABEL_HEIGHT };
  for (let i = 1; i < route.length; i++) {
    const [[fromX, fromY], [toX, toY]] = [route[i - 1], route[i]], isUpright = fromX === toX;
    const spare = isUpright ? 0 : Math.max(0, width - Math.abs(toX - fromX));
    const besides = isUpright ? [0, width / 2 + 4, -width / 2 - 4] : [0];
    for (const along of ALONG) for (const beside of besides) {
      const place = { x: fromX + (toX - fromX) * along + beside, y: fromY + (toY - fromY) * along, width, height: LABEL_HEIGHT };
      const cost = taken.reduce((sum, other) => sum + overlap(place, other), 0) * 10 + spare * 10 + (isUpright ? UPRIGHT_COST : 0) + Math.abs(along - .5) * 20 + Math.abs(beside) * .5 - Math.abs(toX - fromX) * .1;
      if (cost < best.cost) best = { cost, ...place };
    }
  }
  taken.push(best);
  return [best.x, best.y];
}

/** The step's number sits astride a corner. @param {PlacedBox} box @returns {Rectangle} */
const withItsBadge = ({ x, y, width, height }) => ({ x, y, width: width + 2 * BADGE_ROOM, height: height + 2 * BADGE_ROOM });

/** @param {PlacedBox | undefined} box @param {Rectangle} layer */
const isInside = (box, layer) => box !== undefined && Math.abs(box.x - layer.x) < layer.width / 2 && Math.abs(box.y - layer.y) < layer.height / 2;

/** @param {Rectangle} a @param {Rectangle} b @returns {number} the area they share */
const overlap = (a, b) =>
  Math.max(0, (a.width + b.width) / 2 - Math.abs(a.x - b.x)) * Math.max(0, (a.height + b.height) / 2 - Math.abs(a.y - b.y));
