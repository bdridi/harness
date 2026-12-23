// @ts-check
// Where, in the code a box shows, it calls the boxes its links go to. Read from the link: its
// `~ symbol`, else its label when that is a name, else the name of the other box or of its file.

import { declarationKeywords } from "../language.js";
import { isInert } from "./syntax.js";

/** @typedef {import("./types.js").Link} Link */
/** @typedef {import("./types.js").Callee} Callee */
/** @typedef {import("./types.js").CharacterRange} CharacterRange */
/** @typedef {CharacterRange & { callee: string }} Call */

const RECEIVER = String.raw`(?:[A-Za-z_]\w*(?:\(\))?[?!]{0,2}(?:\.|->|::))`;
const CALLED = String.raw`(?=\s*(?:<[^<>()]*>)?\s*[({])`;
const CONTROL = /\b(if|for|while|switch|when|else|return|try|catch|do)\b|=/;

/** The one label the board knows: `from` implements the interface `to`, it does not call it. @param {{ label?: string }} link */
export const isImplementing = link => link.label === "implements";

/**
 * @param {string} module
 * @param {Link[]} links
 * @param {Map<string, import("./types.js").BoardFile>} files
 * @returns {Callee[]} what the module's code calls, by its links
 */
export const calleesOf = (module, links, files) => links.filter(link => link.from === module && !isImplementing(link)).map(({ to, label, symbol }) => ({
  name: to,
  symbol: symbol?.split(".").at(-1),
  label: label?.match(/^([A-Za-z_]\w*)(?:\(\))?$/)?.[1],
  names: namesOf(to, files.get(to)?.path),
}));

/** `fiscal-compute` in FiscalCompute.kt: FiscalCompute, fiscalCompute. @param {string} module @param {string} [path] */
function namesOf(module, path) {
  const fileName = path?.split("/").at(-1)?.replace(/\..*$/, "");
  const names = [fileName, module].flatMap(name => name ? [name.replace(/-+(\w)/g, (_, letter) => letter.toUpperCase())] : []);
  return [...new Set(names.flatMap(name => [name[0].toUpperCase() + name.slice(1), name[0].toLowerCase() + name.slice(1)]))];
}

/**
 * @param {string[]} lines of code, without their sign
 * @param {Callee[]} callees
 * @returns {Call[][]} for each line, the calls it makes, left to right, never one over another
 */
export function callsIn(lines, callees) {
  /** @type {Call[][]} */
  const calls = lines.map(() => []);
  for (const callee of callees) {
    // The surest sign that finds something wins: a guess never adds to it.
    for (const pattern of patternsOf(callee)) {
      const found = lines.map(line => matchesIn(line, pattern));
      if (!found.some(ranges => ranges.length)) continue;
      found.forEach((ranges, index) => {
        for (const range of ranges)
          if (!calls[index].some(call => call.from < range.to && range.from < call.to)) calls[index].push({ ...range, callee: callee.name });
      });
      break;
    }
  }
  return calls.map(line => line.sort((a, b) => a.from - b.from));
}

/** @param {Callee} callee @returns {string[]} */
function patternsOf({ symbol, label, names }) {
  const any = names.join("|");
  return [
    ...symbol ? [`${RECEIVER}*\\b${symbol}\\b`] : [],
    ...label ? [`${RECEIVER}*\\b${label}\\b${CALLED}`, `${RECEIVER}+${label}\\b`] : [],
    `${RECEIVER}*\\b(?:${any})\\b${CALLED}`,
    `\\b(?:${any})[?!]{0,2}(?:\\.|->|::)\\w+`,
    `\\b(?:${names.filter(name => /^[A-Z]/.test(name)).join("|")})\\b`,
  ];
}

/** @param {string} line @param {string} pattern @returns {CharacterRange[]} */
const matchesIn = (line, pattern) => [...line.matchAll(new RegExp(pattern, "g"))]
  .map(match => ({ from: match.index, to: match.index + match[0].length }))
  .filter(range => !isDeclared(line, range) && !isInert(line, range));

/** `fun grow(…)`, or `Money grow(…) {`: the caller's own method of that name is not a call. @param {string} line @param {CharacterRange} range */
function isDeclared(line, { from, to }) {
  const before = line.slice(0, from), isMethodHead = /^\s*(?:[\w<>[\],@?]+\s+)*$/.test(before) && !CONTROL.test(before);
  return new RegExp(`\\b(?:${declarationKeywords.join("|")})\\s+$`).test(before)
    || (/^\s*import\b|^\s*package\b/.test(before))
    || (isMethodHead && /^\s*\([^()]*\)[^=]*\{\s*$/.test(line.slice(to)) && !line.slice(from, to).includes("."));
}

/** @param {Call[]} calls @returns {string} what the end of the line says: the boxes it calls */
export const calledLabel = calls => calls.length ? `→ ${[...new Set(calls.map(call => call.callee))].join(", ")}` : "";
