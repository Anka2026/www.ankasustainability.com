#!/usr/bin/env node
/**
 * Validates EN/NL locale message files for accidental Turkish-only characters.
 * Turkish message files are excluded by design.
 *
 * Allowed exceptions: fixed legal names, Turkish office addresses, country name Türkiye,
 * language label "Türkçe", and person name Burcu Şimşek.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");

const TURKISH_CHAR_RE = /[İıŞşĞğ]/;
const TURKISH_EXTENDED_RE = /[İıŞşĞğÇçÖöÜü]/;

/** Lines matching these patterns are allowed in EN/NL files. */
const ALLOWED_LINE_PATTERNS = [
  /Türkiye/i,
  /Türkçe/,
  /Burcu Şimşek/,
  /Mithatpaşa/,
  /Çağla Plaza/,
  /İç Kapı/,
  /Ümraniye/,
  /Üniversite Mah/,
  /Sarıgül/,
  /Avcılar/,
  /"tr":\s*"Türkçe"/,
];

function isAllowedLine(line) {
  return ALLOWED_LINE_PATTERNS.some((pattern) => pattern.test(line));
}

function collectFiles(dir, acc = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      collectFiles(full, acc);
      continue;
    }
    if (/^en(\.|$)/.test(entry.name) || /^nl(\.|$)/.test(entry.name)) {
      acc.push(full);
    }
  }
  return acc;
}

function scanFile(filePath) {
  const text = fs.readFileSync(filePath, "utf8");
  const lines = text.split(/\r?\n/);
  const issues = [];

  lines.forEach((line, index) => {
    if (!TURKISH_CHAR_RE.test(line)) return;
    if (isAllowedLine(line)) return;
    issues.push({
      file: path.relative(root, filePath),
      line: index + 1,
      excerpt: line.trim().slice(0, 140),
    });
  });

  return issues;
}

function main() {
  const targets = [
    path.join(root, "src", "messages", "en.json"),
    path.join(root, "src", "messages", "nl.json"),
    ...collectFiles(path.join(root, "src", "messages", "patches")),
  ].filter((file) => fs.existsSync(file));

  const allIssues = targets.flatMap(scanFile);

  if (allIssues.length === 0) {
    console.log(`OK: No unexpected Turkish characters in ${targets.length} EN/NL message files.`);
    process.exit(0);
  }

  console.error(`Found ${allIssues.length} unexpected Turkish character issue(s):\n`);
  for (const issue of allIssues) {
    console.error(`${issue.file}:${issue.line}`);
    console.error(`  ${issue.excerpt}\n`);
  }
  process.exit(1);
}

main();
