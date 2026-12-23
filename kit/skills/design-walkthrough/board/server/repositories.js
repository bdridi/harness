// @ts-check
// The repositories a walk shows. With one, paths start at its root. With several, a path starts
// with its repository's folder name: `flownest-web/src/app/page.tsx`.

import { basename } from "node:path";
import { Repository } from "./repository.js";

/** @typedef {import("./repository.js").FileOutcome} FileOutcome */

export class Repositories {
  /** @param {Repository[]} all one at least, with different folder names */
  constructor(all) {
    this.all = all;
    this.byName = new Map(all.map(repository => [basename(repository.root), repository]));
    if (this.byName.size < all.length) throw new Error("two repositories have the same folder name");
  }

  /**
   * @param {string[]} directories each inside a repository
   * @param {string} base any git ref, read in each
   * @returns {Promise<Repositories>}
   */
  static async around(directories, base) {
    return new Repositories(await Promise.all(directories.map(directory => Repository.around(directory, base))));
  }

  /** @param {string} requested @returns {Promise<FileOutcome>} */
  async file(requested) {
    if (this.all.length === 1) return this.all[0].file(requested);
    const [name, ...rest] = requested.split("/"), repository = this.byName.get(name);
    if (!repository) return { result: "OUTSIDE_REPOSITORY" };
    const outcome = await repository.file(rest.join("/"));
    return outcome.result === "FOUND" ? { ...outcome, file: { ...outcome.file, path: `${name}/${outcome.file.path}` } } : outcome;
  }
}
