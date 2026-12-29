import assert from "node:assert/strict";
import { test } from "node:test";
import { capitalize, squeeze, truncate, words } from "../src/text.js";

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
