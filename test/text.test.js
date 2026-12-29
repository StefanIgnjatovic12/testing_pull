import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { capitalize, squeeze, truncate, words } from "../src/text.js";
import { wrap } from "../src/wrap.js";

test("capitalize raises the first letter", () => {
  assert.equal(capitalize("hello world"), "Hello world");
  assert.equal(capitalize(""), "");
});

test("truncate cuts long text and ends it in dots", () => {
  assert.equal(truncate("hello world", 8), "hello...");
  assert.equal(truncate("hello", 8), "hello");
  assert.equal(truncate("hello", 2), "he");
});

test("words splits on any whitespace", () => {
  assert.deepEqual(words("  one\ttwo\n three "), ["one", "two", "three"]);
  assert.deepEqual(words("   "), []);
});

test("squeeze leaves one space between words", () => {
  assert.equal(squeeze(" a   b\nc "), "a b c");
});

test("wrap breaks a long text between words at the given width", () => {
  assert.deepEqual(wrap("the quick brown fox jumps", 10), ["the quick", "brown fox", "jumps"]);
  assert.deepEqual(wrap("one two", 7), ["one two"]);
  assert.deepEqual(wrap("one two", 6), ["one", "two"]);
  assert.deepEqual(wrap("a b c d", 5), ["a b c", "d"]);
});

test("wrap puts a word longer than the width on its own line", () => {
  assert.deepEqual(wrap("an extraordinary day", 6), ["an", "extraordinary", "day"]);
  assert.deepEqual(wrap("extraordinary day", 6), ["extraordinary", "day"]);
});

test("wrap gives an empty list for an empty text", () => {
  assert.deepEqual(wrap("", 10), []);
});

test("the file header check passes on every file in src", () => {
  const script = fileURLToPath(new URL("../scripts/check-file-header.mjs", import.meta.url));
  const run = spawnSync(process.execPath, [script], { encoding: "utf8" });
  assert.equal(run.stderr, "");
  assert.equal(run.status, 0);
});
