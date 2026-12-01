import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one line that sells ice to a penguin.
// 123 characters, ASCII only, no trailing newline.
const LINE =
  "One cube. It never melts, and if a leopard seal eats it you get a full refund. The seals have signed, and they are furious.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate self-check: 1-199 characters, not only whitespace, no leading/trailing whitespace.
const len = LINE.length;
if (len < 1 || len > 199) {
  throw new Error(`entry length ${len} is outside the 1-199 character gate`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry is only whitespace");
}
if (LINE !== LINE.trim()) {
  throw new Error("entry has leading or trailing whitespace");
}

mkdirSync(outDir, { recursive: true });
// Write exactly the line: no trailing newline, deterministic, no network.
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, LINE, "utf8");

// Read-back self-check: verify what actually landed on disk matches the gate.
const back = readFileSync(entryPath, "utf8");
if (back !== LINE) {
  throw new Error("read-back mismatch: entry.txt differs from the embedded line");
}
if (back.length < 1 || back.length > 199) {
  throw new Error(`read-back length ${back.length} is outside the 1-199 character gate`);
}
if (back.endsWith("\n") || back.endsWith("\r")) {
  throw new Error("read-back has a trailing newline");
}
if (back.trim().length === 0) {
  throw new Error("read-back is only whitespace");
}
console.log(`entry.txt written: ${len} characters`);
