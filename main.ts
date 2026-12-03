// The Most Honest Warning Label for Humans — entry generator (Node 22, stdlib only).
// Emits one honest warning label for the human box into
// $MAKEFUN_OUTPUT_DIR/entry.txt, then checks the competition gate:
// 1-180 chars, at most 25 words, plain ASCII, single line, not blank.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LABEL = "Warning: brain reads the instructions only after assembling the furniture wrong.";

const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(targetDir, { recursive: true });
const targetFile = join(targetDir, "entry.txt");

writeFileSync(targetFile, LABEL, "utf8");

// Byte-level read-back: the file must equal the label exactly, no newline added.
const rawBytes = readFileSync(targetFile);
if (!rawBytes.equals(Buffer.from(LABEL, "utf8"))) {
  throw new Error("verify: raw bytes differ from the intended label");
}
if (rawBytes.some((b) => b > 0x7f)) {
  throw new Error("gate: label contains non-ASCII bytes");
}

const readBack = rawBytes.toString("utf8");
const words = readBack.trim().split(/\s+/).filter(Boolean);
if (readBack.length < 1 || readBack.length > 180) {
  throw new Error(`gate: ${readBack.length} chars, need 1-180`);
}
if (Buffer.byteLength(readBack, "utf8") !== readBack.length) {
  throw new Error("gate: label is not plain ASCII");
}
if (readBack.includes("\n") || readBack.includes("\r")) {
  throw new Error("gate: label must be a single line");
}
if (readBack.trim() === "") {
  throw new Error("gate: label is only whitespace");
}
if (words.length > 25) {
  throw new Error(`gate: ${words.length} words, need max 25`);
}
if (readBack !== LABEL) {
  throw new Error("verify: file content differs from the intended label");
}
console.log(`entry written (${readBack.length} chars, ${words.length} words): ${readBack}`);
