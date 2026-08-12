/**
 * Creates content/content.json from content/defaults.json if it does not exist.
 * Run: node scripts/init-content.mjs
 */
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const DEFAULTS = join(ROOT, "content", "defaults.json");
const TARGET = join(ROOT, "content", "content.json");

try {
  await readFile(TARGET, "utf8");
  console.log("content.json already exists — leaving it untouched.");
} catch {
  const defaults = await readFile(DEFAULTS, "utf8");
  await mkdir(dirname(TARGET), { recursive: true });
  await writeFile(TARGET, defaults, "utf8");
  console.log("Created content.json from defaults.");
}