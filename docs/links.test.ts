import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { test } from "node:test";

const DOCS_DIR = import.meta.dirname;
const ROOT_DIR = dirname(DOCS_DIR);
const MARKDOWN_LINK_TARGET = /\]\(([^)\s]+)\)/g;
const URL_SCHEME = /^[a-z]+:/;

const markdownFilesIn = (folder: string): string[] =>
  readdirSync(folder)
    .filter((name) => name.endsWith(".md"))
    .map((name) => join(folder, name));

const headingSlugs = (text: string): Set<string> =>
  new Set(
    text
      .split("\n")
      .filter((line) => /^#{1,6} /.test(line))
      .map((line) =>
        line
          .replace(/^#+ /, "")
          .toLowerCase()
          .replace(/[^\p{L}\p{N} _-]/gu, "")
          .replaceAll(" ", "-"),
      ),
  );

const linkResolves = (file: string, target: string): boolean => {
  const [path = "", anchor] = target.split("#");
  const linked = path === "" ? file : join(dirname(file), path);
  if (!existsSync(linked)) {
    return false;
  }
  return anchor === undefined || headingSlugs(readFileSync(linked, "utf8")).has(anchor);
};

test("every relative link in the root markdown files and docs points at an existing file and heading", () => {
  const broken = [...markdownFilesIn(ROOT_DIR), ...markdownFilesIn(DOCS_DIR)].flatMap((file) =>
    [...readFileSync(file, "utf8").matchAll(MARKDOWN_LINK_TARGET)]
      .map((match) => match[1] ?? "")
      .filter((target) => !URL_SCHEME.test(target) && !linkResolves(file, target))
      .map((target) => `${relative(ROOT_DIR, file)} -> ${target}`),
  );

  assert.deepEqual(broken, []);
});
