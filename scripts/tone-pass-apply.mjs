/**
 * Premium tone pass — applies exact string replacements from a fixes JSON
 * (default: tone-pass-tr-fixes.json; pass another, e.g. tone-pass-en-nl-fixes.json, as argv[2]).
 * Text-level replace keeps file formatting intact.
 * Idempotent: entries whose `old` is gone but `new` is present count as already applied.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(scriptDir, "..");

/** @type {{ file: string, old: string, new: string, reason: string }[]} */
const fixesFile = path.resolve(scriptDir, process.argv[2] ? path.basename(process.argv[2]) : "tone-pass-tr-fixes.json");
const fixes = JSON.parse(fs.readFileSync(fixesFile, "utf8"));

const buffers = new Map();
const read = (file) => {
  if (!buffers.has(file)) buffers.set(file, fs.readFileSync(path.join(root, file), "utf8"));
  return buffers.get(file);
};

let applied = 0;
let already = 0;
const missing = [];

for (const fix of fixes) {
  const text = read(fix.file);
  const count = text.split(fix.old).length - 1;
  const newPresent = text.includes(fix.new);

  if (count > 0 && !(newPresent && fix.new.includes(fix.old))) {
    buffers.set(fix.file, text.split(fix.old).join(fix.new));
    applied++;
  } else if (newPresent) {
    already++;
  } else {
    missing.push(fix);
  }
}

for (const [file, text] of buffers) {
  if (file.endsWith(".json")) JSON.parse(text);
  fs.writeFileSync(path.join(root, file), text, "utf8");
}

console.log(`Total fixes: ${fixes.length}`);
console.log(`Applied: ${applied}`);
console.log(`Already applied: ${already}`);
console.log(`Missing: ${missing.length}`);
for (const m of missing) console.log(`  - [${m.file}] ${m.old.slice(0, 90)}`);
if (missing.length) process.exitCode = 1;
