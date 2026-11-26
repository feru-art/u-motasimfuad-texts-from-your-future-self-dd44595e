// Texts From Your Future Self — entry program.
// Writes exactly one short text message to the harness output file.
// The message is fixed, so every run produces identical bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARACTERS = 200;

const MESSAGE =
  "buy the good charger now. future you is guarding a 3% phone like a newborn.";

function countCharacters(text: string): number {
  let total = 0;
  for (const _symbol of text) {
    total += 1;
  }
  return total;
}

function hasVisibleContent(text: string): boolean {
  return text.trim().length > 0;
}

function isSingleLine(text: string): boolean {
  return !text.includes("\n") && !text.includes("\r");
}

function speaksAsFutureSelf(text: string): boolean {
  const lowered = text.toLowerCase();
  return lowered.includes("future you") || lowered.includes("future me");
}

function roundTripsAsUtf8(text: string): boolean {
  return Buffer.from(text, "utf8").toString("utf8") === text;
}

function validateMessage(text: string): void {
  if (!hasVisibleContent(text)) {
    throw new Error("entry text must not be empty or whitespace only");
  }
  if (!isSingleLine(text)) {
    throw new Error("entry text must stay on one line");
  }
  if (!speaksAsFutureSelf(text)) {
    throw new Error("entry text must speak in a future-self voice");
  }
  if (!roundTripsAsUtf8(text)) {
    throw new Error("entry text must round-trip as UTF-8");
  }
  const length = countCharacters(text);
  if (length < 1 || length > MAX_CHARACTERS) {
    throw new Error(`entry text length ${length} is outside 1..${MAX_CHARACTERS}`);
  }
}

function writeEntry(text: string): void {
  validateMessage(text);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, text, "utf8");
}

function main(): void {
  writeEntry(MESSAGE);
}

main();
