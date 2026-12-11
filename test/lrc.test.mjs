import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { parseLrc } from "../lib/lrc.mjs";

test("parses valid sample.lrc cleanly", () => {
  const text = fs.readFileSync(new URL("../examples/sample.lrc", import.meta.url), "utf8");
  const res = parseLrc(text);
  assert.equal(res.ok, true);
  assert.equal(res.count, 4);
  assert.equal(res.errors.length, 0);
});

test("catches out-of-order timestamps", () => {
  const res = parseLrc("[00:10.00]First\n[00:05.00]Second");
  assert.equal(res.ok, false);
  assert.ok(res.errors.some(e => e.includes("backwards")));
});

test("warns on fast gaps and long lines", () => {
  const res = parseLrc("[00:01.00]Short\n[00:01.20]This line is deliberately way longer than forty eight characters to trigger wrapping warning");
  assert.equal(res.ok, true);
  assert.equal(res.warnings.length, 2);
});
