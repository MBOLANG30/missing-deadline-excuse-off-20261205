// The Missing Deadline Excuse-Off — make.fun entry (program/v1).
// Writes one sentence, the excuse an AI coding agent gives for
// missing a deadline, to /output/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "Sorry, I spent the night confidently refactoring your deadline into a hallucinated file, then shipped it to a calendar that does not exist.";

// Gate: UTF-8 text, 1-200 characters, one sentence of at most 30 words,
// a single line, not whitespace-only.
function isValid(line: string): boolean {
  if (line.length < 1 || line.length > 200) return false;
  if (line.trim().length === 0) return false;
  if (line.includes("\n") || line.includes("\r")) return false;
  const words = line.trim().split(/\s+/);
  if (words.length > 30) return false;
  if (!line.trim().endsWith(".")) return false;
  return true;
}

if (!isValid(LINE)) {
  console.error("entry line failed the gate (length / words / single line / blank)");
  process.exit(1);
}

// Create /output if needed; never delete it.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Read-back verification: the bytes on disk must match the line exactly,
// checked both as decoded text and as raw bytes (byte length, no CR/LF).
const onDiskBuf = readFileSync("/output/entry.txt");
const onDisk = onDiskBuf.toString("utf8");
if (onDisk !== LINE || onDiskBuf.length !== Buffer.byteLength(LINE, "utf8")) {
  console.error("read-back mismatch: file content differs from the entry line");
  process.exit(1);
}
if (
  onDisk.length < 1 ||
  onDisk.length > 200 ||
  onDisk.includes("\n") ||
  onDisk.includes("\r")
) {
  console.error("read-back gate failed");
  process.exit(1);
}

console.log(`wrote ${onDisk.length} characters to /output/entry.txt`);
