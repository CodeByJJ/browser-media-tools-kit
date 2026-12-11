#!/usr/bin/env node
import fs from "node:fs";
import { parseLrc } from "../lib/lrc.mjs";

const file = process.argv[2] || "examples/sample.lrc";
const text = fs.readFileSync(file, "utf8");
const result = parseLrc(text);
console.log(JSON.stringify(result, null, 2));
process.exit(result.ok ? 0 : 1);
