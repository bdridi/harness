// @ts-check
// The shapes the board's modules pass to each other. Types only: nothing runs here.

/** @typedef {[number, number]} Point */

/**
 * The team's picture of its project (grammar.js).
 * @typedef {{ at: Point, label?: string }} Zone
 * @typedef {{ flow: "right" | "down", zones: Record<string, Zone>, architecture?: Architecture, rings?: string[] }} Grammar
 * @typedef {"hexagon" | "onion" | "layers"} Architecture how the layers of a bounded context are drawn
 */

/**
 * One line of the scene, read.
 * @typedef {"heart" | "ripple" | "context" | "sketch"} Role sketch: code that does not exist yet
 * @typedef {{ kind: "module", name: string, zone?: string, context?: string, is?: string, lane?: string, under?: string, beside?: string, role?: Role, symbol?: string }} ModuleStatement
 * @typedef {{ kind: "place", name: string, at: Point }} PlaceStatement
 * @typedef {{ kind: "file", name: string, path: string }} FileStatement
 * @typedef {{ kind: "link", from: string, to: string, label?: string, symbol?: string }} LinkStatement
 * @typedef {{ kind: "relation" } & Relation} RelationStatement
 * @typedef {{ kind: "remove", name: string }} RemoveStatement
 * @typedef {{ kind: "frame", names: string[] }} FrameStatement
 * @typedef {ModuleStatement | PlaceStatement | FileStatement | LinkStatement | RelationStatement | RemoveStatement | FrameStatement} Statement
 */

/**
 * A step of the walk as written: its statements, and for each module it opens, the core lines shown.
 * @typedef {{ title: string, statements: Statement[], open: Map<string, string[]> }} Step
 */

/**
 * A module as the walk knows it at one step.
 * @typedef {{ zone?: string, context?: string, is?: string, lane?: string, under?: string, beside?: string, role: Role, symbol?: string }} Module
 * @typedef {{ from: string, to: string, label?: string, symbol?: string }} Link symbol: what the code of `from` calls
 * What a module calls through one link, and the words to find it by, the surest first.
 * @typedef {{ name: string, symbol?: string, label?: string, names: string[] }} Callee
 *
 * How two bounded contexts relate: the pattern of the downstream side, then of the upstream one.
 * @typedef {{ downstream: string, upstream: string, patterns: string[] }} Relation
 */

/**
 * What the board draws at one step. `chips` are the numbers of the steps about the box.
 * @typedef {{ name: string, x: number, y: number, width: number, height: number, zone?: string, context?: string, is?: string, role: Role, symbol?: string, hunk?: string[], callees: Callee[], chips: number[] }} PlacedBox
 * A link's `route` goes round the boxes, `labelAt` is where its label found room, `pills` the
 * patterns it carries across two contexts.
 * @typedef {{ label: string, at: Point }} Pill
 * @typedef {Link & { route: Point[], labelAt?: Point, pills: Pill[] }} PlacedLink
 * @typedef {{ name: string, shape: "hexagon" | "zone" | "ring" | "band", isCore?: boolean, x: number, y: number, width: number, height: number }} Layer
 * @typedef {{ name: string, contour: import("./geometry.js").Rectangle, layers: Layer[] }} PlacedContext
 * @typedef {{ name: string, contour: import("./geometry.js").Rectangle }} PlacedRepository a frame round its contexts, when the walk shows several
 * @typedef {{ boxes: PlacedBox[], links: PlacedLink[], relations: Relation[], contexts: PlacedContext[], repositories: PlacedRepository[] }} Layout
 * @typedef {{ title: string, layout: Layout, added: Set<string>, spot: Set<string>, contexts: string[] }} State contexts: every one of the walk, in order of appearance
 */

/**
 * A file whole, in diff form against the base. `old` and `now` are its line numbers on each side.
 * @typedef {"add" | "del" | "ctx"} LineKind
 * @typedef {{ from: number, to: number }} CharacterRange
 * @typedef {{ kind: LineKind, code: string, old: number | null, now: number | null, marks?: CharacterRange[] }} FileLine
 * @typedef {{ path: string, lines: FileLine[] }} BoardFile
 * @typedef {{ first: number, count: number }} LineRange
 */

export {};
